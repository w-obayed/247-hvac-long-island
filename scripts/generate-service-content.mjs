import fs from 'node:fs';
import path from 'node:path';

const servicesPath = path.join(process.cwd(), 'data/generated/services.json');
const contentOutPath = path.join(process.cwd(), 'data/generated/service-content.json');
const services = JSON.parse(fs.readFileSync(servicesPath, 'utf8'));

// Collect real verified images on disk grouped by category
function listPublicImages(relDir) {
  const full = path.join(process.cwd(), 'public', relDir);
  if (!fs.existsSync(full)) return [];
  return fs
    .readdirSync(full)
    .filter((f) => /\.(jpg|jpeg|png|webp)$/i.test(f))
    .sort()
    .map((f) => `/${relDir.replace(/\\/g, '/')}/${f}`);
}

const pools = {
  ac: [
    '/images/ac-repair.jpg',
    '/images/air-conditioner.jpg',
    '/image-website/ac-installation.jpg',
    '/image-website/ac-installation-bd.jpg',
    '/image-website/air-con-installation.jpg',
    ...listPublicImages('247 havc/ac-installation'),
  ],
  heatPump: [
    ...listPublicImages('247 havc/heat-pump-repair'),
  ],
  heating: [
    ...listPublicImages('247 havc/heating-and-controls'),
    '/images/hero-hvac.jpg',
  ],
  boilerWater: [
    '/images/boiler.jpg',
    '/images/water-heater.jpg',
    '/image-website/boiller-installation-repair-e1661179456943.jpg',
    '/image-website/water-heater-installation.jpg',
    ...listPublicImages('247 havc/boiler-water-heater'),
  ],
  teamTech: [
    '/images/technician-service.jpg',
    '/images/technician-repair.jpg',
    ...listPublicImages('247 havc/about-team'),
    ...listPublicImages('247 havc/service-areas-contact'),
    '/247 havc/home/eecd853d-8982-4fca-bfef-5eec6f43619f.jpg',
  ],
  financing: ['/image-website/Flexible-Financing-Options-for-Your-HVAC-Needs.jpeg'],
};

const poolIdx = { ac: 0, heatPump: 0, heating: 0, boilerWater: 0, teamTech: 0, financing: 0 };
function nextImg(poolName) {
  const arr = pools[poolName];
  const img = arr[poolIdx[poolName] % arr.length];
  poolIdx[poolName]++;
  return img;
}

const MISSING_FIXTURE_IDS = new Set(['SRV-093', 'SRV-094', 'SRV-095', 'SRV-096', 'SRV-097']);

function assignImageAndAlt(srv) {
  const id = srv.Service_ID;
  const slug = srv.Service_Slug;
  const name = srv.Service_Name;

  if (MISSING_FIXTURE_IDS.has(id)) {
    return {
      Image_Public_Path: '',
      Image_ALT_Text: `${name} product installation and plumbing service on Long Island`,
      Image_Status: 'Missing',
    };
  }

  let img;
  let alt;

  if (slug.includes('financing') || slug.includes('rebate')) {
    img = nextImg('financing');
    alt = `${name} consultation and energy-efficiency upgrade options on Long Island`;
  } else if (
    slug.includes('boiler') ||
    slug.includes('water-heater') ||
    slug.includes('tankless') ||
    slug.includes('hydronic') ||
    slug.includes('radiant') ||
    slug.includes('snowmelt') ||
    slug.includes('pool-heater') ||
    slug.includes('oil-to-gas')
  ) {
    img = nextImg('boilerWater');
    alt = `Licensed technician servicing ${name.toLowerCase()} equipment in a Long Island mechanical room`;
  } else if (
    slug.includes('mini-split') ||
    slug.includes('ductless') ||
    slug.includes('heat-pump') ||
    slug.includes('vrf') ||
    slug.includes('multi-zone') ||
    slug.includes('fujitsu')
  ) {
    img = nextImg('heatPump');
    alt = `${name} outdoor condenser and inverter system installation in Long Island`;
  } else if (
    slug.includes('ac-') ||
    slug.includes('air-conditioning') ||
    slug.includes('cooling') ||
    slug.includes('coil') ||
    slug.includes('chiller') ||
    slug.includes('refrigeration') ||
    slug.includes('rooftop')
  ) {
    img = nextImg('ac');
    alt = `HVAC technician performing ${name.toLowerCase()} service for a Long Island property`;
  } else if (
    slug.includes('furnace') ||
    slug.includes('heating') ||
    slug.includes('thermostat') ||
    slug.includes('chimney')
  ) {
    img = nextImg('heating');
    alt = `Technician inspecting and servicing ${name.toLowerCase()} equipment on Long Island`;
  } else {
    img = nextImg('teamTech');
    alt = `247 HVAC of Long Island technician delivering ${name.toLowerCase()} across Nassau, Suffolk, and NYC`;
  }

  return {
    Image_Public_Path: img,
    Image_ALT_Text: alt,
    Image_Status: 'Verified',
  };
}

function detectDomain(srv) {
  const s = `${srv.Service_Slug} ${srv.Subcategory} ${srv.Primary_Pillar}`.toLowerCase();
  if (srv.Route_Type === 'Pillar Hub') return `hub:${srv.Pillar_Slug}`;
  if (s.includes('financing') || s.includes('rebate')) return 'financing';
  if (s.includes('boiler') || s.includes('hydronic') || s.includes('radiant') || s.includes('snowmelt') || s.includes('combi') || s.includes('oil-to-gas')) return 'boiler';
  if (s.includes('water-heater') || s.includes('tankless-water') || s.includes('pool-heater')) return 'water-heater';
  if (s.includes('furnace')) return 'furnace';
  if (s.includes('mini-split') || s.includes('ductless') || s.includes('fujitsu')) return 'ductless';
  if (s.includes('heat-pump') || s.includes('multi-zone') || s.includes('vrf')) return 'heat-pump';
  if (s.includes('chimney')) return 'chimney';
  if (s.includes('thermostat')) return 'thermostat';
  if (s.includes('duct-cleaning') || s.includes('aeroseal') || s.includes('merv') || s.includes('uv-light') || s.includes('humidifier') || s.includes('indoor-air') || s.includes('ventilation')) return 'iaq';
  if (s.includes('drain') || s.includes('clogs') || s.includes('leak') || s.includes('frozen') || s.includes('pressure') || s.includes('backflow') || s.includes('gas-line') || s.includes('filtration') || s.includes('plumbing') || s.includes('toilet') || s.includes('faucet') || s.includes('washlet')) return 'plumbing';
  if (s.includes('commercial') || s.includes('rooftop') || s.includes('refrigeration') || s.includes('chiller')) return 'commercial';
  if (s.includes('cooling') || s.includes('ac-') || s.includes('air-conditioning') || s.includes('coil')) return 'cooling';
  if (s.includes('heating')) return 'heating';
  return 'general-hvac';
}

