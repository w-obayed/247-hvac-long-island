export const LEARNING_CATEGORIES = [
  'HVAC Basics',
  'Heating Systems',
  'Air Conditioning',
  'Heat Pumps',
  'Boilers & Hydronics',
  'Ductless Mini-Splits',
  'Commercial HVAC',
  'Indoor Air Quality',
  'Water Heaters',
  'Maintenance & Repairs',
  'Energy Efficiency',
  'Troubleshooting Guides',
] as const;

export type LearningCategory = (typeof LEARNING_CATEGORIES)[number];

export interface ArticleSection {
  id: string;
  heading: string;
  level: 2 | 3;
  paragraphs?: string[];
  items?: Array<{ label?: string; text: string }>;
  faq?: Array<{ question: string; answer: string }>;
}

export interface LearningArticle {
  number: number;
  slug: string;
  title: string;
  subtitle?: string;
  category: LearningCategory;
  secondaryCategories?: LearningCategory[];
  author: '247 HVAC of Long Island';
  technicalReviewer: string;
  publishedAt: string;
  updatedAt: string;
  featured?: boolean;
  seoTitle: string;
  metaDescription: string;
  keywords: string[];
  image: string;
  imageAlt: string;
  intro: string[];
  sections: ArticleSection[];
  ctaNote?: string;
}

const AUTHOR = '247 HVAC of Long Island' as const;
const TECHNICAL_REVIEWER = '247 HVAC Master Technical Team';

const STANDARD_CTA_NOTE =
  '247 HVAC serves designated areas of Long Island and NYC. Call 516-717-7515 to request service or an installation estimate. Emergency service is subject to location and technician availability.';

function buildStandardArticleSections(params: {
  whatYouShouldKnow: string;
  whatOwnersCanDo: string;
  professionalEvaluation: string;
  faqQuestion: string;
  faqAnswer: string;
}): ArticleSection[] {
  return [
    {
      id: 'what-you-should-know',
      heading: 'What you should know',
      level: 2,
      paragraphs: [params.whatYouShouldKnow],
    },
    {
      id: 'what-property-owners-can-do',
      heading: 'What property owners can do',
      level: 2,
      paragraphs: [params.whatOwnersCanDo],
    },
    {
      id: 'professional-evaluation',
      heading: 'Professional evaluation',
      level: 2,
      paragraphs: [params.professionalEvaluation],
    },
    {
      id: 'frequently-asked-question',
      heading: 'Frequently asked question',
      level: 2,
      faq: [
        {
          question: params.faqQuestion,
          answer: params.faqAnswer,
        },
      ],
    },
  ];
}

