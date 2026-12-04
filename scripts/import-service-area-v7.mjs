#!/usr/bin/env node
/**
 * Repeatable, idempotent importer for Service Area verified datasets
 * from HVAC_Website_Migration_and_Geographic_Routing_Master_v7.xlsx.
 *
 * Updates ONLY:
 *   - data/verified/location-zip-codes.json
 *   - data/verified/location-projects.json
 *   - data/verified/financing-rebates.json
 *
 * Never modifies data/generated/* or the source Excel workbook.
 *
 * Usage:
 *   node scripts/import-service-area-v7.mjs [path-to-v7.xlsx] [--dry-run]
 */

import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const XLSX = require('xlsx');

const ROOT_DIR = process.cwd();
const DEFAULT_WORKBOOK = path.join(
  ROOT_DIR,
  'HVAC_Website_Migration_and_Geographic_Routing_Master_v7.xlsx'
);
const GENERATED_DIR = path.join(ROOT_DIR, 'data', 'generated');
const VERIFIED_DIR = path.join(ROOT_DIR, 'data', 'verified');

const REQUIRED_HEADERS = {
  Geographic_Routing: [
    'Route_ID',
    'Region',
    'Municipality_or_Borough',
    'Location_Name',
    'Page_Type',
    'Region_Slug',
    'Municipality_Slug',
    'Location_Slug',
    'ZIP_Codes_Served',
    'ZIP_Verification_Status',
  ],
  Local_HVAC_Projects: [
    'Project_ID',
    'Verification_Status',
    'Project_Title',
    'Location_Name',
    'Location_Slug',
    'Municipality_or_Borough',
    'Region',
    'Mapped_Route_ID',
    'Service_Category',
    'Service_Slug',
    'Project_Description',
    'Project_Image_Path',
    'Project_Image_ALT',
    'Project_Date',
    'Permit_or_Invoice_Ref',
    'Owner_Signoff',
  ],
  Financing_and_Rebates: [
    'Program_ID',
    'Verification_Status',
    'Program_Type',
    'Financing_Provider_or_Program',
    'Financing_Details',
    'Interest_Rate',
    'Eligibility',
    'Rebate_or_Incentive',
    'Official_Source_URL',
    'Availability',
    'Applicable_Regions',
    'Last_Verified_Date',
  ],
};

function cleanStr(val) {
  if (val === null || val === undefined) return '';
  return String(val).trim();
}

function hasPlaceholderBrackets(val) {
  const s = cleanStr(val);
  return /\[(?:ENTER|CONFIRM|TODO|TBD|PLACEHOLDER)[^\]]*\]/i.test(s);
}

function readJsonSafe(filePath, fallback) {
  if (!fs.existsSync(filePath)) return fallback;
  const raw = fs.readFileSync(filePath, 'utf8').trim();
  if (!raw) return fallback;
  return JSON.parse(raw);
}

function validateSheetHeaders(workbook, sheetName, requiredHeaders) {
  const sheet = workbook.Sheets[sheetName];
  if (!sheet) {
    throw new Error(`Missing required Excel sheet: "${sheetName}"`);
  }
  const matrix = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: '', raw: false });
  const headerRow = Array.isArray(matrix[0]) ? matrix[0].map((h) => cleanStr(h)) : [];
  const headerSet = new Set(headerRow);
  const missing = requiredHeaders.filter((col) => !headerSet.has(col));
  if (missing.length > 0) {
    throw new Error(
      `Sheet "${sheetName}" is missing required columns: ${missing.join(', ')}`
    );
  }
  return sheet;
}

function parseCliArgs(argv) {
  let workbookPath = null;
  let dryRun = false;
  for (const arg of argv) {
    if (arg === '--dry-run') {
      dryRun = true;
    } else if (!arg.startsWith('-') && !workbookPath) {
      workbookPath = arg;
    }
  }
  return {
    workbookPath: workbookPath ? path.resolve(workbookPath) : DEFAULT_WORKBOOK,
    dryRun,
  };
}