const DOMAIN_PACKS = {
  cooling: {
    problems: [
      { title: 'System Blowing Warm Air', description: 'Low refrigerant, failed compressor contactors, or dirty condenser coils preventing proper heat rejection.' },
      { title: 'Frozen Evaporator Coils', description: 'Restricted airflow from clogged filters or low refrigerant causing ice buildup on indoor coils.' },
      { title: 'Frequent Short Cycling', description: 'Oversized equipment, faulty thermostat sensors, or pressure switches shutting the unit down prematurely.' },
      { title: 'Water Leaks Around Air Handler', description: 'Blocked condensate drain lines or cracked drain pans leading to moisture near indoor equipment.' },
      { title: 'Weak Airflow in Rooms', description: 'Blower motor wear, dirty squirrel-cage wheels, or leaky ductwork reducing conditioned air delivery.' },
      { title: 'Unusual Grinding or Buzzing Noises', description: 'Failing fan bearings, loose condenser fan blades, or weak electrical capacitors under summer load.' },
    ],
    equipment: [
      { name: 'Central Split Air Conditioners', description: 'Single-stage, two-stage, and variable-speed condensers matched to indoor evaporator coils.' },
      { name: 'High-SEER2 Condensing Units', description: 'Modern energy-efficient cooling equipment sized for Long Island summer humidity.' },
      { name: 'Air Handlers & Evaporator Coils', description: 'ECM variable-speed indoor air handlers and cased coils for balanced airflow.' },
      { name: 'Smart & Programmable Thermostats', description: 'Precision temperature and humidity controls for multi-stage cooling.' },
    ],
  },
  ductless: {
    problems: [
      { title: 'Blinking Operation or Timer Lights', description: 'Communication faults, thermistor errors, or inverter board codes interrupting zone operation.' },
      { title: 'Indoor Wall Unit Dripping Water', description: 'Algae or dust clogging the condensate drain line or failing mini-split condensate pumps.' },
      { title: 'Reduced Cooling or Heating Output', description: 'Dust-packed blower wheels, dirty washable filters, or slow flare-nut refrigerant leaks.' },
      { title: 'Musty Odors From Indoor Head', description: 'Moisture and biofilm accumulation on the indoor coil and barrel fan requiring deep cleaning.' },
      { title: 'Zone Not Responding to Remote', description: 'Receiver board issues, thermostat pairing glitches, or branch-box valve faults.' },
      { title: 'Outdoor Condenser Icing Up', description: 'Defrost sensor malfunction or blocked outdoor drainage during sub-freezing weather.' },
    ],
    equipment: [
      { name: 'Single-Zone Wall-Mounted Mini-Splits', description: 'Dedicated inverter units for bedrooms, additions, sunrooms, and garages.' },
      { name: 'Multi-Zone Inverter Condensers', description: 'Single outdoor units powering 2 to 8 independent indoor comfort zones.' },
      { name: 'Cold-Climate Ductless Heat Pumps', description: 'Low-ambient heating models engineered for reliable winter performance.' },
      { name: 'Ceiling Cassette & Slim-Duct Heads', description: 'Low-profile indoor air handlers for concealed architectural installations.' },
    ],
  },
  'heat-pump': {
    problems: [
      { title: 'Heat Pump Stuck in Cooling or Heating', description: 'Reversing valve solenoid failures or control board faults preventing seasonal changeover.' },
      { title: 'Excessive Frost on Outdoor Coil', description: 'Defrost board or ambient thermistor issues delaying automatic defrost cycles.' },
      { title: 'Auxiliary Heat Running Constantly', description: 'Low refrigerant charge or compressor modulation faults forcing expensive backup strip heat.' },
      { title: 'Inverter Drive Fault Codes', description: 'Voltage fluctuations, sensor drift, or power module alarms requiring diagnostic testing.' },
      { title: 'Weak Airflow Across Registers', description: 'Static pressure imbalances, dirty coils, or blower motor capacitor wear.' },
      { title: 'Outdoor Fan Not Spinning', description: 'Failed condenser fan motor, run capacitor, or ice obstruction in winter.' },
    ],
    equipment: [
      { name: 'Inverter Ducted Split Heat Pumps', description: 'Variable-capacity air-to-air heat pumps compatible with central ductwork.' },
      { name: 'Cold-Climate Air-Source Heat Pumps', description: 'High-efficiency systems built to maintain heating output in freezing Northeast weather.' },
      { name: 'Dual-Fuel Hybrid Systems', description: 'Heat pumps paired with gas furnaces or boilers for automatic winter fuel switching.' },
      { name: 'VRF / VRV Multi-Zone Systems', description: 'Commercial and large-residential variable refrigerant flow heat pump networks.' },
    ],
  },
  boiler: {
    problems: [
      { title: 'Radiators or Baseboards Staying Cold', description: 'Trapped air in hydronic loops, stuck zone valves, or failed circulator pumps.' },
      { title: 'Boiler Pressure Dropping or Spiking', description: 'Waterlogged expansion tanks, faulty pressure-reducing valves, or weeping relief valves.' },
      { title: 'Banging or Kettling Noises', description: 'Steam water hammer, mineral scale inside heat exchangers, or pitched pipe issues.' },
      { title: 'Pilot Light or Ignition Failure', description: 'Fouled flame sensors, faulty hot-surface igniters, or gas valve control lockouts.' },
      { title: 'Low-Water Cutoff Tripping', description: 'Actual water loss from a leak or fouled probe/float LWCO safety switches.' },
      { title: 'Condensate Drain Backups', description: 'Blocked neutralizer kits or condensate traps shutting down high-efficiency condensing boilers.' },
    ],
    equipment: [
      { name: 'Cast-Iron Gas & Oil Water Boilers', description: 'Durable hydronic boilers serving baseboard and radiator heating zones.' },
      { name: 'High-Efficiency Condensing Boilers', description: 'Modulating stainless-steel boilers delivering up to 95%+ AFUE performance.' },
      { name: 'Residential & Commercial Steam Boilers', description: 'Low-pressure steam boilers with properly piped Hartford loops and headers.' },
      { name: 'Tankless Combi & Hydronic Radiant Loops', description: 'Space-saving wall-hung units and radiant floor/snowmelt manifolds.' },
    ],
  },
  furnace: {
    problems: [
      { title: 'Furnace Blowing Cold Air', description: 'Dirty flame sensors, failed hot-surface igniters, or tripped high-limit safety switches.' },
      { title: 'Short Cycling Before Reaching Temp', description: 'Restricted return airflow, clogged filters, or overheating heat exchanger compartments.' },
      { title: 'Loud Rattling or Squealing Startup', description: 'Worn inducer draft motor bearings, loose blower wheels, or cracked belt/mountings.' },
      { title: 'Blower Fan Runs Continuously', description: 'Stuck fan relay, tripped limit switch, or thermostat fan-mode configuration errors.' },
      { title: 'Delayed Ignition or Burner Rollout', description: 'Dirty burner ports or draft issues requiring immediate safety inspection.' },
      { title: 'Thermostat Not Triggering Heat', description: 'Low-voltage transformer faults, loose control wiring, or dead thermostat batteries.' },
    ],
    equipment: [
      { name: '80% & 96%+ AFUE Gas Furnaces', description: 'Single-stage, two-stage, and modulating condensing forced-air furnaces.' },
      { name: 'Oil-Fired Warm-Air Furnaces', description: 'Service, burner tuning, and oil-to-gas furnace upgrade pathways.' },
      { name: 'ECM Variable-Speed Blowers', description: 'Quiet, efficient indoor air circulation matched to central cooling coils.' },
      { name: 'Combustion Venting & Flue Systems', description: 'Code-compliant PVC condensing vents and metal chimney connectors.' },
    ],
  },
  'water-heater': {
    problems: [
      { title: 'No Hot Water or Lukewarm Supply', description: 'Failed gas control valves, burned-out electric elements, or faulty thermopiles.' },
      { title: 'Water Pooling Around Tank Base', description: 'Leaking T&P relief valves, loose drain nipples, or internal tank corrosion.' },
      { title: 'Rumbling or Popping Tank Noises', description: 'Hard-water mineral sediment accumulating at the bottom of the storage tank.' },
      { title: 'Fluctuating Tankless Temperatures', description: 'Scale buildup in heat exchangers, fouled flow sensors, or cold-water sandwiching.' },
      { title: 'Rusty or Discolored Hot Water', description: 'Depleted sacrificial anode rods allowing interior tank or piping corrosion.' },
      { title: 'Tankless Ignition Error Codes', description: 'Blocked intake/exhaust vents, gas pressure drops, or condensate trap clogs.' },
    ],
    equipment: [
      { name: 'Gas & Power-Vent Tank Water Heaters', description: '40- to 75-gallon residential and high-recovery commercial storage tanks.' },
      { name: 'Condensing Tankless Water Heaters', description: 'Wall-mounted on-demand systems providing continuous domestic hot water.' },
      { name: 'Electric & Hybrid Heat Pump Tanks', description: 'High-efficiency electric water heating options for homes without gas.' },
      { name: 'Thermal Expansion & Recirculation Kits', description: 'Code-required expansion tanks and instant-hot-water circulation loops.' },
    ],
  },
  plumbing: {
    problems: [
      { title: 'Slow or Completely Blocked Drains', description: 'Grease, hair, soap scale, or tree root intrusion obstructing residential or commercial lines.' },
      { title: 'Hidden Pipe & Slab Leaks', description: 'Pinhole copper leaks, failing shutoff valves, or pressurized line seepage behind walls.' },
      { title: 'Frozen or Burst Winter Pipes', description: 'Uninsulated exterior wall or crawlspace piping splitting during Long Island cold snaps.' },
      { title: 'Low or Fluctuating Water Pressure', description: 'Failing pressure-reducing valves (PRVs), corroded galvanized pipes, or supply restrictions.' },
      { title: 'Gas Line Odor or Pressure Drop', description: 'Leaking threaded fittings or undersized gas piping requiring licensed leak testing.' },
      { title: 'Backflow & Cross-Connection Risks', description: 'Untested RPZ or backflow preventers needing annual certification or repair.' },
    ],
    equipment: [
      { name: 'Copper, PEX & Cast-Iron Piping', description: 'Supply and DWV piping repairs, repiping, and freeze-protection upgrades.' },
      { name: 'Drain Cleaning & Hydro-Clearing', description: 'Mechanical snaking and line clearing for kitchen, bath, and main sewer drains.' },
      { name: 'Backflow & PRV Assemblies', description: 'Pressure-reducing valves, RPZ devices, and main water shutoff replacements.' },
      { name: 'Gas Piping & Filtration Systems', description: 'Black-iron/CSST gas lines, whole-house carbon filters, and fixture installations.' },
    ],
  },
  iaq: {
    problems: [
      { title: 'Excessive Dust & Allergens', description: 'Leaky return ductwork pulling unfiltered attic/basement air or low-grade filters.' },
      { title: 'High Summer Indoor Humidity', description: 'Oversized cooling equipment or lack of dedicated dehumidification causing clammy rooms.' },
      { title: 'Dry Winter Air & Static Shock', description: 'Heated winter air dropping below comfortable 30–40% relative humidity.' },
      { title: 'Musty Odors From Supply Vents', description: 'Dust, pet dander, and microbial buildup inside air ducts and evaporator coils.' },
      { title: 'Uneven Room Temperatures', description: 'Duct leakage losing conditioned air before it reaches distant bedrooms.' },
      { title: 'Stale Air in Tightly Sealed Homes', description: 'Insufficient fresh-air exchange requiring balanced ERV/HRV ventilation.' },
    ],
    equipment: [
      { name: 'MERV 13 & Media Air Cleaners', description: 'High-efficiency pleated media cabinets capturing fine particulates and pollen.' },
      { name: 'UV-C Germicidal Coil Lights', description: 'Ultraviolet lamps mounted near evaporator coils to limit biological growth.' },
      { name: 'Whole-Home Humidifiers & Dehumidifiers', description: 'Duct-mounted steam, bypass, and ventilating moisture control systems.' },
      { name: 'Aeroseal & Ventilation (ERV/HRV)', description: 'Internal duct sealing and fresh-air heat/energy recovery ventilators.' },
    ],
  },
  commercial: {
    problems: [
      { title: 'Rooftop Unit Cooling or Heating Loss', description: 'Economizer failures, belt breaks, or compressor lockouts impacting tenant comfort.' },
      { title: 'Walk-In Cooler Temperature Drift', description: 'Dirty condenser coils, iced evaporators, or TXV faults risking inventory spoilage.' },
      { title: 'Chiller High-Head or Flow Alarms', description: 'Fouled heat exchangers, pump cavitation, or glycol/water flow sensor faults.' },
      { title: 'Unbalanced Multi-Zone Office Temps', description: 'VRF branch controller faults, stuck VAV dampers, or thermostat calibration drift.' },
      { title: 'Commercial Boiler Lockouts', description: 'Ignition failures, low-water cutoffs, or circulator wear in multi-unit buildings.' },
      { title: 'High Commercial Energy Bills', description: 'Simultaneous heating/cooling conflicts, stuck outside-air dampers, or neglected filters.' },
    ],
    equipment: [
      { name: 'Commercial Rooftop Units (RTUs)', description: 'Packaged gas/electric and heat pump rooftops for retail, offices, and warehouses.' },
      { name: 'VRF / VRV Multi-Zone Systems', description: 'Scalable inverter zoning for simultaneous commercial heating and cooling.' },
      { name: 'Commercial Chillers & Boilers', description: 'Large-capacity chilled-water and hydronic heating plant equipment.' },
      { name: 'Commercial Refrigeration', description: 'Walk-in coolers, freezers, and commercial ice/prep refrigeration service.' },
    ],
  },
  chimney: {
    problems: [
      { title: 'Creosote & Soot Buildup', description: 'Combustion residue restricting flue draft and creating chimney fire hazards.' },
      { title: 'Damaged or Missing Chimney Liner', description: 'Deteriorated clay tiles or unlined flues allowing flue gases or condensation damage.' },
      { title: 'Draft & Spillage Issues', description: 'Blockages from bird nests, leaves, or masonry debris pushing exhaust back inside.' },
      { title: 'Cracked Chimney Crown or Cap', description: 'Missing rain caps allowing moisture intrusion into heating appliance flues.' },
    ],
    equipment: [
      { name: 'Heating Appliance Flues & Liners', description: 'Stainless-steel chimney liners for gas and oil boilers, furnaces, and water heaters.' },
      { name: 'Chimney Caps & Dampers', description: 'Weatherproofing caps and animal guards protecting vertical exhaust flues.' },
      { name: 'Masonry & Connector Pipes', description: 'Inspection and cleaning of breechings, thimbles, and chimney crowns.' },
    ],
  },
  thermostat: {
    problems: [
      { title: 'Blank Screen or No Power', description: 'Missing C-wire, blown 3A/5A air-handler fuse, or tripped float switch.' },
      { title: 'Inaccurate Temperature Readings', description: 'Poor thermostat placement near drafts/sunlight or drifting internal sensors.' },
      { title: 'Wi-Fi & App Disconnections', description: 'Network pairing drops or firmware issues preventing remote scheduling.' },
      { title: 'Equipment Short Cycling or Stage Lock', description: 'Misconfigured heat-pump O/B reversing settings or staging differentials.' },
    ],
    equipment: [
      { name: 'Smart Wi-Fi Thermostats', description: 'App-controlled, geofencing, and energy-reporting thermostats.' },
      { name: 'Multi-Stage & Dual-Fuel Controls', description: 'Thermostats configured for 2-stage furnaces, heat pumps, and humidifiers.' },
      { name: 'C-Wire & Relay Kits', description: 'Clean low-voltage wiring upgrades for older Long Island homes.' },
    ],
  },
  financing: {
    problems: [
      { title: 'Unexpected Emergency Breakdowns', description: 'Replacing a failed boiler, furnace, or central AC without straining household cash flow.' },
      { title: 'Outdated Low-Efficiency Equipment', description: 'High utility bills from aging systems when high-SEER2 or condensing upgrades qualify for rebates.' },
      { title: 'Navigating Utility Rebate Paperwork', description: 'Understanding PSEG Long Island, National Grid, or NYS Clean Heat eligibility requirements.' },
      { title: 'Comparing Repair vs. Replacement ROI', description: 'Evaluating monthly payments against ongoing repair costs and energy savings.' },
    ],
    equipment: [
      { name: 'High-Efficiency Heat Pumps & Mini-Splits', description: 'Cold-climate inverter systems often eligible for utility heat-pump incentives.' },
      { name: '96%+ AFUE Condensing Boilers & Furnaces', description: 'High-efficiency heating replacements reducing winter fuel consumption.' },
      { name: 'High-SEER2 Central Air Conditioning', description: 'Modern variable-speed cooling systems built for summer efficiency.' },
    ],
  },
  heating: {
    problems: [
      { title: 'Complete Loss of Heat', description: 'Ignition lockouts, tripped safety switches, or circulator failures during freezing weather.' },
      { title: 'Uneven Room-to-Room Heating', description: 'Air-bound radiators, leaky ducts, or unbalanced dampers leaving rooms cold.' },
      { title: 'Rising Winter Heating Bills', description: 'Fouled burners, dirty filters, or aging low-efficiency equipment working overtime.' },
      { title: 'Strange Clanking, Whistling, or Soot', description: 'Combustion or hydronic issues needing prompt diagnostic inspection.' },
      { title: 'Frequent System Resets', description: 'Safety sensors shutting equipment down due to airflow or pressure faults.' },
      { title: 'Thermostat Not Calling for Heat', description: 'Control board, transformer, or zone-valve end-switch malfunctions.' },
    ],
    equipment: [
      { name: 'Gas & Oil Furnaces', description: 'Forced-air heating repair, replacement, and safety inspections.' },
      { name: 'Hot-Water & Steam Boilers', description: 'Cast-iron and condensing hydronic heating systems.' },
      { name: 'Heat Pumps & Mini-Splits', description: 'All-electric and dual-fuel heating for Long Island homes.' },
      { name: 'Radiant Floor & Hydronic Zones', description: 'Manifolds, circulators, and smart zone controls.' },
    ],
  },
  'general-hvac': {
    problems: [
      { title: 'Sudden System Shutdowns', description: 'Electrical, control-board, or safety-switch trips requiring rapid diagnostics.' },
      { title: 'Poor Airflow & Comfort Imbalances', description: 'Duct restrictions, dirty blowers, or sizing mismatches across rooms.' },
      { title: 'Rising Energy Consumption', description: 'Neglected coils, worn motors, or aging equipment losing seasonal efficiency.' },
      { title: 'Unusual Noises or Odors', description: 'Mechanical wear, loose panels, or drainage/combustion concerns.' },
    ],
    equipment: [
      { name: 'Central Heating & Cooling Systems', description: 'Furnaces, air handlers, and split-system air conditioners.' },
      { name: 'Ductless & Heat Pump Systems', description: 'Single-zone and multi-zone inverter comfort equipment.' },
      { name: 'Boilers & Water Heaters', description: 'Hydronic heating and domestic hot water appliances.' },
    ],
  },
};