export const LEARNING_ARTICLES: LearningArticle[] = [
  // =========================================================================
  // ARTICLE 01 — Anchor Guide (Full Long-Form Content)
  // =========================================================================
  {
    number: 1,
    slug: 'hvac-101-understanding-the-basics',
    title: 'HVAC 101: The Complete Guide to Heating, Ventilation and Air Conditioning',
    subtitle:
      'Everything Long Island and New York City homeowners need to know about indoor comfort, energy efficiency and HVAC equipment.',
    category: 'HVAC Basics',
    secondaryCategories: ['Maintenance & Repairs', 'Energy Efficiency'],
    author: AUTHOR,
    technicalReviewer: TECHNICAL_REVIEWER,
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-01',
    featured: true,
    seoTitle: 'HVAC 101: Complete Heating & Cooling Guide | 247 HVAC',
    metaDescription:
      'Learn how HVAC systems work, compare heating and cooling equipment, discover maintenance tips and find the right HVAC solution for your Long Island home.',
    keywords: [
      'HVAC systems explained',
      'HVAC basics',
      'heating and cooling systems',
      'HVAC Long Island',
      'heat pumps',
      'HVAC maintenance',
    ],
    image: '/images/learning-center/hvac-heating-cooling-guide-long-island.webp',
    imageAlt: 'Residential heating and air conditioning equipment on Long Island.',
    intro: [
      'Your heating and cooling system is one of the most important investments in your property. Whether you live in a single-family home in Nassau County, a luxury residence in Suffolk County or an apartment in Manhattan, selecting and maintaining the right HVAC equipment can significantly improve your comfort and help manage operating costs.',
      'At 247 HVAC, we believe informed customers make better decisions. This comprehensive guide will help you understand your equipment, recognize potential problems and determine when professional service is necessary.',
    ],
    sections: [
      {
        id: 'what-is-hvac',
        heading: 'What Is HVAC?',
        level: 2,
        paragraphs: [
          'HVAC stands for Heating, Ventilation and Air Conditioning. These systems work together to manage indoor temperature, airflow, humidity and air quality.',
          'A properly designed HVAC system can provide comfortable indoor temperatures throughout the year, improved indoor air circulation, humidity management, air filtration, efficient heating and cooling, and better comfort throughout individual rooms and occupied spaces.',
          'Not every property requires the same type of equipment. Building size, insulation, existing infrastructure, occupancy and local weather conditions all influence system selection.',
        ],
      },
      {
        id: 'understanding-main-components',
        heading: 'Understanding the Main Components of Your HVAC System',
        level: 2,
        items: [
          {
            label: 'Air Conditioning Systems',
            text: 'Air conditioners remove heat from indoor spaces and release it outdoors through a refrigeration cycle. They also remove moisture from indoor air during normal cooling operation. Common problems include insufficient cooling, frozen evaporator coils, refrigerant leaks, electrical failures and restricted airflow.',
          },
          {
            label: 'Furnaces',
            text: 'Furnaces generate heat and distribute warm air through ductwork. Depending on the equipment, furnaces may operate using natural gas, heating oil or electricity. Modern high-efficiency furnaces can provide improved temperature control and reduced fuel consumption compared with older, less efficient equipment.',
          },
          {
            label: 'Boilers',
            text: 'Unlike furnaces, boilers distribute thermal energy using heated water or steam. Boiler systems are especially common throughout older Long Island homes and New York City buildings. Common configurations include gas-fired and oil-fired boilers, steam heating, hydronic baseboard heating, radiant floor heating, high-efficiency condensing boilers and combination boilers providing space heating and domestic hot water.',
          },
          {
            label: 'Heat Pumps',
            text: 'Heat pumps transfer thermal energy rather than relying exclusively on combustion or electric resistance to generate heat. During winter, a heat pump extracts available heat from outdoor air and transfers it indoors. During summer, the process reverses to provide cooling. Properly selected cold-climate heat pumps can provide effective heating during freezing New York winter conditions.',
          },
          {
            label: 'Air Handlers',
            text: 'Air handlers circulate conditioned air throughout a building. They typically contain a blower motor, filtration components and, depending on the configuration, a heating or cooling coil. Proper airflow is essential for system efficiency, equipment reliability and consistent indoor temperatures.',
          },
          {
            label: 'Thermostats and Smart Controls',
            text: 'Modern thermostats allow property owners to manage temperatures, schedules and equipment operation. Compatible smart thermostats may offer remote monitoring, programmable temperature settings, energy usage information and equipment alerts.',
          },
          {
            label: 'Refrigerant',
            text: 'Refrigerant circulates through air conditioning and heat pump equipment, absorbing and releasing thermal energy. Common refrigerants include R-22 in older systems, R-410A, R-32 and R-454B. These refrigerants are not interchangeable. Refrigerant-related repairs must follow equipment manufacturer specifications and applicable safety requirements.',
          },
          {
            label: 'Ductwork',
            text: 'Ductwork delivers conditioned air throughout a property and returns indoor air to the HVAC equipment. Undersized, damaged, poorly insulated or leaking ducts can contribute to uncomfortable rooms, excessive energy consumption and equipment performance problems.',
          },
        ],
      },
      {
        id: 'which-hvac-system-is-right',
        heading: 'Which HVAC System Is Right for Your Property?',
        level: 2,
        items: [
          {
            label: 'Central Heating and Air Conditioning',
            text: 'Central systems distribute conditioned air through ductwork. They are suitable for many residential and commercial properties with existing air distribution infrastructure.',
          },
          {
            label: 'Ductless Mini-Split Systems',
            text: 'Ductless systems provide independent temperature control without requiring conventional central ductwork. They are particularly useful for older homes without ducts, home additions, finished basements, attics and converted garages, apartments, individual offices and multi-zone residential properties. Single-zone systems serve one designated area, while multi-zone configurations can serve several rooms.',
          },
          {
            label: 'Cold-Climate Heat Pump Systems',
            text: 'Cold-climate heat pumps are engineered to maintain heating performance at lower outdoor temperatures. They can be an excellent option for Long Island homeowners considering electrification, replacing aging equipment or upgrading an existing heating and cooling system. Equipment capacity at local winter design temperatures must be evaluated before installation.',
          },
          {
            label: 'Dual-Fuel Heating Systems',
            text: 'A dual-fuel system combines an electric heat pump with a compatible fuel-fired furnace. The system can switch between heating sources according to outdoor conditions, equipment controls and operating requirements. This configuration can offer additional flexibility during colder weather.',
          },
          {
            label: 'Commercial Rooftop HVAC Units',
            text: 'Packaged rooftop units are commonly installed at retail stores, restaurants, office buildings, warehouses and commercial facilities. These systems consolidate major HVAC components into an outdoor equipment cabinet. Professional installation requires consideration of roof conditions, structural support, electrical requirements, ventilation and equipment access.',
          },
          {
            label: 'VRF and VRV Systems',
            text: 'Variable refrigerant flow systems allow multiple indoor units to operate through a coordinated refrigerant network. These systems are frequently used in luxury residential properties, hotels, offices and larger buildings requiring individualized temperature control.',
          },
          {
            label: 'Water-Source Heat Pumps',
            text: "Water-source heat pumps are common in apartment buildings and commercial properties throughout New York City. These systems exchange thermal energy with a building's circulating water loop and require specialized diagnostic and maintenance procedures.",
          },
        ],
      },
      {
        id: 'why-long-islands-climate-matters',
        heading: "Why Long Island's Climate Matters",
        level: 2,
        paragraphs: [
          'Long Island properties experience freezing winter temperatures, humid summers, coastal weather conditions and substantial seasonal temperature changes. HVAC equipment must be selected with these conditions in mind.',
          'Important considerations include winter heating capacity, summer cooling and humidity control, building insulation, coastal exposure and corrosion, existing electrical capacity, available fuel sources, equipment placement and ventilation, and property-specific heating and cooling load calculations.',
          'Installing oversized equipment is not necessarily better. Incorrect sizing can contribute to short cycling, inconsistent temperatures, poor humidity control and premature component wear.',
        ],
      },
      {
        id: 'understanding-hvac-energy-efficiency-ratings',
        heading: 'Understanding HVAC Energy Efficiency Ratings',
        level: 2,
        items: [
          {
            label: 'SEER2',
            text: 'Seasonal Energy Efficiency Ratio 2 measures seasonal cooling efficiency under standardized testing conditions. A higher rating generally indicates greater rated cooling efficiency.',
          },
          {
            label: 'HSPF2',
            text: 'Heating Seasonal Performance Factor 2 measures the seasonal heating efficiency of applicable heat pump equipment.',
          },
          {
            label: 'AFUE',
            text: 'Annual Fuel Utilization Efficiency measures how effectively applicable fuel-burning heating equipment converts fuel into usable heat over a heating season.',
          },
          {
            label: 'EER2',
            text: 'Energy Efficiency Ratio 2 measures cooling efficiency under specified operating conditions.',
          },
        ],
        paragraphs: [
          'Actual energy consumption depends on equipment selection, installation quality, weather, utility rates, building conditions and maintenance.',
        ],
      },
      {
        id: 'common-signs-your-system-needs-service',
        heading: 'Common Signs Your HVAC System Needs Professional Service',
        level: 2,
        paragraphs: [
          'Contact a qualified HVAC professional if you experience no heating or cooling, unusual mechanical noises, repeated equipment shutdowns, water leaking from equipment, frozen refrigerant lines, uneven room temperatures, unexpected increases in energy consumption, persistent burning odors, repeated thermostat or equipment error codes, frequent circuit breaker trips, excessive indoor humidity or weak airflow from supply registers.',
          'Continuing to operate malfunctioning equipment can sometimes worsen existing problems.',
          'If you suspect a natural gas leak or carbon monoxide exposure, leave the building immediately and contact emergency services or the gas utility from a safe location.',
        ],
      },
      {
        id: 'preventive-hvac-maintenance',
        heading: 'Preventive HVAC Maintenance',
        level: 2,
        paragraphs: [
          'Routine maintenance helps identify developing equipment problems, improve reliability and maintain operating performance.',
          'Depending on the equipment, professional maintenance may include filter inspection and replacement, electrical connection inspection, blower motor and fan inspection, condensate drain cleaning, heat exchanger inspection, refrigerant system performance evaluation, coil inspection and cleaning, thermostat operation testing, combustion and safety testing where applicable, and system performance documentation.',
          'Residential systems should generally receive seasonal inspections before peak heating and cooling periods. Commercial equipment may benefit from quarterly maintenance agreements, depending on operating hours, equipment type and manufacturer recommendations.',
        ],
      },
      {
        id: 'should-you-repair-or-replace',
        heading: 'Should You Repair or Replace Your HVAC System?',
        level: 2,
        paragraphs: [
          'Replacing equipment is not always necessary. A professional diagnostic evaluation can help determine whether repair or replacement offers better long-term value.',
          'Consider equipment age and condition, frequency of previous breakdowns, availability of replacement parts, remaining manufacturer warranty, repair cost compared with replacement cost, current energy consumption, refrigerant type, equipment safety and reliability, and changes in property usage or comfort requirements.',
          'At 247 HVAC, our goal is to help customers understand their available options before making major equipment decisions.',
        ],
      },
      {
        id: 'hvac-brands-we-service',
        heading: 'HVAC Brands We Service',
        level: 2,
        paragraphs: [
          '247 HVAC provides service for a wide range of residential and commercial equipment manufacturers, including Fujitsu AIRSTAGE, Bosch, Daikin, Mitsubishi Electric, Carrier, Trane, Lennox, Goodman, Amana, York, Navien, Weil-McLain, Williamson, TCL and other major HVAC brands.',
          'Service availability may vary depending on equipment model, location and parts availability.',
        ],
      },
      {
        id: 'frequently-asked-questions',
        heading: 'Frequently Asked Questions',
        level: 2,
        faq: [
          {
            question: 'How often should I service my HVAC system?',
            answer:
              'Seasonal professional maintenance is generally recommended before summer cooling and winter heating periods. Commercial equipment may require more frequent inspections.',
          },
          {
            question: 'Can a heat pump work during a New York winter?',
            answer:
              'Yes. Properly selected cold-climate heat pumps can operate at freezing and below-freezing temperatures. Heating capacity varies by model and outdoor temperature.',
          },
          {
            question: 'Why is my air conditioner running but not cooling?',
            answer:
              'Possible causes include airflow restrictions, dirty coils, refrigerant leaks, thermostat problems or mechanical and electrical component failures.',
          },
          {
            question: 'Why is my boiler running but my house is cold?',
            answer:
              'Potential causes include circulation problems, malfunctioning zone valves, air trapped in the heating system, thermostat issues or insufficient system pressure.',
          },
          {
            question: 'How often should HVAC filters be replaced?',
            answer:
              "Many residential filters require inspection or replacement every 30 to 90 days. Follow the equipment and filter manufacturer's recommendations, taking into account occupancy, pets and operating conditions.",
          },
          {
            question: 'Can I replace my existing HVAC equipment with a heat pump?',
            answer:
              'Many properties can be upgraded to heat pump technology. Electrical capacity, ductwork, heating requirements and equipment compatibility should be professionally evaluated first.',
          },
          {
            question: 'Does 247 HVAC provide emergency service?',
            answer:
              'Yes. Emergency HVAC service is available 24 hours a day, seven days a week, subject to technician availability and service location.',
          },
        ],
      },
      {
        id: 'professional-hvac-services-across-long-island-and-nyc',
        heading: 'Professional HVAC Services Across Long Island and NYC',
        level: 2,
        paragraphs: [
          '247 HVAC provides residential and commercial heating, cooling, installation, repair and maintenance services throughout our designated service areas, including Nassau County, Suffolk County and New York City.',
          'Whether you need emergency heating repair, air conditioning service, boiler replacement, ductless installation or commercial HVAC maintenance, we are here to help.',
          'Equipment recommendations, warranties, pricing and service availability are subject to individual property conditions, manufacturer requirements and applicable terms.',
        ],
      },
    ],
    ctaNote: '247 HVAC - Your Comfort. Our Priority. Call 516-717-7515 | 24/7 Emergency Service Available.',
  },

  // =========================================================================
  // ARTICLE 02
  // =========================================================================
  {
    number: 2,
    slug: 'why-is-my-boiler-running-but-not-heating-my-house',
    title: 'Why Is My Boiler Running but Not Heating My House?',
    category: 'Boilers & Hydronics',
    secondaryCategories: ['Troubleshooting Guides', 'Heating Systems'],
    author: AUTHOR,
    technicalReviewer: TECHNICAL_REVIEWER,
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-01',
    seoTitle: 'Why Is My Boiler Running but Not Heating My House? | 247 HVAC',
    metaDescription:
      'A boiler can produce hot water or steam without delivering useful heat to every room. In older Nassau County homes, the problem often lies in distribution rather than the burner itself.',
    keywords: ['boiler running not heating', 'cold radiators', 'hydronic circulation', 'zone valve', 'Nassau County boiler'],
    image: '/images/work-gallery/boiler-installation/boiler-heating-system-112.jpeg',
    imageAlt: 'Hydronic boiler heating system and distribution piping assembly.',
    intro: [
      'A boiler can produce hot water or steam without delivering useful heat to every room. In older Nassau County homes, the problem often lies in distribution rather than the burner itself.',
    ],
    sections: buildStandardArticleSections({
      whatYouShouldKnow:
        'For hot-water systems, a failed circulator, stuck zone valve, trapped air or inadequate system pressure can interrupt circulation. Steam systems have different requirements: failed air vents, poor condensate return or incorrect operating pressure can prevent radiators from heating.',
      whatOwnersCanDo:
        'Check whether the thermostat is calling for heat and whether all zones or only one zone are affected. Note any displayed error code and visible leaks without opening the equipment. Do not add water repeatedly or adjust pressure controls to compensate for a fault.',
      professionalEvaluation:
        'A technician should identify the system type, verify the call for heat, check circulation or steam distribution and inspect safety controls. Ask for a diagnosis before authorizing replacement.',
      faqQuestion: 'Is a cold radiator proof that the boiler is broken?',
      faqAnswer:
        'No. Distribution faults can leave individual radiators cold even when the boiler operates normally.',
    }),
    ctaNote: STANDARD_CTA_NOTE,
  },

  // =========================================================================
  // ARTICLE 03
  // =========================================================================
  {
    number: 3,
    slug: 'furnace-not-working-common-causes-and-solutions',
    title: 'Furnace Not Working? Common Causes and Solutions',
    category: 'Heating Systems',
    secondaryCategories: ['Troubleshooting Guides'],
    author: AUTHOR,
    technicalReviewer: TECHNICAL_REVIEWER,
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-01',
    seoTitle: 'Furnace Not Working? Common Causes and Solutions | 247 HVAC',
    metaDescription:
      'A furnace that stops heating during a Long Island winter can have a simple control problem or a serious combustion fault. The symptoms help narrow the diagnosis.',
    keywords: ['furnace not working', 'furnace troubleshooting', 'igniter fault', 'limit switch', 'Long Island furnace repair'],
    image: '/images/services/heating-controls/heating-controls-image-3.jpg',
    imageAlt: 'Residential gas furnace heating unit and safety control components.',
    intro: [
      'A furnace that stops heating during a Long Island winter can have a simple control problem or a serious combustion fault. The symptoms help narrow the diagnosis.',
    ],
    sections: buildStandardArticleSections({
      whatYouShouldKnow:
        'A thermostat fault, restricted filter, failed igniter, flame-sensing problem, pressure switch fault or blower malfunction can interrupt operation. High-limit shutdowns may indicate airflow problems rather than a defective limit switch.',
      whatOwnersCanDo:
        'Check thermostat settings, the accessible filter and whether the equipment has power. Record the fault code. Never bypass a safety switch, repeatedly reset a tripping breaker or attempt to light an unfamiliar burner.',
      professionalEvaluation:
        "Professional testing should follow the manufacturer's ignition sequence and include airflow, venting and combustion checks where applicable. A repair should address the underlying cause, not merely clear the code.",
      faqQuestion: 'Why does my furnace start and then stop?',
      faqAnswer:
        'A safety control may be interrupting operation; the specific cause requires testing.',
    }),
    ctaNote: STANDARD_CTA_NOTE,
  },

  // =========================================================================
  // ARTICLE 04
  // =========================================================================
  {
    number: 4,
    slug: 'how-much-does-hvac-replacement-cost-on-long-island',
    title: 'How Much Does HVAC Replacement Cost on Long Island?',
    category: 'HVAC Basics',
    secondaryCategories: ['Energy Efficiency'],
    author: AUTHOR,
    technicalReviewer: TECHNICAL_REVIEWER,
    publishedAt: '2026-12-02',
    updatedAt: '2026-12-02',
    seoTitle: 'How Much Does HVAC Replacement Cost on Long Island? | 247 HVAC',
    metaDescription:
      'There is no single reliable replacement price for every Long Island property. A straightforward equipment swap and a new multi-zone installation have very different scopes.',
    keywords: ['HVAC replacement cost Long Island', 'HVAC estimate', 'system installation cost', 'load calculation'],
    image: '/images/work-gallery/hvac-installation/residential-hvac-installation-086.jpeg',
    imageAlt: 'Residential HVAC system replacement equipment installed on Long Island.',
    intro: [
      'There is no single reliable replacement price for every Long Island property. A straightforward equipment swap and a new multi-zone installation have very different scopes.',
    ],
    sections: buildStandardArticleSections({
      whatYouShouldKnow:
        'Cost depends on capacity, efficiency, equipment type, electrical upgrades, duct modifications, refrigerant piping, access, permits and disposal. Commercial rooftop work may also require lifting equipment and coordination with building management.',
      whatOwnersCanDo:
        'Compare written estimates using matching equipment capacities and model numbers. Ask whether controls, commissioning, removal, permits, labor warranty and applicable taxes are included. Avoid comparing equipment-only prices with complete installation proposals.',
      professionalEvaluation:
        'A site evaluation and appropriate load calculation help establish a realistic scope. Ask about financing and verified incentives separately from the base price; eligibility is not guaranteed.',
      faqQuestion: 'Can I get an exact price over the phone?',
      faqAnswer:
        'A preliminary range may be possible, but a binding proposal generally requires equipment and site details.',
    }),
    ctaNote: STANDARD_CTA_NOTE,
  },

  // =========================================================================
  // ARTICLE 05
  // =========================================================================
  {
    number: 5,
    slug: 'heat-pump-vs-gas-furnace',
    title: 'Heat Pump vs. Gas Furnace',
    category: 'Heat Pumps',
    secondaryCategories: ['Heating Systems'],
    author: AUTHOR,
    technicalReviewer: TECHNICAL_REVIEWER,
    publishedAt: '2026-12-02',
    updatedAt: '2026-12-02',
    seoTitle: 'Heat Pump vs. Gas Furnace | 247 HVAC',
    metaDescription:
      'Choosing between a heat pump and a gas furnace involves more than comparing efficiency labels. Long Island homeowners should consider winter capacity, utility rates and existing infrastructure.',
    keywords: ['heat pump vs gas furnace', 'dual fuel heating', 'Long Island heating comparison'],
    image: '/images/services/reference-images/heat-pump-installation.jpg',
    imageAlt: 'Outdoor heat pump condenser installed alongside a Long Island home.',
    intro: [
      'Choosing between a heat pump and a gas furnace involves more than comparing efficiency labels. Long Island homeowners should consider winter capacity, utility rates and existing infrastructure.',
    ],
    sections: buildStandardArticleSections({
      whatYouShouldKnow:
        'A heat pump transfers heat and can also cool the home. A gas furnace produces heat through combustion and typically uses ductwork. Heat pump capacity and efficiency vary with outdoor temperature; furnace operating costs depend on fuel prices and efficiency.',
      whatOwnersCanDo:
        'Compare equipment performance at local design temperatures, electrical service capacity, ductwork and available fuel. Consider whether a dual-fuel configuration would offer useful flexibility.',
      professionalEvaluation:
        'A contractor should calculate the heating load and evaluate operating costs using actual utility rates and manufacturer performance data. Do not assume one technology is always cheaper.',
      faqQuestion: 'Can a heat pump replace a gas furnace?',
      faqAnswer:
        "Often yes, provided the system is sized and designed for the building's heating requirements.",
    }),
    ctaNote: STANDARD_CTA_NOTE,
  },

  // =========================================================================
  // ARTICLE 06
  // =========================================================================
  {
    number: 6,
    slug: 'best-heating-systems-for-long-island-homes',
    title: 'Best Heating Systems for Long Island Homes',
    category: 'Heating Systems',
    secondaryCategories: ['Boilers & Hydronics', 'Heat Pumps'],
    author: AUTHOR,
    technicalReviewer: TECHNICAL_REVIEWER,
    publishedAt: '2026-12-02',
    updatedAt: '2026-12-02',
    seoTitle: 'Best Heating Systems for Long Island Homes | 247 HVAC',
    metaDescription:
      'The best heating system is the one that matches the property, not necessarily the newest or most expensive equipment.',
    keywords: ['best heating system Long Island', 'furnace vs boiler', 'hydronic zoning', 'cold climate heating'],
    image: '/images/services/reference-images/furnace-installation.jpg',
    imageAlt: 'High-efficiency residential heating equipment installation.',
    intro: [
      'The best heating system is the one that matches the property, not necessarily the newest or most expensive equipment.',
    ],
    sections: buildStandardArticleSections({
      whatYouShouldKnow:
        'Existing steam radiators may favor a boiler replacement; homes with suitable ducts may accommodate a furnace or central heat pump. Ductless systems can serve additions and homes without ducts. Hydronic systems may provide comfortable room-by-room zoning.',
      whatOwnersCanDo:
        'Assess insulation, air leakage, room comfort, fuel availability, electrical capacity and the condition of existing distribution equipment. Improvements to the building envelope can change the required equipment size.',
      professionalEvaluation:
        'Request a comparison of viable options, including installation scope, maintenance, winter performance and operating costs. A room-by-room load calculation is particularly useful when changing system types.',
      faqQuestion: 'Should I keep my existing radiators?',
      faqAnswer:
        'They may remain useful if compatible with the proposed system and in good condition.',
    }),
    ctaNote: STANDARD_CTA_NOTE,
  },

  // =========================================================================
  // ARTICLE 07
  // =========================================================================
  {
    number: 7,
    slug: 'understanding-cold-climate-heat-pumps',
    title: 'Understanding Cold-Climate Heat Pumps',
    category: 'Heat Pumps',
    secondaryCategories: ['Energy Efficiency'],
    author: AUTHOR,
    technicalReviewer: TECHNICAL_REVIEWER,
    publishedAt: '2026-12-03',
    updatedAt: '2026-12-03',
    seoTitle: 'Understanding Cold-Climate Heat Pumps | 247 HVAC',
    metaDescription:
      'Cold-climate heat pumps are designed to deliver useful heating at low outdoor temperatures, making them relevant to Nassau and Suffolk County homes.',
    keywords: ['cold-climate heat pump', 'inverter heat pump', 'defrost cycle', 'Nassau Suffolk heating'],
    image: '/images/services/heat-pump-repair/heat-pump-repair-image-2.jpg',
    imageAlt: 'Inverter cold-climate heat pump outdoor condenser unit.',
    intro: [
      'Cold-climate heat pumps are designed to deliver useful heating at low outdoor temperatures, making them relevant to Nassau and Suffolk County homes.',
    ],
    sections: buildStandardArticleSections({
      whatYouShouldKnow:
        'Inverter compressors can adjust output to changing loads. During heating, frost may accumulate on the outdoor coil; automatic defrost temporarily reverses operation to remove it. Capacity and efficiency at low temperatures differ substantially by model.',
      whatOwnersCanDo:
        'Keep the outdoor unit clear of snow and debris without damaging the coil. Do not chip ice from the equipment. Ask for published heating capacity at the local design temperature, not just nominal cooling tonnage.',
      professionalEvaluation:
        'Proper design includes load calculations, suitable equipment placement, drainage, electrical protection and a backup heat strategy where necessary.',
      faqQuestion: 'Is steam coming from the outdoor unit normal?',
      faqAnswer:
        'A brief vapor cloud during defrost can be normal; persistent ice or loss of heat warrants service.',
    }),
    ctaNote: STANDARD_CTA_NOTE,
  },

  // =========================================================================
  // ARTICLE 08
  // =========================================================================
  {
    number: 8,
    slug: 'fujitsu-mini-split-troubleshooting-guide',
    title: 'Fujitsu Mini-Split Troubleshooting Guide',
    category: 'Ductless Mini-Splits',
    secondaryCategories: ['Troubleshooting Guides'],
    author: AUTHOR,
    technicalReviewer: TECHNICAL_REVIEWER,
    publishedAt: '2026-12-03',
    updatedAt: '2026-12-03',
    seoTitle: 'Fujitsu Mini-Split Troubleshooting Guide | 247 HVAC',
    metaDescription:
      'Fujitsu ductless and ducted systems use model-specific controls and diagnostic codes. Accurate model information is essential when a system fails.',
    keywords: ['Fujitsu mini-split troubleshooting', 'Fujitsu error codes', 'ductless repair Long Island'],
    image: '/images/work-gallery/ductless-mini-splits/ductless-mini-split-system-173.jpeg',
    imageAlt: 'Ductless mini-split system installed for multi-zone home comfort.',
    intro: [
      'Fujitsu ductless and ducted systems use model-specific controls and diagnostic codes. Accurate model information is essential when a system fails.',
    ],
    sections: buildStandardArticleSections({
      whatYouShouldKnow:
        'Poor output may result from dirty filters, restricted airflow, sensor faults, communication problems, refrigerant leaks or outdoor unit faults. Multi-zone systems may also have operating-mode conflicts depending on configuration.',
      whatOwnersCanDo:
        'Record the indoor and outdoor model and serial numbers, remote settings and exact indicator pattern or error code. Clean only user-accessible filters according to the manual. Avoid repeated power cycling.',
      professionalEvaluation:
        'A qualified technician should consult the service manual for the exact equipment generation, verify electrical and communication conditions and test refrigeration performance where appropriate.',
      faqQuestion: 'Are all Fujitsu error codes identical?',
      faqAnswer: 'No. Codes and diagnostic procedures vary by model and controller.',
    }),
    ctaNote: STANDARD_CTA_NOTE,
  },

  // =========================================================================
  // ARTICLE 09
  // =========================================================================
  {
    number: 9,
    slug: 'bosch-heat-pump-troubleshooting-guide',
    title: 'Bosch Heat Pump Troubleshooting Guide',
    category: 'Heat Pumps',
    secondaryCategories: ['Troubleshooting Guides'],
    author: AUTHOR,
    technicalReviewer: TECHNICAL_REVIEWER,
    publishedAt: '2026-12-03',
    updatedAt: '2026-12-03',
    seoTitle: 'Bosch Heat Pump Troubleshooting Guide | 247 HVAC',
    metaDescription:
      'Bosch inverter heat pumps require coordinated airflow, thermostat settings and outdoor unit operation. A comfort complaint does not automatically indicate compressor failure.',
    keywords: ['Bosch heat pump troubleshooting', 'Bosch IDS', 'inverter heat pump service'],
    image: '/images/services/heat-pump-repair/heat-pump-repair-image-11.jpg',
    imageAlt: 'HVAC technicians inspecting electrical controls and wiring on an inverter heat pump.',
    intro: [
      'Bosch inverter heat pumps require coordinated airflow, thermostat settings and outdoor unit operation. A comfort complaint does not automatically indicate compressor failure.',
    ],
    sections: buildStandardArticleSections({
      whatYouShouldKnow:
        'Potential causes include restricted filters, incorrect airflow settings, control wiring faults, sensor issues, refrigerant problems and defrost conditions. Equipment behavior varies by IDS model and matched indoor unit.',
      whatOwnersCanDo:
        'Record the model numbers, thermostat settings, outdoor temperature and any displayed faults. Check accessible filters and clear debris around the outdoor unit without opening electrical panels.',
      professionalEvaluation:
        'A technician should use the specific Bosch documentation, verify indoor airflow and controls, then evaluate operating data under appropriate test conditions.',
      faqQuestion: 'Is continuous operation a problem?',
      faqAnswer:
        'Variable-capacity equipment may run for long periods normally; inadequate comfort or abnormal faults require evaluation.',
    }),
    ctaNote: STANDARD_CTA_NOTE,
  },

  // =========================================================================
  // ARTICLE 10
  // =========================================================================
  {
    number: 10,
    slug: 'daikin-vrv-and-vrf-systems-explained',
    title: 'Daikin VRV and VRF Systems Explained',
    category: 'Commercial HVAC',
    author: AUTHOR,
    technicalReviewer: TECHNICAL_REVIEWER,
    publishedAt: '2026-12-04',
    updatedAt: '2026-12-04',
    seoTitle: 'Daikin VRV and VRF Systems Explained | 247 HVAC',
    metaDescription:
      "Variable refrigerant flow systems serve multiple indoor zones through a coordinated refrigerant network. VRV is Daikin's brand name for its VRF technology.",
    keywords: ['Daikin VRV', 'VRF HVAC systems', 'commercial heat recovery', 'multi-zone commercial HVAC'],
    image: '/images/work-gallery/commercial-hvac/commercial-hvac-equipment-058.jpeg',
    imageAlt: 'Commercial VRF and mechanical HVAC equipment installation.',
    intro: [
      "Variable refrigerant flow systems serve multiple indoor zones through a coordinated refrigerant network. VRV is Daikin's brand name for its VRF technology.",
    ],
    sections: buildStandardArticleSections({
      whatYouShouldKnow:
        'Depending on system design, indoor units can modulate capacity and some heat-recovery configurations can provide simultaneous heating and cooling. These capabilities depend on the selected equipment and piping architecture.',
      whatOwnersCanDo:
        'Property owners should plan for service access, condensate drainage, controls, ventilation and refrigerant safety requirements. VRF equipment does not automatically provide required outdoor ventilation.',
      professionalEvaluation:
        'Design and commissioning require manufacturer-specific piping limits, capacity selection, controls configuration and applicable code compliance. Document each indoor unit and its associated outdoor system.',
      faqQuestion: 'Can VRF heat and cool different rooms simultaneously?',
      faqAnswer:
        'Certain heat-recovery systems can; ordinary heat-pump configurations may not.',
    }),
    ctaNote: STANDARD_CTA_NOTE,
  },

  // =========================================================================
  // ARTICLE 11
  // =========================================================================
  {
    number: 11,
    slug: 'r-32-vs-r-454b-vs-r-410a-refrigerant',
    title: 'R-32 vs. R-454B vs. R-410A Refrigerant',
    category: 'Air Conditioning',
    secondaryCategories: ['HVAC Basics'],
    author: AUTHOR,
    technicalReviewer: TECHNICAL_REVIEWER,
    publishedAt: '2026-12-04',
    updatedAt: '2026-12-04',
    seoTitle: 'R-32 vs. R-454B vs. R-410A Refrigerant | 247 HVAC',
    metaDescription:
      'Refrigerant selection is determined by equipment design, not customer preference. Newer HVAC equipment increasingly uses lower-global-warming-potential refrigerants.',
    keywords: ['R-32 vs R-454B', 'R-410A refrigerant', 'A2L refrigerants', 'HVAC refrigerant transition'],
    image: '/images/services/air-conditioning/air-conditioning-condenser-125.jpeg',
    imageAlt: 'Outdoor air conditioning condenser using modern refrigerant architecture.',
    intro: [
      'Refrigerant selection is determined by equipment design, not customer preference. Newer HVAC equipment increasingly uses lower-global-warming-potential refrigerants.',
    ],
    sections: buildStandardArticleSections({
      whatYouShouldKnow:
        'R-410A is classified A1, while R-32 and R-454B are classified A2L, meaning lower flammability under the applicable classification standard. Equipment using A2L refrigerants incorporates model-specific safety and installation requirements.',
      whatOwnersCanDo:
        'Never mix refrigerants or retrofit equipment with a different refrigerant unless explicitly approved under applicable requirements. A low charge may indicate a leak that needs investigation rather than repeated topping off.',
      professionalEvaluation:
        'Technicians must follow manufacturer instructions, applicable codes and refrigerant handling requirements. Leak repair, evacuation and charging procedures depend on the equipment.',
      faqQuestion: 'Must I replace my working R-410A system?',
      faqAnswer:
        'Not simply because newer refrigerants exist. Serviceability and replacement decisions depend on condition and applicable rules.',
    }),
    ctaNote: STANDARD_CTA_NOTE,
  },

  // =========================================================================
  // ARTICLE 12
  // =========================================================================
  {
    number: 12,
    slug: 'why-is-my-air-conditioner-freezing-up',
    title: 'Why Is My Air Conditioner Freezing Up?',
    category: 'Air Conditioning',
    secondaryCategories: ['Troubleshooting Guides', 'Maintenance & Repairs'],
    author: AUTHOR,
    technicalReviewer: TECHNICAL_REVIEWER,
    publishedAt: '2026-12-04',
    updatedAt: '2026-12-04',
    seoTitle: 'Why Is My Air Conditioner Freezing Up? | 247 HVAC',
    metaDescription:
      'Ice on an indoor coil or refrigerant line indicates that operating conditions need attention. Running a frozen system can worsen the problem.',
    keywords: ['AC freezing up', 'frozen evaporator coil', 'airflow restriction', 'AC repair Long Island'],
    image: '/images/services/air-conditioning/outdoor-air-conditioning-unit-054.jpeg',
    imageAlt: 'Air conditioning unit refrigerant lines and outdoor condenser assembly.',
    intro: [
      'Ice on an indoor coil or refrigerant line indicates that operating conditions need attention. Running a frozen system can worsen the problem.',
    ],
    sections: buildStandardArticleSections({
      whatYouShouldKnow:
        'Restricted airflow from a dirty filter, blower fault or blocked coil can reduce coil temperature. Refrigerant loss or a metering problem can also contribute. Ice alone does not establish which cause is present.',
      whatOwnersCanDo:
        'Turn cooling off and allow the equipment to thaw naturally. Protect surrounding property from meltwater. Check the accessible filter and avoid scraping ice or opening the refrigerant circuit.',
      professionalEvaluation:
        'A technician should verify airflow before interpreting refrigerant measurements, then inspect the coil, blower and refrigeration circuit as needed.',
      faqQuestion: 'Will adding refrigerant fix freezing?',
      faqAnswer:
        'Only if a refrigerant-related fault is correctly diagnosed and addressed; airflow faults require different repairs.',
    }),
    ctaNote: STANDARD_CTA_NOTE,
  },

  // =========================================================================
  // ARTICLE 13
  // =========================================================================
  {
    number: 13,
    slug: 'central-ac-vs-ductless-mini-splits',
    title: 'Central AC vs. Ductless Mini-Splits',
    category: 'Air Conditioning',
    secondaryCategories: ['Ductless Mini-Splits'],
    author: AUTHOR,
    technicalReviewer: TECHNICAL_REVIEWER,
    publishedAt: '2026-12-05',
    updatedAt: '2026-12-05',
    seoTitle: 'Central AC vs. Ductless Mini-Splits | 247 HVAC',
    metaDescription:
      'Central air and ductless systems both cool indoor spaces, but they distribute conditioned air differently.',
    keywords: ['central AC vs ductless mini-split', 'ductless cooling', 'Long Island air conditioning'],
    image: '/images/work-gallery/ductless-mini-splits/ductless-mini-split-system-175.jpeg',
    imageAlt: 'Ductless mini-split cooling system installed for zoned residential cooling.',
    intro: [
      'Central air and ductless systems both cool indoor spaces, but they distribute conditioned air differently.',
    ],
    sections: buildStandardArticleSections({
      whatYouShouldKnow:
        'Central AC uses ducts and typically a shared air handler. Ductless units serve individual rooms or zones directly. Ductless installations still require refrigerant lines, electrical connections and condensate drainage.',
      whatOwnersCanDo:
        'Compare room layout, duct condition, noise preferences, equipment placement and desired zoning. A closed bedroom may need its own delivery path even when a nearby room is cooled.',
      professionalEvaluation:
        'A professional should calculate room loads and evaluate duct leakage or the proposed indoor unit locations. Compare complete installation and maintenance costs.',
      faqQuestion: 'Is ductless always more efficient?',
      faqAnswer:
        'No. Actual performance depends on equipment selection, building conditions and installation quality.',
    }),
    ctaNote: STANDARD_CTA_NOTE,
  },

  // =========================================================================
  // ARTICLE 14
  // =========================================================================
  {
    number: 14,
    slug: 'when-should-you-replace-your-boiler',
    title: 'When Should You Replace Your Boiler?',
    category: 'Boilers & Hydronics',
    secondaryCategories: ['Heating Systems'],
    author: AUTHOR,
    technicalReviewer: TECHNICAL_REVIEWER,
    publishedAt: '2026-12-05',
    updatedAt: '2026-12-05',
    seoTitle: 'When Should You Replace Your Boiler? | 247 HVAC',
    metaDescription:
      "A boiler's age is only one factor in deciding whether replacement makes sense. Safety, reliability and the condition of the heating distribution system matter equally.",
    keywords: ['when to replace boiler', 'boiler replacement Long Island', 'heat exchanger condition'],
    image: '/images/services/boilers-water-heaters/boilers-water-heaters-image.jpg',
    imageAlt: 'High-efficiency condensing boiler system with copper hydronic piping.',
    intro: [
      "A boiler's age is only one factor in deciding whether replacement makes sense. Safety, reliability and the condition of the heating distribution system matter equally.",
    ],
    sections: buildStandardArticleSections({
      whatYouShouldKnow:
        'Repeated failures, significant corrosion, unavailable parts or a compromised heat exchanger can make replacement appropriate. A newer boiler with a repairable control fault may not need replacement.',
      whatOwnersCanDo:
        'Collect service records, fuel bills and equipment model information. Note leaks, unusual noises and inconsistent heating. Never ignore a suspected combustion or venting problem.',
      professionalEvaluation:
        'A contractor should assess combustion safety, heat exchanger condition, venting and system sizing. Steam and hot-water replacements require different design considerations.',
      faqQuestion: 'Should a replacement boiler match the old BTU rating?',
      faqAnswer:
        'Not automatically. Sizing should reflect the actual load or connected radiation, as appropriate.',
    }),
    ctaNote: STANDARD_CTA_NOTE,
  },

  // =========================================================================
  // ARTICLE 15
  // =========================================================================
  {
    number: 15,
    slug: 'steam-heating-vs-hot-water-heating',
    title: 'Steam Heating vs. Hot Water Heating',
    category: 'Boilers & Hydronics',
    author: AUTHOR,
    technicalReviewer: TECHNICAL_REVIEWER,
    publishedAt: '2026-12-05',
    updatedAt: '2026-12-05',
    seoTitle: 'Steam Heating vs. Hot Water Heating | 247 HVAC',
    metaDescription:
      'Steam and hot-water heating are common in older New York buildings, but they operate on different principles.',
    keywords: ['steam heating vs hot water heating', 'hydronic boiler', 'steam radiators NY'],
    image: '/images/work-gallery/heating/heating-piping-equipment-073.jpeg',
    imageAlt: 'Hydronic heating piping manifold and circulation zone controls.',
    intro: [
      'Steam and hot-water heating are common in older New York buildings, but they operate on different principles.',
    ],
    sections: buildStandardArticleSections({
      whatYouShouldKnow:
        'Steam travels to radiators and condenses, returning water to the boiler. Hydronic systems circulate heated water through radiators, baseboards or radiant tubing. Their controls, piping and maintenance requirements differ.',
      whatOwnersCanDo:
        'Identify the system before requesting repairs. Note radiator behavior, noises and visible leaks. Do not adjust steam pressure or hydronic fill settings without qualified guidance.',
      professionalEvaluation:
        'A technician should evaluate steam venting and condensate return or hydronic circulation and expansion control, depending on the system.',
      faqQuestion: 'Can steam radiators be converted to hot water?',
      faqAnswer:
        'Sometimes, but radiator compatibility, piping and pressure integrity require engineering evaluation.',
    }),
    ctaNote: STANDARD_CTA_NOTE,
  },

  // =========================================================================
  // ARTICLE 16
  // =========================================================================
  {
    number: 16,
    slug: 'commercial-rooftop-hvac-maintenance',
    title: 'Commercial Rooftop HVAC Maintenance',
    category: 'Commercial HVAC',
    secondaryCategories: ['Maintenance & Repairs'],
    author: AUTHOR,
    technicalReviewer: TECHNICAL_REVIEWER,
    publishedAt: '2026-12-06',
    updatedAt: '2026-12-06',
    seoTitle: 'Commercial Rooftop HVAC Maintenance | 247 HVAC',
    metaDescription:
      'Rooftop units support business operations and tenant comfort. Planned maintenance can reduce avoidable interruptions and reveal developing faults.',
    keywords: ['commercial rooftop HVAC maintenance', 'RTU inspection', 'economizer service Long Island'],
    image: '/images/work-gallery/commercial-hvac/commercial-rooftop-hvac-030.jpeg',
    imageAlt: 'Commercial rooftop packaged HVAC unit installed on a commercial building.',
    intro: [
      'Rooftop units support business operations and tenant comfort. Planned maintenance can reduce avoidable interruptions and reveal developing faults.',
    ],
    sections: buildStandardArticleSections({
      whatYouShouldKnow:
        'Commercial inspections may include filters, belts, bearings, coils, drains, electrical connections, economizers, heating components and ventilation controls. The scope depends on the unit design.',
      whatOwnersCanDo:
        'Maintain an equipment inventory with model, serial number, roof location and service history. Coordinate safe roof access and schedule work around business operations.',
      professionalEvaluation:
        'A maintenance report should document observed conditions, measurements, recommended repairs and priority levels. Separate routine maintenance from corrective repairs in the proposal.',
      faqQuestion: 'How often should rooftop units be serviced?',
      faqAnswer:
        'Quarterly service is often appropriate, but operating hours, environment and manufacturer guidance determine frequency.',
    }),
    ctaNote: STANDARD_CTA_NOTE,
  },

  // =========================================================================
  // ARTICLE 17
  // =========================================================================
  {
    number: 17,
    slug: 'commercial-hvac-maintenance-agreements',
    title: 'Commercial HVAC Maintenance Agreements',
    category: 'Commercial HVAC',
    secondaryCategories: ['Maintenance & Repairs'],
    author: AUTHOR,
    technicalReviewer: TECHNICAL_REVIEWER,
    publishedAt: '2026-12-06',
    updatedAt: '2026-12-06',
    seoTitle: 'Commercial HVAC Maintenance Agreements | 247 HVAC',
    metaDescription:
      'A written maintenance agreement helps property managers plan service, document equipment condition and reduce uncertainty about recurring costs.',
    keywords: ['commercial HVAC maintenance agreement', 'HVAC service contract', 'facility management'],
    image: '/images/work-gallery/commercial-hvac/commercial-hvac-installation-196.jpeg',
    imageAlt: 'Commercial HVAC mechanical installation serviced under planned maintenance.',
    intro: [
      'A written maintenance agreement helps property managers plan service, document equipment condition and reduce uncertainty about recurring costs.',
    ],
    sections: buildStandardArticleSections({
      whatYouShouldKnow:
        'A useful agreement identifies covered equipment, visit frequency, included tasks, exclusions, access arrangements and how repair recommendations are approved.',
      whatOwnersCanDo:
        'Compare contracts based on scope rather than price alone. Clarify whether filters, belts, emergency calls, parts, labor and reporting are included or billed separately.',
      professionalEvaluation:
        'Start with an equipment survey and condition assessment. A tailored plan can distinguish critical equipment from units serving less sensitive areas.',
      faqQuestion: 'Does maintenance guarantee no breakdowns?',
      faqAnswer: 'No. It helps identify risks but cannot eliminate every failure.',
    }),
    ctaNote: STANDARD_CTA_NOTE,
  },

  // =========================================================================
  // ARTICLE 18
  // =========================================================================
  {
    number: 18,
    slug: 'water-source-heat-pumps-in-nyc-buildings',
    title: 'Water-Source Heat Pumps in NYC Buildings',
    category: 'Commercial HVAC',
    secondaryCategories: ['Heat Pumps'],
    author: AUTHOR,
    technicalReviewer: TECHNICAL_REVIEWER,
    publishedAt: '2026-12-06',
    updatedAt: '2026-12-06',
    seoTitle: 'Water-Source Heat Pumps in NYC Buildings | 247 HVAC',
    metaDescription:
      'Water-source heat pumps exchange heat with a shared building water loop. They are common in Manhattan apartments and commercial buildings.',
    keywords: ['water-source heat pump NYC', 'Manhattan building HVAC', 'condenser water loop'],
    image: '/images/work-gallery/commercial-hvac/commercial-hvac-equipment-060.jpeg',
    imageAlt: 'Commercial building water-loop HVAC and mechanical equipment.',
    intro: [
      'Water-source heat pumps exchange heat with a shared building water loop. They are common in Manhattan apartments and commercial buildings.',
    ],
    sections: buildStandardArticleSections({
      whatYouShouldKnow:
        'A unit may fail because of its own compressor, controls or airflow, or because the building loop has inadequate flow or unsuitable water temperature. Condensate problems can also affect operation.',
      whatOwnersCanDo:
        'Record the unit model, fault code and whether neighboring units have similar symptoms. Coordinate with building management before work involving the common loop.',
      professionalEvaluation:
        'Diagnosis should distinguish unit-level faults from building infrastructure problems. Replacement requires checking cabinet dimensions, water connections, electrical supply and control compatibility.',
      faqQuestion: 'Can any water-source unit replace mine?',
      faqAnswer:
        'No. Capacity, configuration, connections and building requirements must match.',
    }),
    ctaNote: STANDARD_CTA_NOTE,
  },

  // =========================================================================
  // ARTICLE 19
  // =========================================================================
  {
    number: 19,
    slug: 'tankless-water-heater-troubleshooting',
    title: 'Tankless Water Heater Troubleshooting',
    category: 'Water Heaters',
    secondaryCategories: ['Troubleshooting Guides'],
    author: AUTHOR,
    technicalReviewer: TECHNICAL_REVIEWER,
    publishedAt: '2026-12-06',
    updatedAt: '2026-12-06',
    seoTitle: 'Tankless Water Heater Troubleshooting | 247 HVAC',
    metaDescription:
      'Tankless water heaters heat water on demand. Intermittent hot water or repeated shutdowns can have several causes.',
    keywords: ['tankless water heater troubleshooting', 'cold shower sandwich', 'tankless error code'],
    image: '/images/services/boilers-water-heaters/boilers-water-heaters-image-3.jpg',
    imageAlt: 'Wall-mounted high-efficiency tankless water heater and copper piping.',
    intro: [
      'Tankless water heaters heat water on demand. Intermittent hot water or repeated shutdowns can have several causes.',
    ],
    sections: buildStandardArticleSections({
      whatYouShouldKnow:
        'Possible faults include inadequate water flow, scale buildup, ignition problems, venting restrictions, gas supply issues or sensor errors. Recirculation configurations can affect operation.',
      whatOwnersCanDo:
        'Record the model, error code and whether the issue occurs at one fixture or throughout the property. Do not open combustion chambers or modify intake and exhaust piping.',
      professionalEvaluation:
        'A technician should verify installation against the exact manufacturer manual, evaluate water flow, venting and combustion, and check maintenance history.',
      faqQuestion: 'Why does hot water turn cold during a shower?',
      faqAnswer:
        'Flow, controls, scale or other faults may interrupt operation; diagnosis is necessary.',
    }),
    ctaNote: STANDARD_CTA_NOTE,
  },

  // =========================================================================
  // ARTICLE 20
  // =========================================================================
  {
    number: 20,
    slug: 'why-your-tankless-water-heater-needs-descaling',
    title: 'Why Your Tankless Water Heater Needs Descaling',
    category: 'Water Heaters',
    secondaryCategories: ['Maintenance & Repairs'],
    author: AUTHOR,
    technicalReviewer: TECHNICAL_REVIEWER,
    publishedAt: '2026-12-07',
    updatedAt: '2026-12-07',
    seoTitle: 'Why Your Tankless Water Heater Needs Descaling | 247 HVAC',
    metaDescription:
      'Minerals in water can accumulate inside a tankless heat exchanger, reducing heat transfer and restricting flow.',
    keywords: ['tankless water heater descaling', 'tankless flush', 'scale buildup heat exchanger'],
    image: '/images/services/reference-images/water-heater-installation.jpg',
    imageAlt: 'Tankless and residential water heating piping with service isolation valves.',
    intro: [
      'Minerals in water can accumulate inside a tankless heat exchanger, reducing heat transfer and restricting flow.',
    ],
    sections: buildStandardArticleSections({
      whatYouShouldKnow:
        'Scale accumulation depends on water hardness, usage and operating conditions. Symptoms may include reduced output, unusual noise or temperature instability, but these can also have other causes.',
      whatOwnersCanDo:
        "Review the manufacturer's maintenance schedule and water quality requirements. Keep service records and ask whether water treatment is appropriate for your property.",
      professionalEvaluation:
        'Professional descaling should use compatible products and procedures, followed by flushing, leak checks and operational testing. Maintenance may also include filter and combustion inspection.',
      faqQuestion: 'Is annual descaling always required?',
      faqAnswer:
        'Frequency depends on the model, water quality and usage; follow manufacturer guidance.',
    }),
    ctaNote: STANDARD_CTA_NOTE,
  },

  // =========================================================================
  // ARTICLE 21
  // =========================================================================
  {
    number: 21,
    slug: 'understanding-hvac-warranties',
    title: 'Understanding HVAC Warranties',
    category: 'HVAC Basics',
    author: AUTHOR,
    technicalReviewer: TECHNICAL_REVIEWER,
    publishedAt: '2026-12-07',
    updatedAt: '2026-12-07',
    seoTitle: 'Understanding HVAC Warranties | 247 HVAC',
    metaDescription:
      'An HVAC warranty can reduce certain repair costs, but coverage is not the same as free service for every failure.',
    keywords: ['HVAC warranty explained', 'parts vs labor warranty', 'equipment registration'],
    image: '/images/services/air-conditioning-installation/air-conditioning-installation-image-2.jpg',
    imageAlt: 'Newly installed HVAC condenser protected under manufacturer warranty.',
    intro: [
      'An HVAC warranty can reduce certain repair costs, but coverage is not the same as free service for every failure.',
    ],
    sections: buildStandardArticleSections({
      whatYouShouldKnow:
        'Manufacturer parts warranties, compressor warranties and contractor labor warranties may have different durations, exclusions and registration requirements. Diagnostic labor, shipping and refrigerant may not be covered.',
      whatOwnersCanDo:
        'Keep invoices, model and serial numbers, registration confirmation and maintenance records. Ask for written coverage terms before authorizing work.',
      professionalEvaluation:
        'A service provider can identify the failed component and determine whether a claim is eligible under the applicable warranty. Confirm any processing and labor charges in advance.',
      faqQuestion: 'Does a parts warranty cover labor?',
      faqAnswer: 'Not necessarily. Labor coverage must be confirmed separately.',
    }),
    ctaNote: STANDARD_CTA_NOTE,
  },

  // =========================================================================
  // ARTICLE 22
  // =========================================================================
  {
    number: 22,
    slug: 'how-to-reduce-heating-and-cooling-costs',
    title: 'How to Reduce Heating and Cooling Costs',
    category: 'Energy Efficiency',
    author: AUTHOR,
    technicalReviewer: TECHNICAL_REVIEWER,
    publishedAt: '2026-12-07',
    updatedAt: '2026-12-07',
    seoTitle: 'How to Reduce Heating and Cooling Costs | 247 HVAC',
    metaDescription:
      'Reducing energy use starts with understanding where a property loses heat and how its equipment operates.',
    keywords: ['reduce HVAC energy bills', 'heating cooling savings', 'duct losses', 'thermostat schedule'],
    image: '/images/work-gallery/hvac-installation/residential-hvac-installation-091.jpeg',
    imageAlt: 'High-efficiency residential HVAC installation engineered for lower energy bills.',
    intro: [
      'Reducing energy use starts with understanding where a property loses heat and how its equipment operates.',
    ],
    sections: buildStandardArticleSections({
      whatYouShouldKnow:
        'Air leakage, poor insulation, duct losses, inefficient controls and neglected maintenance can increase consumption. Equipment upgrades may help, but savings depend on actual conditions.',
      whatOwnersCanDo:
        'Use reasonable thermostat schedules, keep registers unobstructed, inspect filters and address drafts. Compare utility bills using similar weather periods rather than relying on one month.',
      professionalEvaluation:
        'An energy assessment and HVAC inspection can identify cost-effective improvements. Evaluate projected savings against installation costs and current utility rates.',
      faqQuestion: 'Will a new system cut my bill by a fixed percentage?',
      faqAnswer: 'No. Savings vary with equipment, weather, rates and usage.',
    }),
    ctaNote: STANDARD_CTA_NOTE,
  },

  // =========================================================================
  // ARTICLE 23
  // =========================================================================
  {
    number: 23,
    slug: 'understanding-seer2-hspf2-and-afue',
    title: 'Understanding SEER2, HSPF2 and AFUE',
    category: 'Energy Efficiency',
    secondaryCategories: ['HVAC Basics'],
    author: AUTHOR,
    technicalReviewer: TECHNICAL_REVIEWER,
    publishedAt: '2026-12-07',
    updatedAt: '2026-12-07',
    seoTitle: 'Understanding SEER2, HSPF2 and AFUE | 247 HVAC',
    metaDescription:
      'Efficiency ratings help compare equipment tested under standardized conditions, but they do not predict an exact utility bill.',
    keywords: ['SEER2 rating', 'HSPF2 heat pump', 'AFUE furnace efficiency', 'EER2'],
    image: '/images/services/reference-images/ac-installation.jpg',
    imageAlt: 'High-SEER2 outdoor air conditioning condenser unit.',
    intro: [
      'Efficiency ratings help compare equipment tested under standardized conditions, but they do not predict an exact utility bill.',
    ],
    sections: buildStandardArticleSections({
      whatYouShouldKnow:
        'SEER2 measures seasonal cooling efficiency, HSPF2 measures seasonal heat pump heating efficiency, and AFUE expresses annual fuel utilization efficiency for applicable combustion equipment. EER2 measures cooling efficiency at specified conditions.',
      whatOwnersCanDo:
        'Compare ratings for matched equipment combinations and consider heating capacity at low temperatures. Higher ratings do not eliminate the need for correct sizing and installation.',
      professionalEvaluation:
        'Ask for the applicable certified equipment match and a comparison of estimated operating costs based on local rates and building loads.',
      faqQuestion: 'Can I compare AFUE directly with HSPF2?',
      faqAnswer:
        'No. They measure different technologies using different units and test methods.',
    }),
    ctaNote: STANDARD_CTA_NOTE,
  },

  // =========================================================================
  // ARTICLE 24
  // =========================================================================
  {
    number: 24,
    slug: 'how-often-should-you-replace-hvac-filters',
    title: 'How Often Should You Replace HVAC Filters?',
    category: 'Maintenance & Repairs',
    secondaryCategories: ['Indoor Air Quality'],
    author: AUTHOR,
    technicalReviewer: TECHNICAL_REVIEWER,
    publishedAt: '2026-12-08',
    updatedAt: '2026-12-08',
    seoTitle: 'How Often Should You Replace HVAC Filters? | 247 HVAC',
    metaDescription:
      'Filters protect equipment and help manage airborne particles. Replacement frequency depends on the filter and operating environment.',
    keywords: ['replace HVAC filter', 'MERV rating', 'airflow resistance', 'air handler filter'],
    image: '/images/work-gallery/hvac-repair/hvac-service-repair-216.jpeg',
    imageAlt: 'HVAC technician inspecting indoor system airflow and filtration components.',
    intro: [
      'Filters protect equipment and help manage airborne particles. Replacement frequency depends on the filter and operating environment.',
    ],
    sections: buildStandardArticleSections({
      whatYouShouldKnow:
        'A loaded filter can restrict airflow, while an unsuitable high-resistance filter can also create problems. Pets, renovations, dust and continuous operation may increase replacement needs.',
      whatOwnersCanDo:
        'Inspect accessible filters regularly and follow the equipment and filter instructions. Use the correct dimensions and airflow direction. Wash only filters designed to be washable.',
      professionalEvaluation:
        'If filters become dirty unusually quickly or airflow remains weak after replacement, ask a technician to inspect the return system and blower.',
      faqQuestion: 'Is a higher MERV rating always better?',
      faqAnswer:
        "No. Filtration performance must be balanced against the system's allowable airflow resistance.",
    }),
    ctaNote: STANDARD_CTA_NOTE,
  },

  // =========================================================================
  // ARTICLE 25
  // =========================================================================
  {
    number: 25,
    slug: 'indoor-air-quality-and-whole-house-filtration',
    title: 'Indoor Air Quality and Whole-House Filtration',
    category: 'Indoor Air Quality',
    author: AUTHOR,
    technicalReviewer: TECHNICAL_REVIEWER,
    publishedAt: '2026-12-08',
    updatedAt: '2026-12-08',
    seoTitle: 'Indoor Air Quality and Whole-House Filtration | 247 HVAC',
    metaDescription:
      'Indoor air quality depends on pollutant sources, ventilation, filtration and moisture control. No single HVAC accessory addresses every issue.',
    keywords: ['indoor air quality Long Island', 'whole-house filtration', 'humidity control', 'ventilation'],
    image: '/images/work-gallery/hvac-repair/hvac-service-repair-218.jpeg',
    imageAlt: 'Whole-house HVAC ventilation and indoor air quality equipment inspection.',
    intro: [
      'Indoor air quality depends on pollutant sources, ventilation, filtration and moisture control. No single HVAC accessory addresses every issue.',
    ],
    sections: buildStandardArticleSections({
      whatYouShouldKnow:
        'Particle filters can reduce airborne particles passing through them. Ventilation introduces outdoor air, and humidity control can help manage moisture. Filtration does not remove every gas or replace carbon monoxide alarms.',
      whatOwnersCanDo:
        'Reduce pollutant sources, use appropriate exhaust ventilation and address water leaks. Choose filters compatible with equipment airflow and avoid products making unsupported health claims.',
      professionalEvaluation:
        'A professional can assess ventilation, filtration and humidity needs and recommend compatible equipment. Specialized environmental testing may be needed for persistent concerns.',
      faqQuestion: 'Can a filter prevent all illness?',
      faqAnswer:
        'No. Filtration can reduce certain particles but cannot guarantee health outcomes.',
    }),
    ctaNote: STANDARD_CTA_NOTE,
  },

  // =========================================================================
  // ARTICLE 26
  // =========================================================================
  {
    number: 26,
    slug: 'spring-air-conditioning-maintenance-checklist',
    title: 'Spring Air Conditioning Maintenance Checklist',
    category: 'Maintenance & Repairs',
    secondaryCategories: ['Air Conditioning'],
    author: AUTHOR,
    technicalReviewer: TECHNICAL_REVIEWER,
    publishedAt: '2026-12-08',
    updatedAt: '2026-12-08',
    seoTitle: 'Spring Air Conditioning Maintenance Checklist | 247 HVAC',
    metaDescription:
      'Spring is a practical time to prepare cooling equipment before peak summer demand on Long Island.',
    keywords: ['spring AC maintenance checklist', 'AC tune-up Long Island', 'condensate drain'],
    image: '/images/shared/hvac-tools/hvac-service-tools-165.jpeg',
    imageAlt: 'Precision HVAC diagnostic gauges used during spring air conditioning maintenance.',
    intro: [
      'Spring is a practical time to prepare cooling equipment before peak summer demand on Long Island.',
    ],
    sections: buildStandardArticleSections({
      whatYouShouldKnow:
        'Common preseason issues include clogged drains, dirty coils, worn electrical components and restricted airflow. Finding these before hot weather can simplify scheduling.',
      whatOwnersCanDo:
        'Inspect accessible filters, clear loose debris around outdoor equipment, check thermostat settings and look for visible drain leaks. Avoid opening electrical compartments or using pressure washers on coils.',
      professionalEvaluation:
        'Schedule a professional inspection covering airflow, condensate drainage, electrical condition and cooling performance as outdoor conditions permit.',
      faqQuestion: 'Should I test cooling on a very cold day?',
      faqAnswer:
        'Follow manufacturer operating limits; some systems should not run in cooling at low outdoor temperatures.',
    }),
    ctaNote: STANDARD_CTA_NOTE,
  },

  // =========================================================================
  // ARTICLE 27
  // =========================================================================
  {
    number: 27,
    slug: 'fall-heating-maintenance-checklist',
    title: 'Fall Heating Maintenance Checklist',
    category: 'Maintenance & Repairs',
    secondaryCategories: ['Heating Systems'],
    author: AUTHOR,
    technicalReviewer: TECHNICAL_REVIEWER,
    publishedAt: '2026-12-08',
    updatedAt: '2026-12-08',
    seoTitle: 'Fall Heating Maintenance Checklist | 247 HVAC',
    metaDescription:
      'Preparing heating equipment before winter helps identify faults before the first major cold spell.',
    keywords: ['fall heating maintenance checklist', 'furnace tune-up', 'boiler inspection Long Island'],
    image: '/images/services/heating-controls/heating-controls-image-7.jpg',
    imageAlt: 'Heating equipment safety controls inspected during fall maintenance.',
    intro: [
      'Preparing heating equipment before winter helps identify faults before the first major cold spell.',
    ],
    sections: buildStandardArticleSections({
      whatYouShouldKnow:
        'Furnaces, boilers and heat pumps require different maintenance tasks. Combustion equipment needs particular attention to venting and safety controls, while heat pumps require airflow and defrost evaluation.',
      whatOwnersCanDo:
        'Check thermostat schedules, accessible filters and carbon monoxide alarm status according to their instructions. Keep equipment areas clear and note any unusual noise or leaks.',
      professionalEvaluation:
        'Arrange a seasonal inspection appropriate to your equipment, including combustion testing where applicable and verification of heating operation.',
      faqQuestion: 'Does a working thermostat prove my heating system is safe?',
      faqAnswer:
        'No. Safety and combustion checks require appropriate professional testing.',
    }),
    ctaNote: STANDARD_CTA_NOTE,
  },

  // =========================================================================
  // ARTICLE 28
  // =========================================================================
  {
    number: 28,
    slug: 'preparing-your-hvac-system-for-a-winter-storm',
    title: 'Preparing Your HVAC System for a Winter Storm',
    category: 'Heating Systems',
    secondaryCategories: ['Maintenance & Repairs'],
    author: AUTHOR,
    technicalReviewer: TECHNICAL_REVIEWER,
    publishedAt: '2026-12-09',
    updatedAt: '2026-12-09',
    seoTitle: 'Preparing Your HVAC System for a Winter Storm | 247 HVAC',
    metaDescription:
      'Winter storms can disrupt power, block outdoor equipment and increase heating demand. Preparation is especially important for vulnerable occupants.',
    keywords: ['winter storm HVAC prep', 'snow heat pump clearance', 'Long Island winter heating'],
    image: '/images/work-gallery/air-conditioning/outdoor-hvac-equipment-012.jpeg',
    imageAlt: 'Outdoor heat pump unit elevated on mounting pad with winter clearance.',
    intro: [
      'Winter storms can disrupt power, block outdoor equipment and increase heating demand. Preparation is especially important for vulnerable occupants.',
    ],
    sections: buildStandardArticleSections({
      whatYouShouldKnow:
        'Snow accumulation may obstruct heat pump airflow or combustion vent terminations. Power interruptions can stop pumps, controls and blowers even in fuel-fired systems.',
      whatOwnersCanDo:
        'Keep accessible outdoor equipment and vents clear safely, follow manufacturer clearance requirements and plan for outages. Never operate portable generators indoors or in garages; follow official safety guidance.',
      professionalEvaluation:
        'Before severe weather, address existing faults and arrange service if heating is unreliable. If a gas leak or carbon monoxide alarm occurs, leave immediately and contact emergency services from safety.',
      faqQuestion: 'Should I cover my operating heat pump during snow?',
      faqAnswer:
        'No. It needs unobstructed airflow and manufacturer-specified clearances.',
    }),
    ctaNote: STANDARD_CTA_NOTE,
  },

  // =========================================================================
  // ARTICLE 29
  // =========================================================================
  {
    number: 29,
    slug: 'long-island-heat-pump-rebates-and-incentives',
    title: 'Long Island Heat Pump Rebates and Incentives',
    category: 'Energy Efficiency',
    secondaryCategories: ['Heat Pumps'],
    author: AUTHOR,
    technicalReviewer: TECHNICAL_REVIEWER,
    publishedAt: '2026-12-09',
    updatedAt: '2026-12-09',
    seoTitle: 'Long Island Heat Pump Rebates and Incentives | 247 HVAC',
    metaDescription:
      'Heat pump incentives can change the economics of an installation, but programs and eligibility change over time.',
    keywords: ['Long Island heat pump rebates', 'PSEG Long Island incentives', 'NYSERDA clean heat'],
    image: '/images/work-gallery/air-conditioning/air-conditioning-installation-250.jpeg',
    imageAlt: 'High-efficiency outdoor heat pump system installed on Long Island.',
    intro: [
      'Heat pump incentives can change the economics of an installation, but programs and eligibility change over time.',
    ],
    sections: buildStandardArticleSections({
      whatYouShouldKnow:
        'Potential programs may involve utilities, state agencies or federal tax provisions. Eligibility can depend on equipment certification, installation date, customer income, existing heating fuel and contractor participation.',
      whatOwnersCanDo:
        'Check current official program information before signing a contract. Ask whether preapproval is required, who submits paperwork and whether incentives are paid to the customer or contractor.',
      professionalEvaluation:
        'Request a written proposal separating equipment and installation cost from estimated incentives. Confirm eligibility directly with the program administrator; consult a tax professional for tax questions.',
      faqQuestion: 'Is a rebate guaranteed when I buy a heat pump?',
      faqAnswer:
        'No. Approval depends on current program rules and documented eligibility.',
    }),
    ctaNote: STANDARD_CTA_NOTE,
  },

  // =========================================================================
  // ARTICLE 30
  // =========================================================================
  {
    number: 30,
    slug: 'hvac-repair-vs-replacement-making-the-right-decision',
    title: 'HVAC Repair vs. Replacement: Making the Right Decision',
    category: 'HVAC Basics',
    secondaryCategories: ['Maintenance & Repairs'],
    author: AUTHOR,
    technicalReviewer: TECHNICAL_REVIEWER,
    publishedAt: '2026-12-09',
    updatedAt: '2026-12-09',
    seoTitle: 'HVAC Repair vs. Replacement: Making the Right Decision | 247 HVAC',
    metaDescription:
      'A failed HVAC system creates a choice between restoring existing equipment and investing in a replacement. The best answer depends on the actual diagnosis.',
    keywords: ['HVAC repair vs replacement', 'system replacement decision', 'Long Island HVAC diagnosis'],
    image: '/images/work-gallery/hvac-installation/technician-hvac-installation-023.jpeg',
    imageAlt: '247 HVAC technician evaluating residential HVAC equipment for repair or replacement.',
    intro: [
      'A failed HVAC system creates a choice between restoring existing equipment and investing in a replacement. The best answer depends on the actual diagnosis.',
    ],
    sections: buildStandardArticleSections({
      whatYouShouldKnow:
        'Consider safety, equipment condition, repair history, parts availability, remaining warranty and operating costs. A minor repair on a reliable system may be worthwhile; repeated major failures may favor replacement.',
      whatOwnersCanDo:
        'Request a written diagnosis and compare repair and replacement scopes. Consider how long you expect to use the property and whether comfort problems existed before the breakdown.',
      professionalEvaluation:
        'A qualified contractor should explain the failure, viable repair options and appropriate replacement sizing without relying on age alone. Ask about commissioning and warranty terms.',
      faqQuestion: 'Is there a universal repair-cost percentage that requires replacement?',
      faqAnswer:
        'No. Rules of thumb are not substitutes for a property-specific evaluation.',
    }),
    ctaNote: STANDARD_CTA_NOTE,
  },
];

