export const COMPANY_INFO = {
  name: "RK INFRA ELECTROMECH PRIVATE LIMITED",
  shortName: "RK Infra Electromech Pvt. Ltd.",
  tagline: "Reliable EPC, Infrastructure & Overseas Manpower Solutions",
  cin: "U43210BR2026PTC090277",
  address:
    "Ground Floor, Ward No. 07, Village Daraul, Post Goithahi, Dist. West Champaran, Bihar – 845455",
  phoneDisplay: "+91 82279 03296",
  phoneHref: "tel:+918227903296",
  whatsappHref:
    "https://wa.me/918227903296?text=Hello%20RK%20INFRA%20ELECTROMECH%20PRIVATE%20LIMITED%2C%20I%20would%20like%20to%20discuss%20a%20project.",
  email: "rkinfraelectromech@gmail.com",
  emailHref: "mailto:rkinfraelectromech@gmail.com",
  socials: [
    {
      name: "Instagram",
      label: "instagram.com/rkinfraelectromech",
      href: "https://www.instagram.com/rkinfraelectromech?utm_source=qr&fqnt=cGk3NGV1N2t2Ympi",
      platform: "instagram" as const,
    },
    {
      name: "YouTube",
      label: "youtube.com/@rkinfraelectromechpvtltd",
      href: "https://youtube.com/@rkinfraelectromechpvtltd?si=1t1hK7LK7SAmXc-C",
      platform: "youtube" as const,
    },
    {
      name: "LinkedIn",
      label: "linkedin.com/in/rkinfraelcto",
      href: "https://www.linkedin.com/in/rkinfraelcto",
      platform: "linkedin" as const,
    },
  ],
};

export interface StatItem {
  value: string;
  label: string;
  icon: "calendar" | "layers" | "users" | "globe";
}

export const STATS: StatItem[] = [
  { value: "10+", label: "Years of Experience", icon: "calendar" },
  { value: "50+", label: "Projects Executed", icon: "layers" },
  { value: "1000+", label: "Skilled Workforce", icon: "users" },
  { value: "India & Overseas", label: "Project Exposure", icon: "globe" },
];

export interface ServiceItem {
  id: string;
  title: string;
  summary: string;
  image: string;
  icon: "solar" | "power" | "construction" | "manpower";
  scope: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: "solar",
    title: "Solar Plant Projects",
    summary: "Installation, Erection, Testing & Commissioning",
    image: "/images/solar-plant-v2.jpg",
    icon: "solar",
    scope: [
      "Utility-scale & ground-mounted solar PV module mounting structure erection",
      "DC/AC cabling, inverter, transformer & switchgear installation",
      "Pre-commissioning inspection, IR testing & synchronization support",
      "O&M and preventive electrical maintenance services",
    ],
  },
  {
    id: "power",
    title: "Power Plant & Industrial Projects",
    summary: "Erection, Commissioning, Maintenance & Support",
    image: "/images/power-plant-v2.jpg",
    icon: "power",
    scope: [
      "HT/LT switchgear, MCC, PCC & control panel erection and termination",
      "Cable tray routing, power & control cable laying and glanding",
      "Industrial plant shutdown, turnaround & preventive maintenance",
      "Refinery, tyre manufacturing & captive power plant electromechanical works",
    ],
  },
  {
    id: "construction",
    title: "Construction & Infrastructure",
    summary: "Turnkey Site, Civil, Structural & MEP Works",
    image: "/images/construction-v2.jpg",
    icon: "construction",
    scope: [
      "Industrial civil foundations, equipment pedestals & utility buildings",
      "Structural steel fabrication, alignment & heavy erection",
      "Complete MEP (Mechanical, Electrical & Plumbing) coordination",
      "Turnkey site grading, boundary infrastructure & industrial sheds",
    ],
  },
  {
    id: "manpower",
    title: "Manpower Supply",
    summary: "Skilled, Unskilled & Technical Workforce (India & Overseas)",
    image: "/images/manpower-supply-v2.jpg",
    icon: "manpower",
    scope: [
      "Certified industrial electricians, cable jointers & testing technicians",
      "Mechanical fitters, riggers, structural welders & fabricators",
      "Site engineers, QA/QC supervisors & HSE safety officers",
      "Rapid domestic & overseas project mobilization with full compliance",
    ],
  },
];