const HUB_CONFIGS = {
  'plumbing-service': {
    domain: 'plumbing',
    heroIntro: 'Licensed 24/7 residential and commercial plumbing repair, drain clearing, leak detection, water heater service, and gas line work across Nassau County, Suffolk County, and NYC.',
    introHeading: 'Complete Plumbing Solutions for Long Island & NYC Homes and Businesses',
    introParagraphs: [
      'From sudden pipe leaks and backed-up main drains to tankless water heater upgrades and backflow testing, plumbing issues require fast, code-compliant workmanship to protect your property from water damage.',
      '247 HVAC of Long Island provides responsive residential and commercial plumbing services across Nassau County, Suffolk County, and all five NYC boroughs—combining diagnostic accuracy with clean, durable repairs.',
    ],
    solutionsHeading: 'Our Plumbing Services',
    solutionsIntro: 'Explore our full suite of specialized plumbing, drain, water heater, and gas-line services.',
    processSteps: [
      { step: '01', title: '24/7 Dispatch & Assessment', description: 'Immediate scheduling for leaks, backups, or planned plumbing upgrades.' },
      { step: '02', title: 'Diagnostic Inspection', description: 'Pinpointing leak sources, drain blockages, pressure faults, or water heater failures.' },
      { step: '03', title: 'Upfront Estimate', description: 'Clear scope and repair/replacement options explained before work begins.' },
      { step: '04', title: 'Code-Compliant Repair or Install', description: 'Clean piping, valve, drain, or appliance work using durable materials.' },
      { step: '05', title: 'Pressure & Leak Verification', description: 'Final flow, pressure, and shutoff testing before we leave your property.' },
    ],
  },
  'heating-service': {
    domain: 'heating',
    heroIntro: 'Fast, reliable heating repair, boiler and furnace replacement, cold-climate heat pumps, and seasonal heating tune-ups across Long Island and New York City.',
    introHeading: 'Dependable Heating Services Built for Northeast Winters',
    introParagraphs: [
      'When freezing temperatures arrive on Long Island, a reliable furnace, boiler, or heat pump is essential for home safety and comfort. Even minor ignition, circulator, or airflow faults can escalate into full system lockouts during cold snaps.',
      'Our heating specialists service gas, oil, steam, hydronic, and electric heat pump systems for residential and commercial properties across Nassau County, Suffolk County, and NYC—24 hours a day.',
    ],
    solutionsHeading: 'Our Heating Services',
    solutionsIntro: 'Select a specialized heating service below for detailed repair, installation, and maintenance information.',
    processSteps: [
      { step: '01', title: 'Rapid Heating Dispatch', description: 'Priority 24/7 response for no-heat emergencies and scheduled heating consultations.' },
      { step: '02', title: 'Safety & Combustion Check', description: 'Inspecting heat exchangers, ignition controls, gas/oil pressure, and hydronic flow.' },
      { step: '03', title: 'Clear Recommendations', description: 'Honest repair vs. replacement guidance tailored to your equipment age and budget.' },
      { step: '04', title: 'Precision Repair or Install', description: 'OEM-grade component repairs or properly sized boiler, furnace, and heat pump installs.' },
      { step: '05', title: 'Final Heat & Safety Test', description: 'Verifying steady cycle operation, venting safety, and balanced room warmth.' },
    ],
  },
  'cooling-service': {
    domain: 'cooling',
    heroIntro: '24/7 air conditioning repair, high-SEER2 central AC installation, ductless mini-splits, and commercial cooling service across Long Island and NYC.',
    introHeading: 'High-Efficiency Cooling Services for Humid Long Island Summers',
    introParagraphs: [
      'Long Island summers bring high heat and coastal humidity that put heavy demand on central air conditioners, ductless mini-splits, and commercial rooftop units. Proper sizing, clean coils, and accurate refrigerant charge are critical for reliable cooling.',
      '247 HVAC of Long Island delivers fast AC diagnostics, seasonal tune-ups, and modern inverter cooling installations across Nassau County, Suffolk County, and NYC.',
    ],
    solutionsHeading: 'Our Cooling Services',
    solutionsIntro: 'Browse our residential and commercial air conditioning, ductless, and VRF cooling services.',
    processSteps: [
      { step: '01', title: 'Fast Cooling Dispatch', description: 'Same-day emergency AC repair and scheduled cooling estimates.' },
      { step: '02', title: 'System & Airflow Diagnostics', description: 'Testing electrical components, subcooling/superheat, coils, and static pressure.' },
      { step: '03', title: 'Transparent Options', description: 'Clear repair pricing or Manual J load-sized replacement recommendations.' },
      { step: '04', title: 'Expert Repair or Installation', description: 'Clean workmanship, nitrogen-purged brazing, and deep vacuum commissioning.' },
      { step: '05', title: 'Temperature Split Verification', description: 'Confirming crisp supply air, proper drainage, and quiet outdoor operation.' },
    ],
  },
  'maintenance-service': {
    domain: 'general-hvac',
    heroIntro: 'Preventive HVAC maintenance plans, seasonal heating and cooling tune-ups, brand-specific equipment care, and diagnostic troubleshooting guides.',
    introHeading: 'Protect Comfort & Equipment Longevity With Preventive Maintenance',
    introParagraphs: [
      'Routine spring cooling and fall heating inspections catch worn capacitors, dirty coils, clogged condensate drains, and combustion drift before they cause inconvenient peak-season breakdowns.',
      'Our Maintenance Hub also connects you with brand-specific equipment guides and care resources for Bosch, Fujitsu, Weil-McLain, Rheem, A. O. Smith, and leading plumbing fixtures.',
    ],
    solutionsHeading: 'Maintenance Plans, Equipment Guides & Care Services',
    solutionsIntro: 'Explore our preventive maintenance plans, brand-specific equipment pages, and troubleshooting resources.',
    processSteps: [
      { step: '01', title: 'Seasonal Scheduling', description: 'Convenient spring AC and fall heating appointments across Long Island & NYC.' },
      { step: '02', title: 'Multi-Point Inspection', description: 'Checking electrical draw, refrigerant pressures, safety switches, and combustion.' },
      { step: '03', title: 'Deep Cleaning & Calibration', description: 'Clearing coils, traps, burners, and condensate lines for peak efficiency.' },
      { step: '04', title: 'Detailed Health Report', description: 'Transparent notes on worn parts and preventive recommendations.' },
    ],
  },
  'residential-service': {
    domain: 'general-hvac',
    heroIntro: 'Complete home HVAC, indoor air quality, 24/7 emergency repair, duct sealing, financing, and utility rebate support for Long Island and NYC homeowners.',
    introHeading: 'Complete Home Comfort & Indoor Air Quality for Long Island Families',
    introParagraphs: [
      'Every Long Island home—from historic colonials and capes to modern townhomes and NYC brownstones—has unique heating, cooling, and indoor air quality requirements.',
      '247 HVAC of Long Island provides full-service residential HVAC repair, replacement, duct cleaning, Aeroseal duct sealing, filtration, and 24/7 emergency dispatch.',
    ],
    solutionsHeading: 'Our Residential HVAC & Air Quality Services',
    solutionsIntro: 'Explore home heating, cooling, indoor air quality, financing, and rebate services.',
    processSteps: [
      { step: '01', title: 'Home Comfort Consultation', description: 'Listening to hot/cold spot concerns, air quality goals, and energy bill priorities.' },
      { step: '02', title: 'Whole-Home Assessment', description: 'Evaluating existing equipment, ductwork, ventilation, and electrical capacity.' },
      { step: '03', title: 'Tailored Home Options', description: 'Presenting clear repair, IAQ, or high-efficiency replacement options with financing/rebate info.' },
      { step: '04', title: 'Clean In-Home Execution', description: 'Respectful technicians protecting floors and completing work cleanly.' },
      { step: '05', title: 'Walkthrough & Support', description: 'Reviewing thermostat operation, filter care, and ongoing maintenance.' },
    ],
  },
  'commercial-service': {
    domain: 'commercial',
    heroIntro: 'Commercial HVAC, rooftop packaged units, VRF/VRV zoning, commercial boilers, chillers, refrigeration, and preventive maintenance contracts.',
    introHeading: 'Reliable Commercial HVAC & Refrigeration for Long Island & NYC Businesses',
    introParagraphs: [
      'Unplanned HVAC or refrigeration downtime directly impacts employees, tenants, customers, and inventory. Commercial systems require technicians who understand rooftop packaged equipment, multi-zone VRF, chillers, and commercial boilers.',
      '247 HVAC of Long Island supports retail stores, restaurants, offices, warehouses, and multi-family buildings with 24/7 emergency service and scheduled commercial maintenance.',
    ],
    solutionsHeading: 'Our Commercial HVAC Services',
    solutionsIntro: 'Explore commercial heating, cooling, rooftop unit, chiller, refrigeration, and maintenance solutions.',
    processSteps: [
      { step: '01', title: 'Priority Commercial Dispatch', description: 'Rapid response to minimize operational disruption and protect inventory.' },
      { step: '02', title: 'System & Load Diagnostics', description: 'Inspecting RTUs, chillers, VRF controllers, refrigeration circuits, and boilers.' },
      { step: '03', title: 'Scope & Quote Approval', description: 'Clear commercial proposals for repair, retrofit, or scheduled PM agreements.' },
      { step: '04', title: 'Code-Compliant Execution', description: 'Safe rooftop, mechanical-room, and commercial space service.' },
      { step: '05', title: 'Ongoing PM Reporting', description: 'Consistent filter, belt, coil, and safety documentation for property managers.' },
    ],
  },
};