export function getAllArticles(): LearningArticle[] {
  return LEARNING_ARTICLES;
}

export function getArticleBySlug(slug: string): LearningArticle | undefined {
  return LEARNING_ARTICLES.find((a) => a.slug === slug);
}

export function getRelatedArticles(
  article: LearningArticle,
  limit = 3
): LearningArticle[] {
  const others = LEARNING_ARTICLES.filter((a) => a.slug !== article.slug);
  const scored = others.map((candidate) => {
    let score = 0;
    if (candidate.category === article.category) score += 3;
    if (candidate.secondaryCategories?.includes(article.category)) score += 2;
    if (article.secondaryCategories?.includes(candidate.category)) score += 2;
    return { candidate, score };
  });
  scored.sort((a, b) => b.score - a.score || a.candidate.number - b.candidate.number);
  return scored.slice(0, limit).map((s) => s.candidate);
}

export function estimateReadingTimeMinutes(article: LearningArticle): number {
  const parts: string[] = [article.title, article.subtitle || '', ...article.intro];
  for (const sec of article.sections) {
    parts.push(sec.heading);
    if (sec.paragraphs) parts.push(...sec.paragraphs);
    if (sec.items) {
      for (const item of sec.items) {
        if (item.label) parts.push(item.label);
        parts.push(item.text);
      }
    }
    if (sec.faq) {
      for (const qa of sec.faq) {
        parts.push(qa.question, qa.answer);
      }
    }
  }
  const wordCount = parts.join(' ').trim().split(/\s+/).filter(Boolean).length;
  return Math.max(2, Math.ceil(wordCount / 200));
}

export function extractTableOfContents(
  article: LearningArticle
): Array<{ id: string; heading: string; level: 2 | 3 }> {
  return article.sections.map((sec) => ({
    id: sec.id,
    heading: sec.heading,
    level: sec.level,
  }));
}