export interface ClientCategory {
  title: string;
  icon: "solar" | "power" | "construction" | "globe";
  twoColumns?: boolean;
  clients: string[];
}

export const CLIENT_CATEGORIES: ClientCategory[] = [
  {
    title: "Solar Plant Projects",
    icon: "solar",
    twoColumns: true,
    clients: [
      "Seal.co",
      "Waaree Energies Ltd.",
      "Adani Solar",
      "Continuum Green Energy",
      "Tata Power Solar",
      "Mahindra Susten Pvt. Ltd.",
      "LC Infra Project",
      "Oriana Power",
      "Galaxy Solar",
    ],
  },
  {
    title: "Power Plant & Industrial Projects",
    icon: "power",
    twoColumns: true,
    clients: [
      "Adani Power Ltd.",
      "Larsen & Toubro (L&T)",
      "Reliance Power",
      "South India Refinery India Ltd.",
      "BKT Tyres Ltd.",
      "Apollo Tyres Ltd.",
      "Sterling and Wilson",
    ],
  },
  {
    title: "Construction & Infrastructure",
    icon: "construction",
    twoColumns: false,
    clients: [
      "L&T Construction",
      "Sterling and Wilson",
      "ASW Project Pvt. Ltd.",
    ],
  },
  {
    title: "International / Overseas Experience",
    icon: "globe",
    twoColumns: false,
    clients: [
      "NBTC – Kuwait",
      "SG Global Qatar WLL – Qatar",
      "Kay Douvet Engineering Ltd. – Tanzania, Africa",
      "Electromech Switchgear LLC-FZ – Tanzania, Africa",
    ],
  },
];

export const PROJECT_HIGHLIGHTS = [
  {
    id: "solar",
    title: "Solar Plant Projects",
    image: "/images/solar-plant-v2.jpg",
    location: "Pan India Utility-Scale Sites",
    detail:
      "End-to-end solar PV erection, cabling, inverter station installation, and commissioning for leading IPPs and EPCs.",
  },
  {
    id: "power",
    title: "Power Plant Projects",
    image: "/images/power-plant-v2.jpg",
    location: "Thermal & Captive Plants",
    detail:
      "Electromechanical erection, HT/LT switchgear testing, cable jointing, and plant maintenance support.",
  },
  {
    id: "construction",
    title: "Construction Projects",
    image: "/images/construction-v2.jpg",
    location: "Industrial & Civil Hubs",
    detail:
      "Turnkey civil, structural steel, and integrated MEP execution with strict schedule adherence.",
  },
  {
    id: "manpower",
    title: "Manpower Supply",
    image: "/images/manpower-supply-v2.jpg",
    location: "India, Middle East & Africa",
    detail:
      "Safety-trained technical, skilled, and unskilled engineering workforce deployment across domestic and overseas sites.",
  },
];

export interface FieldWorkPhoto {
  id: string;
  title: string;
  category: string;
  image: string;
  caption: string;
}

