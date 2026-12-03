export type Sector = "Energy" | "Water" | "Transport" | "Ports" | "Oil & Gas" | "Other";

export type Speaker = {
  id: string;
  role: string;
  name: string;
  title: string;
  initials: string;
  bio: string;
  /** Headshot path under /public. Falls back to the monogram avatar when absent. */
  image?: string;
};

export type AgendaItem = {
  id: string;
  start: string;
  end: string;
  duration: string;
  title: string;
  detail?: string;
  highlight?: boolean;
};

export const event = {
  name: "Capital Governance Forum UAE",
  host: "IFS Copperleaf",
  eyebrow: "Invitation-only executive roundtable | Abu Dhabi, UAE",
  tagline:
    "From strategic ambition to investment decisions: Governing capital with confidence",
  date: "January 27, 2027",
  dateISO: "2027-01-27",
  /** Static so the page stays prerenderable (Cache Components forbids `new Date()` here). */
  copyrightYear: 2027,
  time: "09:00 – 12:30 GST (UTC+4)",
  duration: "3 hours",
  location: "Abu Dhabi, UAE",
  format: "In-person facilitated peer exchange",
  linkedInUrl: "https://linkedin.com",
  hashtags: [
    { label: "#IFSCopperleaf", slug: "ifscupperleaf" },
    { label: "#CapitalGovernance", slug: "capitalgovernance" },
    { label: "#AssetInvestmentPlanning", slug: "assetinvestmentplanning" },
  ],
  contact: {
    name: "Claire Mignot",
    email: "Claire.mignot@ifs.com",
    phone: "+65 8869 6737",
    phoneHref: "+6588696737",
    website: "Copperleaf.com",
    websiteHref: "https://copperleaf.com",
  },
  postEventNote:
    "All attendees receive a one-page executive post-event summary report, capturing shared perspectives, benchmark observations and practical next steps from the forum.",
} as const;

/**
 * Co-host slot. Set `enabled` to false to hide it in the header and footer,
 * or update `name` once the partnership is confirmed.
 */
export const partner = {
  enabled: true,
  label: "Co-Host",
  name: "Accenture",
  status: "TBC",
} as const;

export const navLinks = [
  { href: "#overview", label: "Overview" },
  { href: "#maturity", label: "Maturity Check" },
  { href: "#takeaways", label: "Key Takeaways" },
  { href: "#speakers", label: "Speakers" },
  { href: "#agenda", label: "Agenda" },
] as const;

export const takeaways = [
  {
    number: "01",
    title: "Strategic Alignment",
    body: "A clearer view of how capital planning practices connect strategy, value, risk and investment decisions.",
  },
  {
    number: "02",
    title: "Executive Peer Perspectives",
    body: "Perspectives from senior peers on common capital governance and planning challenges.",
  },
  {
    number: "03",
    title: "Individual Maturity Profile",
    body: "An individual capital planning maturity profile covering eight areas and an overall maturity stage.",
  },
  {
    number: "04",
    title: "Actionable Benchmarks",
    body: "Practical insights into what organisations one maturity stage ahead do differently.",
  },
] as const;

export const speakers: Speaker[] = [
  {
    id: "andy-sutherland",
    role: "Introduction",
    name: "Andy Sutherland",
    title: "EVP APJMEA · IFS Copperleaf",
    initials: "AS",
    image: "/andy-sutherland.jpeg",
    bio: "Andy brings over 30 years of leadership experience across the energy and technology sectors, with deep expertise in oil and gas, renewable energy and enterprise software. Throughout his career, he has led high-performing global teams, driving business growth and helping organisations improve asset performance through digital innovation. As EVP for APJMEA at IFS Copperleaf, Andy draws on his extensive regional experience to build strategic partnerships and help asset-intensive organisations navigate complex challenges and achieve long-term business value.",
  },
  {
    id: "dylan-behrmann",
    role: "Lead Speaker",
    name: "Dylan Behrmann",
    title: "Sales Director, Middle East · IFS Copperleaf",
    initials: "DB",
    image: "/dylan-behrmann.jpeg",
    bio: "Dylan brings extensive experience in enterprise technology and asset management, supporting organisations across the energy, petrochemical and mining sectors. Prior to joining IFS Copperleaf, he worked at Hitachi Energy, helping asset-intensive businesses address complex operational challenges through digital transformation. As Sales Director for the Middle East at IFS Copperleaf, Dylan focuses on building strategic customer partnerships and helping organisations optimise capital investments, improve asset performance and make more confident, data-driven decisions.",
  },
  {
    id: "brad-hocking",
    role: "Workshop Lead",
    name: "Brad Hocking",
    title: "Director Consulting Delivery, APJMEA · IFS Copperleaf",
    initials: "BH",
    image: "/brad-hocking.jpeg",
    bio: "Brad brings over 13 years of experience in reliability engineering, systems engineering and asset management, with expertise spanning data analytics, financial management, risk management and software development. Throughout his career, he has helped organisations address complex asset challenges through practical, data-driven approaches. As Director of Consulting Delivery for APJMEA at IFS Copperleaf, Brad leads customer engagements across the region, helping organisations strengthen investment planning, optimise asset performance and deliver measurable business value.",
  },
];

export const agenda: AgendaItem[] = [
  {
    id: "registration",
    start: "09:00",
    end: "09:30",
    duration: "30 mins",
    title: "Registration and coffee",
  },
  {
    id: "welcome",
    start: "09:30",
    end: "09:40",
    duration: "10 mins",
    title: "Welcome and introductions",
    detail: "Andy Sutherland, IFS Copperleaf",
  },
  {
    id: "landscape",
    start: "09:40",
    end: "10:00",
    duration: "20 mins",
    title: "UAE investment landscape: Balancing ambition, risk and capital priorities",
    detail: "Guest Industry Speaker (TBC)",
  },
  {
    id: "governance",
    start: "10:00",
    end: "10:15",
    duration: "15 mins",
    title: "Strengthening capital governance: From strategy to execution",
    detail: "Dylan Behrmann, IFS Copperleaf",
  },
  {
    id: "prioritisation",
    start: "10:15",
    end: "10:35",
    duration: "20 mins",
    title: "Approaches to investment prioritisation and portfolio decisions",
    detail: "Brad Hocking, IFS Copperleaf",
  },
  {
    id: "networking",
    start: "10:35",
    end: "10:50",
    duration: "15 mins",
    title: "Networking break",
  },
  {
    id: "peer-discussion",
    start: "10:50",
    end: "11:10",
    duration: "20 mins",
    title: "Industry perspectives and peer discussion",
  },
  {
    id: "workshop",
    start: "11:10",
    end: "11:50",
    duration: "40 mins",
    title: "Interactive workshop: How mature is your capital planning?",
    detail: "Brad Hocking, IFS Copperleaf",
    highlight: true,
  },
  {
    id: "closing",
    start: "11:50",
    end: "12:00",
    duration: "10 mins",
    title: "Executive discussion, key takeaways and closing",
    detail: "Dylan Behrmann, IFS Copperleaf",
  },
];

export const sectors: Sector[] = [
  "Energy",
  "Water",
  "Transport",
  "Ports",
  "Oil & Gas",
  "Other",
];