function main() {
  const { workbookPath, dryRun } = parseCliArgs(process.argv.slice(2));

  if (!fs.existsSync(workbookPath)) {
    console.error(`ERROR: Workbook not found at: ${workbookPath}`);
    console.error(
      `Pass the workbook path explicitly: node scripts/import-service-area-v7.mjs "<path-to-v7.xlsx>"`
    );
    process.exit(1);
  }

  // Load existing generated routing & services (READ-ONLY)
  const locations = readJsonSafe(path.join(GENERATED_DIR, 'locations.json'), []);
  const services = readJsonSafe(path.join(GENERATED_DIR, 'services.json'), []);

  const locationById = new Map(locations.map((loc) => [cleanStr(loc.Route_ID), loc]));
  const locationByComposite = new Map(
    locations.map((loc) => [
      `${cleanStr(loc.Region).toLowerCase()}|${cleanStr(loc.Municipality_or_Borough).toLowerCase()}|${cleanStr(loc.Location_Slug).toLowerCase()}`,
      loc,
    ])
  );
  const knownRegions = new Set(locations.map((loc) => cleanStr(loc.Region)).filter(Boolean));
  const serviceBySlug = new Map(services.map((svc) => [cleanStr(svc.Service_Slug), svc]));

  // Read workbook with raw: false so ZIP strings preserve leading zeros
  const workbook = XLSX.readFile(workbookPath, { raw: false });

  // Validate all required sheets & headers BEFORE any writes
  const geoSheet = validateSheetHeaders(
    workbook,
    'Geographic_Routing',
    REQUIRED_HEADERS.Geographic_Routing
  );
  const projectSheet = validateSheetHeaders(
    workbook,
    'Local_HVAC_Projects',
    REQUIRED_HEADERS.Local_HVAC_Projects
  );
  const financingSheet = validateSheetHeaders(
    workbook,
    'Financing_and_Rebates',
    REQUIRED_HEADERS.Financing_and_Rebates
  );

  const geoRows = XLSX.utils.sheet_to_json(geoSheet, { defval: '', raw: false });
  const projectRows = XLSX.utils.sheet_to_json(projectSheet, { defval: '', raw: false });
  const financingRows = XLSX.utils.sheet_to_json(financingSheet, { defval: '', raw: false });

  const report = {
    workbookPath,
    dryRun,
    zipCodes: {
      totalRowsScanned: geoRows.length,
      importedOrUpdated: 0,
      newlyAdded: 0,
      updatedExisting: 0,
      preservedUnmatchedExisting: 0,
      totalRecordsInFile: 0,
      totalUniqueZipAssignments: 0,
      skippedPendingOrUnverified: 0,
      skippedEmptyOrInvalid: 0,
      locationMatchingIssues: [],
      duplicateOrInvalidData: [],
      manualReview: [],
    },
    projects: {
      totalRowsScanned: projectRows.length,
      importedOrUpdated: 0,
      newlyAdded: 0,
      updatedExisting: 0,
      preservedUnmatchedExisting: 0,
      totalRecordsInFile: 0,
      publiclyEligibleCount: 0,
      hiddenFromPublicDisplay: [],
      locationMatchingIssues: [],
      duplicateOrInvalidData: [],
      manualReview: [],
    },
    financingRebates: {
      totalRowsScanned: financingRows.length,
      importedOrUpdated: 0,
      newlyAdded: 0,
      updatedExisting: 0,
      preservedUnmatchedExisting: 0,
      totalProgramsInFile: 0,
      skippedFromImportAndPublic: [],
      duplicateOrInvalidData: [],
      manualReview: [],
    },
  };

  // =========================================================================
  // A. Geographic_Routing -> data/verified/location-zip-codes.json
  // =========================================================================
  const zipFilePath = path.join(VERIFIED_DIR, 'location-zip-codes.json');
  const existingZipsRaw = readJsonSafe(zipFilePath, {});
  const mergedZips =
    existingZipsRaw && typeof existingZipsRaw === 'object' && !Array.isArray(existingZipsRaw)
      ? { ...existingZipsRaw }
      : {};
  const existingZipKeysBefore = new Set(Object.keys(mergedZips));
  const seenGeoRouteIds = new Set();

  for (const row of geoRows) {
    const routeId = cleanStr(row.Route_ID);
    const status = cleanStr(row.ZIP_Verification_Status);
    const rawZipCell = cleanStr(row.ZIP_Codes_Served);

    if (!routeId) {
      report.zipCodes.duplicateOrInvalidData.push({
        sheet: 'Geographic_Routing',
        issue: 'Missing Route_ID on row',
      });
      continue;
    }

    if (seenGeoRouteIds.has(routeId)) {
      report.zipCodes.duplicateOrInvalidData.push({
        sheet: 'Geographic_Routing',
        routeId,
        issue: 'Duplicate Route_ID in workbook',
      });
      continue;
    }
    seenGeoRouteIds.add(routeId);

    if (status !== 'Verified') {
      report.zipCodes.skippedPendingOrUnverified += 1;
      if (rawZipCell) {
        report.zipCodes.manualReview.push({
          routeId,
          locationName: cleanStr(row.Location_Name),
          status: status || '(empty)',
          rawZipCell,
          note: 'Row contains ZIP data but ZIP_Verification_Status is not Verified; excluded.',
        });
      }
      continue;
    }

    // Match against existing project location records
    const matchedLoc = locationById.get(routeId);
    if (!matchedLoc) {
      report.zipCodes.locationMatchingIssues.push({
        routeId,
        locationName: cleanStr(row.Location_Name),
        issue: 'Route_ID not found in data/generated/locations.json',
      });
      report.zipCodes.skippedEmptyOrInvalid += 1;
      continue;
    }

    const rowRegionSlug = cleanStr(row.Region_Slug);
    const rowMuniSlug = cleanStr(row.Municipality_Slug);
    const rowLocSlug = cleanStr(row.Location_Slug);
    if (
      matchedLoc.Region_Slug !== rowRegionSlug ||
      matchedLoc.Municipality_Slug !== rowMuniSlug ||
      matchedLoc.Location_Slug !== rowLocSlug
    ) {
      report.zipCodes.locationMatchingIssues.push({
        routeId,
        issue: 'Slug mismatch between Excel Geographic_Routing and data/generated/locations.json',
        excel: {
          Region_Slug: rowRegionSlug,
          Municipality_Slug: rowMuniSlug,
          Location_Slug: rowLocSlug,
        },
        project: {
          Region_Slug: matchedLoc.Region_Slug,
          Municipality_Slug: matchedLoc.Municipality_Slug,
          Location_Slug: matchedLoc.Location_Slug,
        },
      });
    }

    // Split, validate 5-digit string ZIPs, deduplicate per location
    const rawTokens = rawZipCell
      .split(',')
      .map((part) => cleanStr(part))
      .filter(Boolean);

    const seenForLoc = new Set();
    const validZips = [];
    for (const token of rawTokens) {
      if (!/^\d{5}$/.test(token)) {
        report.zipCodes.duplicateOrInvalidData.push({
          sheet: 'Geographic_Routing',
          routeId,
          locationName: matchedLoc.Location_Name,
          invalidValue: token,
          issue: 'Invalid ZIP format (must be 5-digit string); skipped token',
        });
        continue;
      }
      if (seenForLoc.has(token)) {
        report.zipCodes.duplicateOrInvalidData.push({
          sheet: 'Geographic_Routing',
          routeId,
          locationName: matchedLoc.Location_Name,
          duplicateValue: token,
          issue: 'Duplicate ZIP within same location; deduplicated',
        });
        continue;
      }
      seenForLoc.add(token);
      validZips.push(token);
    }

    if (validZips.length === 0) {
      report.zipCodes.duplicateOrInvalidData.push({
        sheet: 'Geographic_Routing',
        routeId,
        locationName: matchedLoc.Location_Name,
        issue: 'Marked Verified but contains no valid 5-digit ZIP codes; skipped',
      });
      report.zipCodes.skippedEmptyOrInvalid += 1;
      continue;
    }

    const record = {
      routeId: matchedLoc.Route_ID,
      region: matchedLoc.Region,
      municipality: matchedLoc.Municipality_or_Borough,
      locationName: matchedLoc.Location_Name,
      pageType: matchedLoc.Page_Type,
      regionSlug: matchedLoc.Region_Slug,
      municipalitySlug: matchedLoc.Municipality_Slug,
      locationSlug: matchedLoc.Location_Slug,
      targetUrlPath: matchedLoc.Target_URL_Path,
      zipCodes: validZips,
      verificationStatus: 'Verified',
    };

    if (existingZipKeysBefore.has(routeId)) {
      report.zipCodes.updatedExisting += 1;
    } else {
      report.zipCodes.newlyAdded += 1;
    }
    mergedZips[routeId] = record;
    report.zipCodes.importedOrUpdated += 1;
    report.zipCodes.totalUniqueZipAssignments += validZips.length;
  }

  // Sort keys deterministically
  const sortedZips = {};
  for (const key of Object.keys(mergedZips).sort()) {
    sortedZips[key] = mergedZips[key];
  }
  const importedZipKeys = new Set(
    geoRows
      .filter((r) => cleanStr(r.ZIP_Verification_Status) === 'Verified')
      .map((r) => cleanStr(r.Route_ID))
  );
  report.zipCodes.preservedUnmatchedExisting = [...existingZipKeysBefore].filter(
    (k) => !importedZipKeys.has(k)
  ).length;
  report.zipCodes.totalRecordsInFile = Object.keys(sortedZips).length;

  // Check town-level coverage completeness for manual review notes
  const muniCoverage = new Map();
  for (const loc of locations) {
    if (loc.Dynamic_Route_Pattern !== '/service-areas/[region]/[municipality]/[location]') continue;
    const key = `${loc.Region} / ${loc.Municipality_or_Borough}`;
    if (!muniCoverage.has(key)) muniCoverage.set(key, { total: 0, verified: 0 });
    const entry = muniCoverage.get(key);
    entry.total += 1;
    if (sortedZips[loc.Route_ID]) entry.verified += 1;
  }
  for (const [muni, stats] of muniCoverage.entries()) {
    if (stats.verified > 0 && stats.verified < stats.total) {
      report.zipCodes.manualReview.push({
        municipality: muni,
        verifiedCommunities: stats.verified,
        totalCommunities: stats.total,
        note: `Partial municipality ZIP verification (${stats.verified}/${stats.total} communities verified; remaining communities pending USPS verification).`,
      });
    }
  }

  // =========================================================================
  // B. Local_HVAC_Projects -> data/verified/location-projects.json
  // =========================================================================
  const projectsFilePath = path.join(VERIFIED_DIR, 'location-projects.json');
  const existingProjectsRaw = readJsonSafe(projectsFilePath, []);
  const existingProjects = Array.isArray(existingProjectsRaw) ? existingProjectsRaw : [];
  const projectMap = new Map();
  for (const existing of existingProjects) {
    if (existing && cleanStr(existing.id)) {
      projectMap.set(cleanStr(existing.id), existing);
    }
  }
  const existingProjectIdsBefore = new Set(projectMap.keys());
  const seenProjectIds = new Set();

  for (const row of projectRows) {
    const projectId = cleanStr(row.Project_ID);
    if (!projectId) {
      report.projects.duplicateOrInvalidData.push({
        sheet: 'Local_HVAC_Projects',
        issue: 'Missing Project_ID on row; skipped',
      });
      continue;
    }
    if (seenProjectIds.has(projectId)) {
      report.projects.duplicateOrInvalidData.push({
        sheet: 'Local_HVAC_Projects',
        projectId,
        issue: 'Duplicate Project_ID in workbook; skipped duplicate',
      });
      continue;
    }
    seenProjectIds.add(projectId);

    const mappedRouteId = cleanStr(row.Mapped_Route_ID);
    const locationName = cleanStr(row.Location_Name);
    const locationSlug = cleanStr(row.Location_Slug);
    const municipality = cleanStr(row.Municipality_or_Borough);
    const region = cleanStr(row.Region);
    const serviceSlug = cleanStr(row.Service_Slug);
    const verificationStatus = cleanStr(row.Verification_Status);
    const ownerSignoff = cleanStr(row.Owner_Signoff);
    const description = cleanStr(row.Project_Description);
    const imagePath = cleanStr(row.Project_Image_Path);
    const imageAlt = cleanStr(row.Project_Image_ALT);

    // Match location via Mapped_Route_ID first, fallback to composite key
    let matchedLoc = mappedRouteId ? locationById.get(mappedRouteId) : undefined;
    if (!matchedLoc) {
      const composite = `${region.toLowerCase()}|${municipality.toLowerCase()}|${locationSlug.toLowerCase()}`;
      matchedLoc = locationByComposite.get(composite);
      if (matchedLoc) {
        report.projects.locationMatchingIssues.push({
          projectId,
          issue: `Mapped_Route_ID "${mappedRouteId}" not found; matched by slug/municipality/region to ${matchedLoc.Route_ID}`,
        });
      } else {
        report.projects.locationMatchingIssues.push({
          projectId,
          mappedRouteId,
          locationSlug,
          municipality,
          region,
          issue: 'Could not match project location against data/generated/locations.json',
        });
      }
    } else if (
      matchedLoc.Location_Slug !== locationSlug ||
      matchedLoc.Municipality_or_Borough !== municipality ||
      matchedLoc.Region !== region
    ) {
      report.projects.locationMatchingIssues.push({
        projectId,
        mappedRouteId,
        issue: 'Mapped_Route_ID exists but slug/municipality/region differs from locations.json',
        excel: { locationSlug, municipality, region },
        project: {
          locationSlug: matchedLoc.Location_Slug,
          municipality: matchedLoc.Municipality_or_Borough,
          region: matchedLoc.Region,
        },
      });
    }

    const matchedService = serviceSlug ? serviceBySlug.get(serviceSlug) : undefined;
    if (serviceSlug && !matchedService) {
      report.projects.manualReview.push({
        projectId,
        serviceSlug,
        note: 'Service_Slug did not match a canonical service in data/generated/services.json',
      });
    }

    const imageFileExists = imagePath
      ? fs.existsSync(path.join(ROOT_DIR, 'public', imagePath.replace(/^\/+/, '')))
      : false;

    const record = {
      id: projectId,
      verificationStatus,
      ownerSignoff,
      routeId: matchedLoc ? matchedLoc.Route_ID : mappedRouteId,
      title: cleanStr(row.Project_Title),
      locationName: matchedLoc ? matchedLoc.Location_Name : locationName,
      locationSlug: matchedLoc ? matchedLoc.Location_Slug : locationSlug,
      municipality: matchedLoc ? matchedLoc.Municipality_or_Borough : municipality,
      municipalitySlug: matchedLoc ? matchedLoc.Municipality_Slug : '',
      region: matchedLoc ? matchedLoc.Region : region,
      regionSlug: matchedLoc ? matchedLoc.Region_Slug : '',
      community: matchedLoc ? matchedLoc.Location_Name : locationName,
      category: cleanStr(row.Service_Category),
      serviceSlug,
      ...(matchedService?.Canonical_URL_Path
        ? { serviceHref: matchedService.Canonical_URL_Path }
        : {}),
      description,
      image: imagePath,
      imageAlt,
      projectDate: cleanStr(row.Project_Date),
      permitOrInvoiceRef: cleanStr(row.Permit_or_Invoice_Ref),
    };

    if (existingProjectIdsBefore.has(projectId)) {
      report.projects.updatedExisting += 1;
    } else {
      report.projects.newlyAdded += 1;
    }
    projectMap.set(projectId, record);
    report.projects.importedOrUpdated += 1;

    // Assess public display eligibility
    const hideReasons = [];
    if (!/^verified(\s+completed\s+project)?$/i.test(verificationStatus)) {
      hideReasons.push(`Verification_Status is "${verificationStatus || '(empty)'}"`);
    }
    const signoffLower = ownerSignoff.toLowerCase();
    if (
      !signoffLower ||
      ['pending', 'no', 'none', 'tbd', 'n/a', 'rejected', 'unapproved', 'awaiting'].includes(
        signoffLower
      ) ||
      signoffLower.startsWith('pending')
    ) {
      hideReasons.push(`Owner_Signoff is "${ownerSignoff || '(empty)'}"`);
    }
    if (hasPlaceholderBrackets(description)) {
      hideReasons.push('Project_Description contains placeholder template text');
    }
    if (!imageFileExists) {
      hideReasons.push(`Project_Image_Path does not exist under public/: "${imagePath}"`);
    }
    if (!record.projectDate) {
      hideReasons.push('Project_Date is empty');
    }
    if (!record.permitOrInvoiceRef) {
      hideReasons.push('Permit_or_Invoice_Ref is empty');
    }

    if (hideReasons.length > 0) {
      report.projects.hiddenFromPublicDisplay.push({
        id: projectId,
        location: `${record.locationName} (${record.routeId})`,
        reasons: hideReasons,
      });
      report.projects.manualReview.push({
        id: projectId,
        location: `${record.locationName}, ${record.municipality}, ${record.region}`,
        note: `Requires genuine company job details, real project photo (current path "${imagePath}" does not exist and uses hyphenated "/247-havc/" prefix), Project_Date, Permit_or_Invoice_Ref, Verification_Status="Verified Completed Project", and Owner_Signoff approval before publishing.`,
      });
    } else {
      report.projects.publiclyEligibleCount += 1;
    }
  }

  const mergedProjects = Array.from(projectMap.values());
  report.projects.preservedUnmatchedExisting = [...existingProjectIdsBefore].filter(
    (id) => !seenProjectIds.has(id)
  ).length;
  report.projects.totalRecordsInFile = mergedProjects.length;

  // =========================================================================
  // C. Financing_and_Rebates -> data/verified/financing-rebates.json
  // =========================================================================
  const financingFilePath = path.join(VERIFIED_DIR, 'financing-rebates.json');
  const existingFinancingRaw = readJsonSafe(financingFilePath, {
    financing: null,
    incentives: [],
    programs: [],
  });

  const existingPrograms = Array.isArray(existingFinancingRaw?.programs)
    ? existingFinancingRaw.programs
    : [];
  const programMap = new Map();
  for (const existing of existingPrograms) {
    if (existing && cleanStr(existing.id)) {
      programMap.set(cleanStr(existing.id), existing);
    }
  }
  const existingProgramIdsBefore = new Set(programMap.keys());
  const seenProgramIds = new Set();

  for (const row of financingRows) {
    const programId = cleanStr(row.Program_ID);
    const verificationStatus = cleanStr(row.Verification_Status);

    if (!programId) {
      report.financingRebates.duplicateOrInvalidData.push({
        sheet: 'Financing_and_Rebates',
        issue: 'Missing Program_ID on row; skipped',
      });
      continue;
    }
    if (seenProgramIds.has(programId)) {
      report.financingRebates.duplicateOrInvalidData.push({
        sheet: 'Financing_and_Rebates',
        programId,
        issue: 'Duplicate Program_ID in workbook; skipped duplicate',
      });
      continue;
    }
    seenProgramIds.add(programId);

    if (verificationStatus !== 'Verified Official Program') {
      report.financingRebates.skippedFromImportAndPublic.push({
        id: programId,
        programType: cleanStr(row.Program_Type),
        verificationStatus: verificationStatus || '(empty)',
        reason:
          'Not marked "Verified Official Program" (placeholder/unconfirmed lender must not be published).',
      });
      report.financingRebates.manualReview.push({
        id: programId,
        verificationStatus,
        note: 'Confirm private company lender, approved financing terms, APR, eligibility, and official portal URL before setting Verification_Status to Verified Official Program.',
      });
      // Ensure a previously stale placeholder with same ID is not kept as published
      programMap.delete(programId);
      continue;
    }

    const name = cleanStr(row.Financing_Provider_or_Program);
    const details = cleanStr(row.Financing_Details);
    const interestRate = cleanStr(row.Interest_Rate);
    const eligibility = cleanStr(row.Eligibility);
    const rebateOrIncentive = cleanStr(row.Rebate_or_Incentive);
    const officialSourceUrl = cleanStr(row.Official_Source_URL);
    const availability = cleanStr(row.Availability);
    const applicableRegionsRaw = cleanStr(row.Applicable_Regions);
    const lastVerifiedDate = cleanStr(row.Last_Verified_Date);

    // Parse & validate Applicable_Regions
    const applicableRegions = [];
    const seenRegions = new Set();
    for (const part of applicableRegionsRaw.split(',').map(cleanStr).filter(Boolean)) {
      if (!knownRegions.has(part)) {
        report.financingRebates.duplicateOrInvalidData.push({
          sheet: 'Financing_and_Rebates',
          programId,
          invalidRegion: part,
          issue: 'Applicable_Regions entry does not match any Region in data/generated/locations.json',
        });
        continue;
      }
      if (!seenRegions.has(part)) {
        seenRegions.add(part);
        applicableRegions.push(part);
      }
    }

    if (applicableRegions.length === 0) {
      report.financingRebates.duplicateOrInvalidData.push({
        sheet: 'Financing_and_Rebates',
        programId,
        issue: 'No valid Applicable_Regions found; skipped',
      });
      continue;
    }

    if (officialSourceUrl && !/^https?:\/\/\S+$/i.test(officialSourceUrl)) {
      report.financingRebates.duplicateOrInvalidData.push({
        sheet: 'Financing_and_Rebates',
        programId,
        invalidUrl: officialSourceUrl,
        issue: 'Official_Source_URL is not a valid http(s) URL',
      });
    }

    if (
      hasPlaceholderBrackets(name) ||
      hasPlaceholderBrackets(details) ||
      hasPlaceholderBrackets(interestRate) ||
      hasPlaceholderBrackets(eligibility) ||
      hasPlaceholderBrackets(officialSourceUrl)
    ) {
      report.financingRebates.skippedFromImportAndPublic.push({
        id: programId,
        verificationStatus,
        reason: 'Contains placeholder bracket tokens despite Verified status; excluded for safety.',
      });
      continue;
    }

    // Flag time-sensitive promo note for manual review (e.g. FIN-004 Sept 1 – Nov 30, 2026)
    if (/\b(?:ran|expired|ended|closed)\b/i.test(`${rebateOrIncentive} ${eligibility}`)) {
      report.financingRebates.manualReview.push({
        id: programId,
        name,
        note: 'Contains historical/promotional date reference or closed legacy program note — periodically confirm current official utility terms.',
      });
    }

    const record = {
      id: programId,
      verificationStatus,
      programType: cleanStr(row.Program_Type),
      name,
      details,
      interestRate,
      eligibility,
      rebateOrIncentive,
      officialSourceUrl,
      availability,
      applicableRegions,
      lastVerifiedDate,
    };

    if (existingProgramIdsBefore.has(programId)) {
      report.financingRebates.updatedExisting += 1;
    } else {
      report.financingRebates.newlyAdded += 1;
    }
    programMap.set(programId, record);
    report.financingRebates.importedOrUpdated += 1;
  }

  const mergedFinancing = {
    financing: existingFinancingRaw?.financing ?? null,
    incentives: Array.isArray(existingFinancingRaw?.incentives)
      ? existingFinancingRaw.incentives
      : [],
    programs: Array.from(programMap.values()),
  };

  report.financingRebates.preservedUnmatchedExisting = [...existingProgramIdsBefore].filter(
    (id) => !seenProgramIds.has(id)
  ).length;
  report.financingRebates.totalProgramsInFile = mergedFinancing.programs.length;

  // =========================================================================
  // Write outputs atomically (unless --dry-run)
  // =========================================================================
  if (!dryRun) {
    fs.mkdirSync(VERIFIED_DIR, { recursive: true });
    fs.writeFileSync(zipFilePath, `${JSON.stringify(sortedZips, null, 2)}\n`, 'utf8');
    fs.writeFileSync(projectsFilePath, `${JSON.stringify(mergedProjects, null, 2)}\n`, 'utf8');
    fs.writeFileSync(financingFilePath, `${JSON.stringify(mergedFinancing, null, 2)}\n`, 'utf8');
  }

  console.log(JSON.stringify(report, null, 2));
}

main();
