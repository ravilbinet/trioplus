import {
  Zap,
  PanelsTopLeft,
  Cpu,
  MonitorCog,
  TabletSmartphone,
  Factory,
  Cog,
  CircuitBoard,
  PlugZap,
  Lightbulb,
  Gauge,
  Building2,
  Sun,
  BatteryCharging,
  Wrench,
  DraftingCompass,
  ShieldCheck,
  Globe2,
  Timer,
  Award,
  Headset,
  Rocket,
  BadgeDollarSign,
  HardHat,
  type LucideIcon,
} from "lucide-react";

/* ---------------- NAV ---------------- */
export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

/* ---------------- SERVICES ---------------- */
export type Service = {
  title: string;
  description: string;
  icon: LucideIcon;
  slug: string;
};

export const SERVICES: Service[] = [
  { title: "Industrial Electrical Installations", slug: "industrial-electrical-installations", icon: Zap, description: "Turnkey LV and MV installations for factories and industrial facilities, engineered to IEC standards." },
  { title: "Electrical Panels", slug: "electrical-panels", icon: PanelsTopLeft, description: "Design and assembly of main distribution, sub-distribution and control panels with full type testing." },
  { title: "PLC Programming", slug: "plc-programming", icon: Cpu, description: "Siemens, Allen-Bradley and Mitsubishi PLC development for reliable, deterministic machine control." },
  { title: "SCADA Systems", slug: "scada-systems", icon: MonitorCog, description: "Plant-wide supervision, alarming, trending and reporting — full visibility over your process." },
  { title: "HMI Development", slug: "hmi-development", icon: TabletSmartphone, description: "Operator interfaces designed for clarity and speed, from panel HMIs to full control-room screens." },
  { title: "Industrial Automation", slug: "industrial-automation", icon: Cog, description: "End-to-end automation of production lines: sensors, drives, robotics integration and commissioning." },
  { title: "Factory Automation", slug: "factory-automation", icon: Factory, description: "Smart factory upgrades: line balancing, data collection, OEE dashboards and MES connectivity." },
  { title: "Motor Control Centers", slug: "motor-control-centers", icon: CircuitBoard, description: "Intelligent MCCs with soft starters, VFDs and protection relays for safe, efficient motor operation." },
  { title: "Power Distribution", slug: "power-distribution", icon: PlugZap, description: "Substation, transformer and busbar systems that deliver stable power where your plant needs it." },
  { title: "Lighting Systems", slug: "lighting-systems", icon: Lightbulb, description: "Industrial, emergency and architectural lighting with DALI control and energy-efficient design." },
  { title: "Energy Monitoring", slug: "energy-monitoring", icon: Gauge, description: "Metering and analytics platforms that expose losses and cut energy costs measurably." },
  { title: "Smart Buildings", slug: "smart-buildings", icon: Building2, description: "BMS, KNX and access integration for buildings that manage comfort, safety and energy on their own." },
  { title: "Solar Systems", slug: "solar-systems", icon: Sun, description: "Rooftop and ground-mount PV plants: design, installation, grid connection and monitoring." },
  { title: "EV Charging", slug: "ev-charging", icon: BatteryCharging, description: "AC and DC charging infrastructure for fleets, parking operators and commercial sites." },
  { title: "Maintenance", slug: "maintenance", icon: Wrench, description: "Preventive and 24/7 emergency maintenance programs that keep downtime near zero." },
  { title: "Engineering Consulting", slug: "engineering-consulting", icon: DraftingCompass, description: "Feasibility studies, load calculations, audits and project supervision by certified engineers." },
];

/* ---------------- WHY CHOOSE US ---------------- */
export const REASONS = [
  { title: "Certified Engineers", icon: ShieldCheck, description: "Licensed electrical and automation engineers on every project." },
  { title: "International Standards", icon: Globe2, description: "IEC, ISO and EN compliance built into every design decision." },
  { title: "Fast Project Delivery", icon: Timer, description: "Disciplined planning that keeps commissioning dates fixed." },
  { title: "Premium Quality", icon: Award, description: "Industrial-grade components from tier-one manufacturers only." },
  { title: "24/7 Support", icon: Headset, description: "Emergency response line answered by engineers, not menus." },
  { title: "Latest Technology", icon: Rocket, description: "IIoT, edge computing and modern drives — no legacy shortcuts." },
  { title: "Competitive Pricing", icon: BadgeDollarSign, description: "Transparent quotations with lifecycle cost analysis." },
  { title: "Safety First", icon: HardHat, description: "Zero-incident culture with certified safety procedures on site." },
];