function formatServicePhrase(name) {
  const acronyms = new Set(['AC', 'HVAC', 'UV', 'MERV', 'VRF', 'VRV', 'AFUE', 'SEER2', 'ACIQ', 'TOTO', 'AO', 'NYC']);
  return name
    .split(' ')
    .map((w) => (acronyms.has(w.toUpperCase()) ? w.toUpperCase() : w.toLowerCase()))
    .join(' ');
}

const bannerPoolIdx = { ac: 4, heatPump: 5, heating: 3, boilerWater: 3, teamTech: 3, financing: 0 };
function assignBannerImage(srv, introImg) {
  const slug = srv.Service_Slug;
  const name = srv.Service_Name;
  let poolName = 'teamTech';
  if (
    slug.includes('boiler') ||
    slug.includes('water-heater') ||
    slug.includes('tankless') ||
    slug.includes('hydronic') ||
    slug.includes('radiant') ||
    slug.includes('snowmelt') ||
    slug.includes('pool-heater') ||
    slug.includes('oil-to-gas')
  ) {
    poolName = 'boilerWater';
  } else if (
    slug.includes('mini-split') ||
    slug.includes('ductless') ||
    slug.includes('heat-pump') ||
    slug.includes('vrf') ||
    slug.includes('multi-zone') ||
    slug.includes('fujitsu')
  ) {
    poolName = 'heatPump';
  } else if (
    slug.includes('ac-') ||
    slug.includes('air-conditioning') ||
    slug.includes('cooling') ||
    slug.includes('coil') ||
    slug.includes('chiller') ||
    slug.includes('refrigeration') ||
    slug.includes('rooftop')
  ) {
    poolName = 'ac';
  } else if (
    slug.includes('furnace') ||
    slug.includes('heating') ||
    slug.includes('thermostat') ||
    slug.includes('chimney')
  ) {
    poolName = 'heating';
  }

  const arr = pools[poolName];
  let candidate = arr[bannerPoolIdx[poolName] % arr.length];
  bannerPoolIdx[poolName]++;
  if (candidate === introImg && arr.length > 1) {
    candidate = arr[bannerPoolIdx[poolName] % arr.length];
    bannerPoolIdx[poolName]++;
  }
  return {
    bannerImage: candidate,
    bannerImageAlt: `${name} service banner background for Long Island and NYC`,
  };
}

