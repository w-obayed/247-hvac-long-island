# Verified Service Area Content (`data/verified/`)

The three Service Area sections (`ZipCodesServedSection`, `LocalProjectsSection`, and `FinancingRebatesSection`) render **only** verified records imported into these JSON files and filtered by `lib/location-extras.ts`.

Never add unverified ZIP codes, placeholder project summaries, or unconfirmed private financing offers to public display.

## Repeatable Excel Import

Import or refresh these three datasets from the master workbook (`HVAC_Website_Migration_and_Geographic_Routing_Master_v7.xlsx`) without overwriting `data/generated/*`:

```bash
node scripts/import-service-area-v7.mjs "<path-to-v7.xlsx>"
# Optional dry run (validates headers and prints report without writing):
node scripts/import-service-area-v7.mjs "<path-to-v7.xlsx>" --dry-run
```

The importer merges safely by stable IDs (`Route_ID`, `Project_ID`, `Program_ID`) and is idempotent across repeated runs.

---

## `location-zip-codes.json`

Object keyed by `Route_ID` (from `Geographic_Routing` / `data/generated/locations.json`). Only rows with `ZIP_Verification_Status = "Verified"` and valid 5-digit ZIP strings are imported.

```json
{
  "LOC-0022": {
    "routeId": "LOC-0022",
    "region": "Nassau County",
    "municipality": "Town of Hempstead",
    "locationName": "Atlantic Beach",
    "pageType": "Village / Hamlet",
    "regionSlug": "nassau-county",
    "municipalitySlug": "town-of-hempstead",
    "locationSlug": "atlantic-beach",
    "targetUrlPath": "/service-areas/nassau-county/town-of-hempstead/atlantic-beach",
    "zipCodes": ["11509"],
    "verificationStatus": "Verified"
  }
}
```

- Individual location pages read their own `Route_ID` entry.
- Town Hub pages automatically aggregate deduplicated verified ZIP codes from child locations in their own municipality when verified data exists (and stay hidden when none exist).
- Legacy `Record<Route_ID, string[]>` entries remain supported.

---

## `location-projects.json`

Array of local project records from `Local_HVAC_Projects`, merged by stable `id` (`Project_ID`). Pending records are preserved in the JSON file for future verification, while `lib/location-extras.ts` strictly hides them from public display until **all** of the following are true:

1. `verificationStatus` is `"Verified Completed Project"` (or `"Verified"`).
2. `ownerSignoff` is approved (non-empty and not `"Pending"` / `"No"` / `"Rejected"`).
3. `title`, `category`, `description`, `image`, and `imageAlt` contain no `[ENTER ...]` / `[CONFIRM ...]` placeholder text.
4. `image` points to an existing asset file under `public/`.

Individual location pages display only projects mapped to that exact location. Town Hub pages display only verified projects belonging to their own municipality.

---

## `financing-rebates.json`

Stores verified official financing and rebate programs from `Financing_and_Rebates` (`Verification_Status = "Verified Official Program"`), merged by stable `id` (`Program_ID`), plus optional `financing` / `incentives` slots for company-confirmed entries.

- Placeholder lender records (such as `FIN-009` marked `Placeholder — Confirm Company Lender`) are excluded from import and blocked by `lib/location-extras.ts`.
- `getVerifiedFinancingRebates(route)` filters `programs` strictly by `applicableRegions` matching `route.Region` (`Nassau County`, `Suffolk County`, or `New York City`), preserving exact `interestRate`, `eligibility`, `rebateOrIncentive`, `availability`, `officialSourceUrl`, and `lastVerifiedDate` values verbatim.