export const FIELD_WORK_GALLERY: FieldWorkPhoto[] = [
  {
    id: "hv-termination",
    title: "HT 3-Core Cable Termination",
    category: "High Voltage Works",
    image: "/images/work/work-1.jpg",
    caption:
      "Precision R-Y-B heat-shrink indoor HV cable termination and surge arrester connection inside switchgear panel.",
  },
  {
    id: "site-testing",
    title: "Site Testing & Cable Jointing",
    category: "Field Execution",
    image: "/images/work/work-2.jpg",
    caption:
      "Field engineers and cable technicians conducting drum pulling, IR testing, and crane erection on site.",
  },
  {
    id: "cable-clamping",
    title: "Multi-Core Power Cable Clamping",
    category: "Switchyard Cabling",
    image: "/images/work/work-3.jpg",
    caption:
      "Heavy armoured power cable routing, structural support clamping, and gland termination beneath inverter deck.",
  },
  {
    id: "solar-grid-collage",
    title: "Solar Inverter & Transformer Yard",
    category: "Solar EPC Works",
    image: "/images/work/work-4.jpg",
    caption:
      "Turnkey solar substation erection: inverter rooms, trench cable laying, transformer rigging, and busbar lugs.",
  },
  {
    id: "cable-tray-yard",
    title: "Galvanized Cable Tray Network",
    category: "Power Distribution",
    image: "/images/work/work-5.jpg",
    caption:
      "Covered GI cable tray runs and multi-feeder transformer termination in an active utility-scale solar plant.",
  },
  {
    id: "busbar-box",
    title: "Transformer Busbar Cable Box",
    category: "Transformer Works",
    image: "/images/work/work-6.jpg",
    caption:
      "Color-coded R-Y-B multi-run parallel power cable terminations landed cleanly onto transformer busbars.",
  },
  {
    id: "inverter-platform",
    title: "Inverter Station Civil & Cabling",
    category: "Turnkey EPC",
    image: "/images/work/work-7.jpg",
    caption:
      "Elevated RCC inverter platforms paired with structured underground-to-tray DC/AC power cable entry.",
  },
  {
    id: "panel-glading",
    title: "4-Core Heavy Panel Termination",
    category: "LT / HT Switchgear",
    image: "/images/work/work-8.jpg",
    caption:
      "High-capacity R-Y-B-N armoured cable routing and copper lug termination inside industrial capacitor/feeder panel.",
  },
  {
    id: "solar-trenching",
    title: "Solar Array Trenching Works",
    category: "Civil & Cabling",
    image: "/images/work/work-9.jpg",
    caption:
      "Site excavation team cutting underground DC/AC cable trenches along utility-scale solar tracker rows.",
  },
  {
    id: "commissioning-team-collage",
    title: "Substation & Commissioning Crew",
    category: "Site Teams",
    image: "/images/work/work-10.jpg",
    caption:
      "RK Infra Electromech engineers, supervisors, and commissioning teams celebrating milestone energization at inverter & transformer yards.",
  },
  {
    id: "slab-cable-entry",
    title: "Inverter Deck Cable Routing",
    category: "Switchyard Cabling",
    image: "/images/work/work-11.jpg",
    caption:
      "Neat curved entry of heavy armoured power cables from GI trays through slab glands into switchgear.",
  },
  {
    id: "wind-solar-briefing",
    title: "Hybrid Plant Workforce Briefing",
    category: "Site Teams & HSE",
    image: "/images/work/work-12.jpg",
    caption:
      "Safety induction and shift briefing for solar & wind hybrid project crew in full PPE.",
  },
  {
    id: "feeder-gland-bays",
    title: "Multi-Bay Switchgear Cable Entry",
    category: "Power Distribution",
    image: "/images/work/work-13.jpg",
    caption:
      "Tagged multi-feeder power cables clamped cleanly beneath panel bays with covered GI cable trays.",
  },
  {
    id: "transformer-yard-inspection",
    title: "Transformer Busbar Inspection",
    category: "Transformer Works",
    image: "/images/work/work-14.jpg",
    caption:
      "Final QA/QC verification of parallel armoured cable racks and dual transformer cable boxes.",
  },
  {
    id: "transformer-safety-huddle",
    title: "Substation Safety Toolbox Talk",
    category: "Site Teams & HSE",
    image: "/images/work/work-15.jpg",
    caption:
      "Pre-shift safety briefing conducted next to power transformer bay and cable pulling drums.",
  },
  {
    id: "busbar-lug-crimping",
    title: "Heavy Busbar Lug Termination",
    category: "LT / HT Switchgear",
    image: "/images/work/work-16.jpg",
    caption:
      "Precision hydraulic-crimped copper/aluminum lugs bolted cleanly onto busbars with heat-shrink sleeving.",
  },
  {
    id: "lv-cable-box-ryb",
    title: "LV Cable Box R-Y-B Terminations",
    category: "Transformer Works",
    image: "/images/work/work-17.jpg",
    caption:
      "Balanced phase-coded Red, Yellow, and Blue multi-run terminations inside LV cable box enclosure.",
  },
  {
    id: "morning-ppe-lineup",
    title: "Daily Site Mobilization & HSE",
    category: "Site Teams & HSE",
    image: "/images/work/work-18.jpg",
    caption:
      "Morning attendance, PPE inspection, and task allocation for solar civil and electrical teams.",
  },
  {
    id: "brass-gland-sealing",
    title: "Double Compression Gland Sealing",
    category: "High Voltage Works",
    image: "/images/work/work-19.jpg",
    caption:
      "Weatherproof brass cable glands with corrugated conduit protection and fire-retardant foam sealing.",
  },
  {
    id: "fimer-inverter-platform",
    title: "FIMER Central Inverter Station",
    category: "Solar EPC Works",
    image: "/images/work/work-20.jpg",
    caption:
      "Installed FIMER central solar inverters mounted on elevated RCC decks with steel access stairs and railings.",
  },
  {
    id: "inverter-bay-row",
    title: "Multi-Unit Inverter Yard Civil",
    category: "Solar EPC Works",
    image: "/images/work/work-21.jpg",
    caption:
      "Row of four utility-scale central inverter units aligned on reinforced concrete columns and beams.",
  },
  {
    id: "dc-junction-busbar",
    title: "DC Junction Box Busbar Assembly",
    category: "Solar EPC Works",
    image: "/images/work/work-22.jpg",
    caption:
      "Left and right DC junction box heavy-duty copper busbar terminations with heat-shrink insulation.",
  },
  {
    id: "cable-ferrule-tagging",
    title: "Engraved Cable Tagging & Glanding",
    category: "QA / QC & Documentation",
    image: "/images/work/work-23.jpg",
    caption:
      "Permanent engraved circuit tags bound cleanly onto 1C×300 sqmm armoured feeder cables beneath transformer/inverter deck.",
  },
  {
    id: "motor-terminal-box",
    title: "3-Phase Motor Terminal Wiring",
    category: "Industrial Electrical",
    image: "/images/work/work-24.jpg",
    caption:
      "Precision R-Y-B phase-looped lug terminations inside industrial cast-iron motor terminal enclosure.",
  },
  {
    id: "mcc-busbar-dressing",
    title: "415V Switchgear Busbar Dressing",
    category: "LT / HT Switchgear",
    image: "/images/work/work-25.jpg",
    caption:
      "Organized R-Y-B-N parallel feeder cable dressing and busbar termination inside main LT distribution panel.",
  },
];

export const TEAM_MEMBERS = [
  {
    name: "Reyaz Ahmed",
    role: "Director",
    image: "/images/team-reyaz.jpg",
    phone: "+91 82279 03296",
  },
  {
    name: "Kausar Sai",
    role: "Director",
    image: "/images/team-kausar.jpg",
  },
  {
    name: "Zohra Reyaz (Prity Kumari)",
    role: "Business Admin",
    image: "/images/team-zohra.jpg",
  },
];

export const WHY_CHOOSE_ITEMS = [
  { label: "Experienced Team", icon: "award" as const },
  { label: "Timely Delivery", icon: "zap" as const },
  { label: "End-to-End Execution", icon: "cog" as const },
  { label: "Skilled Manpower", icon: "users" as const },
  { label: "Quality & Safety Focus", icon: "shield" as const },
  { label: "Pan India & International Exposure", icon: "globe" as const },
];

export const WORKING_PROCESS = [
  { label: "Requirement & Planning", icon: "clipboard" as const },
  { label: "Site Assessment & Mobilization", icon: "search" as const },
  { label: "Execution & Erection", icon: "wrench" as const },
  { label: "Testing & Commissioning", icon: "check" as const },
  { label: "Handover & Ongoing Support", icon: "handshake" as const },
];