function buildIndividualContent(srv) {
  const name = srv.Service_Name;
  const phrase = formatServicePhrase(name);
  const domain = detectDomain(srv);
  const pack = DOMAIN_PACKS[domain] || DOMAIN_PACKS['general-hvac'];
  const isGuide = srv.Route_Type === 'Resource / Guide';
  const isBrand = srv.Route_Type === 'Brand / Equipment Page';
  const isPlumbingDomain = domain === 'plumbing' || domain === 'water-heater';

  const heroIntro =
    srv.Meta_Description && srv.Meta_Description.length > 40
      ? srv.Meta_Description
      : `Trusted ${phrase} across Nassau County, Suffolk County, and NYC. Call 247 HVAC of Long Island for fast diagnostics, upfront estimates, and 24/7 support.`;

  const introHeading = isGuide
    ? `${name}: Practical Guidance for Long Island Property Owners`
    : `Professional ${name} Services on Long Island`;

  const introParagraphs = isGuide
    ? [
        `${name} is designed to help Long Island and NYC homeowners make informed decisions about equipment performance, diagnostics, and when to call a licensed technician.`,
        `Whether you are troubleshooting an immediate issue or planning an upgrade, 247 HVAC of Long Island provides transparent inspections, accurate testing, and 24/7 field support across Nassau County, Suffolk County, and the five boroughs.`,
      ]
    : isBrand
      ? [
          `247 HVAC of Long Island provides dedicated installation, diagnostic repair, and preventive maintenance for ${name} across Nassau County, Suffolk County, and NYC.`,
          `Our technicians evaluate sizing, venting, electrical requirements, and system compatibility so your ${name} equipment delivers dependable efficiency and year-round comfort.`,
        ]
      : isPlumbingDomain
        ? [
            `Reliable ${phrase} is essential for protecting your Long Island home or business from water damage, drainage backups, and supply interruptions. Addressing piping, fixture, or hot-water issues early prevents costly structural repairs.`,
            `Our technicians deliver thorough ${phrase} for residential and commercial properties across Nassau County, Suffolk County, and NYC—with upfront estimates and 24/7 emergency availability.`,
          ]
        : [
            `Reliable ${phrase} is essential for maintaining safe, efficient comfort in Long Island's humid summers and freezing winters. Addressing performance issues early prevents costly breakdowns and extends equipment life.`,
            `Our technicians deliver thorough ${phrase} for residential and commercial properties across Nassau County, Suffolk County, and NYC—with upfront estimates and 24/7 emergency availability.`,
          ];

  const introHighlights = [
    '24/7 Emergency Dispatch Across Long Island & NYC',
    'Upfront, Transparent Diagnostic Estimates',
    'Residential & Commercial System Support',
    'Serving Nassau, Suffolk & All 5 NYC Boroughs',
  ];

  // Tailored solutions based on service name
  const solutions = [];
  const lower = name.toLowerCase();
  if (!lower.includes('repair only')) {
    solutions.push({
      title: `${name} Installation & Replacement`,
      description: `Proper sizing, code-compliant setup, and full commissioning for new ${name.toLowerCase()} projects.`,
      category: 'Installation',
    });
  }
  solutions.push({
    title: `${name} Diagnostics & Repair`,
    description: `Fast troubleshooting and durable component repairs to restore safe, reliable operation.`,
    category: 'Repair',
  });
  solutions.push({
    title: `Preventive ${name} Maintenance`,
    description: `Scheduled inspections, cleaning, and safety testing to reduce unexpected breakdowns.`,
    category: 'Maintenance',
  });
  if (lower.includes('emergency') || lower.includes('repair')) {
    solutions.push({
      title: `24/7 Emergency Response`,
      description: `Round-the-clock technician dispatch when urgent ${name.toLowerCase()} issues cannot wait.`,
      category: 'Emergency',
    });
  } else {
    solutions.push({
      title: `System Upgrades & Efficiency Checks`,
      description: `Evaluating existing equipment performance and recommending practical efficiency improvements.`,
      category: 'Upgrades',
    });
  }

  const processSteps = isGuide
    ? [
        { step: '01', title: 'Review Symptoms or Goals', description: `Identify the specific ${name.toLowerCase()} question, fault code, or comparison factor.` },
        { step: '02', title: 'On-Site Inspection', description: 'A technician verifies actual equipment condition, sizing, and safety.' },
        { step: '03', title: 'Clear Options', description: 'Receive straightforward repair, adjustment, or replacement recommendations.' },
        { step: '04', title: 'Professional Execution', description: 'Complete the approved work cleanly and test full system operation.' },
      ]
    : [
        { step: '01', title: 'Initial Consultation & Dispatch', description: `Schedule your ${name.toLowerCase()} visit—including 24/7 emergency dispatch when needed.` },
        { step: '02', title: 'System Inspection', description: `Thoroughly inspect equipment, controls, connections, and operating pressures.` },
        { step: '03', title: 'Diagnosis & Upfront Estimate', description: 'Explain what we found and provide clear options before any work starts.' },
        { step: '04', title: 'Service or Installation', description: `Perform precision ${name.toLowerCase()} using quality components and code-compliant methods.` },
        { step: '05', title: 'Final Verification', description: 'Test safety controls, airflow/flow rates, and performance before wrapping up.' },
      ];

  const faqs = [
    {
      question: `When should I call a professional for ${phrase}?`,
      answer: isPlumbingDomain
        ? `Contact a licensed technician as soon as you notice slow drains, hidden moisture, pipe leaks, low water pressure, or inconsistent hot water. Early diagnostics help prevent water damage.`
        : `Contact a licensed technician as soon as you notice inconsistent performance, unusual noises, leaks, error codes, or rising energy bills. Early diagnostics help prevent larger system failures.`,
    },
    {
      question: `Does 247 HVAC provide both repair and replacement for ${phrase}?`,
      answer: `Yes. We evaluate your current equipment condition, safety, and repair cost versus replacement value so you can choose the most practical option for your property.`,
    },
    {
      question: `Which areas do you cover for ${phrase}?`,
      answer: `We serve homeowners and businesses across Nassau County, Suffolk County, Queens, Brooklyn, Manhattan, the Bronx, and Staten Island.`,
    },
    {
      question: `Is emergency service available for urgent ${phrase} issues?`,
      answer: `Yes, our team provides 24/7 emergency dispatch. Call (516) 717-7515 any time for immediate assistance.`,
    },
    {
      question: `How can I keep my system running reliably after ${phrase}?`,
      answer: isPlumbingDomain
        ? `Routine inspections—such as drain maintenance, shutoff valve checks, pressure testing, and annual water heater flushing—help prevent unexpected leaks and backups.`
        : `Routine annual or seasonal preventive maintenance—such as filter changes, coil or burner cleaning, and safety control checks—helps maintain efficiency and reduce breakdowns.`,
    },
  ];

  const bannerData = assignBannerImage(srv, srv.Image_Public_Path);

  return {
    serviceId: srv.Service_ID,
    ...bannerData,
    heroIntro,
    introHeading,
    introParagraphs,
    introHighlights,
    solutionsHeading: `Our ${name} Solutions`,
    solutionsIntro: `Comprehensive ${name.toLowerCase()} options tailored for Long Island and NYC residential and commercial properties.`,
    solutions,
    problemsHeading: `Common ${name} Problems We Fix`,
    problemsIntro: `Our technicians diagnose and resolve these frequent issues affecting ${name.toLowerCase()} performance and reliability.`,
    problems: pack.problems,
    processHeading: `Our ${name} Process`,
    processSteps,
    equipmentHeading: `Systems & Equipment We Service`,
    equipmentItems: pack.equipment,
    whyChoosePoints: [
      { title: '24/7 Local Dispatch', description: 'Available day and night for urgent heating, cooling, and plumbing needs across Long Island & NYC.' },
      { title: 'Upfront Estimates', description: 'Clear diagnostic findings and scope explanations before work begins.' },
      { title: 'Residential & Commercial Experience', description: 'Equipped for single-family homes, multi-unit buildings, and commercial properties.' },
      { title: 'Quality Workmanship', description: 'Clean, code-compliant installations and repairs focused on long-term reliability.' },
    ],
    faqs,
    finalCtaHeading: `Need Reliable ${name} on Long Island?`,
    finalCtaDescription: `Call (516) 717-7515 or request service online for fast, professional ${name.toLowerCase()} across Nassau County, Suffolk County, and NYC.`,
  };
}