export const STATS = [
  { value: 320, suffix: "+", label: "Projects Delivered" },
  { value: 18, suffix: "", label: "Years of Experience" },
  { value: 45, suffix: "+", label: "Expert Engineers" },
  { value: 99.6, suffix: "%", label: "Uptime Achieved", decimals: 1 },
];

/* ---------------- PROJECTS ---------------- */
export type Project = {
  title: string;
  category: string;
  location: string;
  description: string;
  image: string;
};

export const PROJECT_CATEGORIES = [
  "All",
  "Factories",
  "Hospitals",
  "Hotels",
  "Shopping Centers",
  "Industrial Plants",
  "Warehouses",
  "Office Buildings",
  "Solar Farms",
];

export const PROJECTS: Project[] = [
  { title: "Automotive Plant Line Automation", category: "Factories", location: "Bursa, Türkiye", description: "Full PLC/SCADA automation of a 4-line stamping facility with 220 motor drives.", image: "/projects/factory-1.jpg" },
  { title: "Regional Hospital Power Systems", category: "Hospitals", location: "Istanbul, Türkiye", description: "Redundant power distribution, UPS and generator synchronization for a 600-bed hospital.", image: "/projects/hospital-1.jpg" },
  { title: "Five-Star Resort Smart Systems", category: "Hotels", location: "Antalya, Türkiye", description: "Guest-room automation, BMS and energy monitoring across 420 rooms.", image: "/projects/hotel-1.jpg" },
  { title: "Mall Lighting & Distribution", category: "Shopping Centers", location: "Ankara, Türkiye", description: "Complete MV/LV distribution and DALI lighting control for 85,000 m² retail space.", image: "/projects/mall-1.jpg" },
  { title: "Steel Plant MCC Modernization", category: "Industrial Plants", location: "Kocaeli, Türkiye", description: "Replacement of 12 motor control centers with intelligent VFD-based MCCs, zero production loss.", image: "/projects/plant-1.jpg" },
  { title: "Automated Logistics Warehouse", category: "Warehouses", location: "Izmir, Türkiye", description: "Conveyor automation, ASRS integration and warehouse-wide SCADA for a 60,000 m² hub.", image: "/projects/warehouse-1.jpg" },
  { title: "Corporate HQ Smart Building", category: "Office Buildings", location: "Istanbul, Türkiye", description: "KNX building automation, access control and energy dashboards for a 28-floor tower.", image: "/projects/office-1.jpg" },
  { title: "12 MW Ground-Mount Solar Farm", category: "Solar Farms", location: "Konya, Türkiye", description: "EPC delivery of a 12 MWp PV plant including substation and grid connection.", image: "/projects/solar-1.jpg" },
];

/* ---------------- INDUSTRIES ---------------- */
export const INDUSTRIES = [
  "Manufacturing",
  "Automotive",
  "Food & Beverage",
  "Pharmaceutical",
  "Logistics",
  "Energy",
  "Construction",
  "Healthcare",
  "Oil & Gas",
];

/* ---------------- PROCESS ---------------- */
export const PROCESS_STEPS = [
  { title: "Consultation", description: "We study your facility, loads and goals, then define scope together." },
  { title: "Planning", description: "Detailed schedules, budgets and risk plans — fixed before work begins." },
  { title: "Engineering", description: "Single-line diagrams, panel layouts, PLC architecture and calculations." },
  { title: "Installation", description: "Certified field teams execute to drawing, with daily progress reporting." },
  { title: "Testing", description: "FAT, SAT, loop checks and load tests documented and signed off." },
  { title: "Maintenance", description: "Preventive programs and 24/7 emergency support after handover." },
];