function buildHubContent(srv, pillarChildren) {
  const cfg = HUB_CONFIGS[srv.Pillar_Slug];
  const pack = DOMAIN_PACKS[cfg.domain] || DOMAIN_PACKS['general-hvac'];
  const name = srv.Primary_Pillar;

  const bannerData = assignBannerImage(srv, srv.Image_Public_Path);

  return {
    serviceId: srv.Service_ID,
    ...bannerData,
    heroIntro: cfg.heroIntro,
    introHeading: cfg.introHeading,
    introParagraphs: cfg.introParagraphs,
    introHighlights: [
      '24/7 Emergency Dispatch Across Long Island & NYC',
      'Upfront, Transparent Estimates',
      'Residential & Commercial Capabilities',
      'Nassau, Suffolk & All 5 NYC Boroughs',
    ],
    solutionsHeading: cfg.solutionsHeading,
    solutionsIntro: cfg.solutionsIntro,
    solutions: pillarChildren.slice(0, 6).map((c) => ({
      title: c.Service_Name,
      description: c.Meta_Description,
      category: c.Subcategory,
    })),
    problemsHeading: `Common ${name} Problems We Solve`,
    problemsIntro: `Our technicians diagnose and resolve the full range of ${name.toLowerCase()} issues for Long Island and NYC properties.`,
    problems: pack.problems,
    processHeading: `Our ${name} Service Process`,
    processSteps: cfg.processSteps,
    equipmentHeading: `${name} Systems & Equipment We Service`,
    equipmentItems: pack.equipment,
    whyChoosePoints: [
      { title: '24/7 Emergency Availability', description: `Round-the-clock dispatch for urgent ${name.toLowerCase()} breakdowns.` },
      { title: 'Transparent Recommendations', description: 'Honest repair vs. replacement guidance before any work begins.' },
      { title: 'Broad Equipment Knowledge', description: 'Servicing leading residential and commercial HVAC and plumbing brands.' },
      { title: 'Long Island & NYC Coverage', description: 'Local technicians serving Nassau County, Suffolk County, and NYC.' },
    ],
    faqs: [
      {
        question: `What ${name.toLowerCase()} services does 247 HVAC of Long Island offer?`,
        answer: `We provide installation, replacement, diagnostic repair, emergency response, and preventive maintenance across all core ${name.toLowerCase()} systems.`,
      },
      {
        question: `Do you offer 24/7 emergency ${name.toLowerCase()} service?`,
        answer: `Yes. Call (516) 717-7515 any time, day or night, for emergency dispatch across Nassau, Suffolk, and NYC.`,
      },
      {
        question: `Do you work on both residential and commercial ${name.toLowerCase()} systems?`,
        answer: `Yes. Our technicians support single-family homes, multi-family properties, retail spaces, offices, and commercial facilities.`,
      },
      {
        question: `Should I repair or replace my aging ${name.toLowerCase()} equipment?`,
        answer: `We inspect system condition, safety, and repair costs compared to modern high-efficiency replacement options so you can make an informed decision.`,
      },
      {
        question: `How do I schedule a ${name.toLowerCase()} estimate or tune-up?`,
        answer: `Click Request Service on this page or call (516) 717-7515 to book an appointment at your convenience.`,
      },
    ],
    finalCtaHeading: `Schedule ${name} Service on Long Island Today`,
    finalCtaDescription: `Call (516) 717-7515 or request service online for 24/7 ${name.toLowerCase()} repair, installation, and maintenance.`,
  };
}

const contentRecords = [];
const updatedServices = services.map((srv) => {
  const imgData = assignImageAndAlt(srv);
  const updated = { ...srv, ...imgData };
  if (srv.Route_Type === 'Pillar Hub') {
    const children = services.filter(
      (c) => c.Pillar_Slug === srv.Pillar_Slug && c.Route_Type !== 'Pillar Hub'
    );
    contentRecords.push(buildHubContent(updated, children));
  } else {
    contentRecords.push(buildIndividualContent(updated));
  }
  return updated;
});

fs.writeFileSync(servicesPath, JSON.stringify(updatedServices, null, 2), 'utf8');
fs.writeFileSync(contentOutPath, JSON.stringify(contentRecords, null, 2), 'utf8');
console.log(`Updated ${updatedServices.length} services and generated ${contentRecords.length} content records.`);