/* ---------------- CERTIFICATES ---------------- */
export const CERTIFICATES = [
  { title: "ISO 9001", subtitle: "Quality Management" },
  { title: "ISO 45001", subtitle: "Occupational Safety" },
  { title: "IEC 61439", subtitle: "LV Switchgear Assemblies" },
  { title: "IEC 60364", subtitle: "Electrical Installations" },
  { title: "EN 50110", subtitle: "Electrical Safety" },
  { title: "ISO 14001", subtitle: "Environmental Management" },
];

/* ---------------- TESTIMONIALS ---------------- */
export const TESTIMONIALS = [
  { name: "Mehmet Aydin", role: "Plant Manager", company: "Anadolu Metal Works", quote: "TRIOPLUSAUTOMATION modernized our entire motor control system without a single hour of unplanned downtime. Their engineers plan like surgeons." },
  { name: "Elena Petrova", role: "Facility Director", company: "Nova Logistics Group", quote: "The warehouse automation they delivered increased our throughput by 34%. Documentation and training were the best we've received from any contractor." },
  { name: "Ahmet Karaca", role: "Technical Director", company: "Marmara Hospitals", quote: "For a hospital, power reliability is life-critical. Their redundant distribution design has run flawlessly for three years." },
  { name: "Sofia Marino", role: "Operations Lead", company: "Vetro Beverage Co.", quote: "From the PLC code quality to the panel workmanship, everything is premium. Their 24/7 support line has saved us twice at 3 AM." },
];

/* ---------------- FAQ ---------------- */
export const FAQS = [
  { q: "How is project pricing determined?", a: "Every quotation is built from a site survey and load analysis. You receive a transparent, itemized offer covering materials, engineering and labor — with lifecycle cost projections, so there are no surprises later." },
  { q: "How long does a typical installation take?", a: "Small panel and installation works complete within 1–3 weeks. Full factory automation projects typically run 2–6 months depending on scope. A fixed schedule is agreed before work starts and tracked weekly." },
  { q: "Do you offer maintenance contracts?", a: "Yes. We provide preventive maintenance programs with scheduled inspections, thermal imaging and reporting, as well as on-call corrective maintenance for contracted clients." },
  { q: "Is emergency service available?", a: "Our 24/7 emergency line is answered by duty engineers. Contracted clients receive guaranteed response times — typically on site within 4 hours in our service regions." },
  { q: "Can you automate an existing production line?", a: "Absolutely. Retrofit automation is one of our core strengths: we upgrade legacy relay logic to modern PLC/SCADA systems, usually in planned stages to avoid production stoppage." },
  { q: "What warranty do you provide?", a: "All installations carry a minimum 2-year workmanship warranty. Equipment carries full manufacturer warranties, and we handle all warranty claims on your behalf." },
  { q: "What kind of after-sales support is included?", a: "Every project includes operator training, as-built documentation, and 12 months of remote engineering support. Extended support packages are available." },
];

/* ---------------- TIMELINE / ABOUT ---------------- */
export const TIMELINE = [
  { year: "2008", event: "Founded as a three-engineer electrical contracting studio." },
  { year: "2012", event: "First full factory automation project delivered; automation division formed." },
  { year: "2016", event: "ISO 9001 certification and expansion into SCADA & energy monitoring." },
  { year: "2020", event: "Solar EPC and EV charging divisions launched." },
  { year: "2024", event: "300th project milestone; smart building portfolio surpasses 1M m²." },
];

export const VALUES = [
  { title: "Precision", description: "Engineering decisions backed by calculation, not habit." },
  { title: "Reliability", description: "Systems designed for decades of continuous operation." },
  { title: "Transparency", description: "Clear pricing, honest schedules, open documentation." },
  { title: "Safety", description: "No deadline outranks the safety of people on site." },
];

/* ---------------- CONTACT ---------------- */
export const CONTACT_INFO = {
  phone: "+90 224 000 00 00",
  emergency: "+90 532 000 00 00",
  email: "info@trioplusautomation.com",
  whatsapp: "+905320000000",
  address: "Organized Industrial Zone, 12th Street No: 34, Bursa, Türkiye",
  hours: [
    { days: "Monday – Friday", time: "08:30 – 18:30" },
    { days: "Saturday", time: "09:00 – 14:00" },
    { days: "Emergency Service", time: "24 / 7" },
  ],
};
