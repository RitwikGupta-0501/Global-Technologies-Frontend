export interface FeaturedLogo {
  id: string;
  name: string;
  logoPath: string;
  subtitle?: string;
}

export interface OemSupplier {
  id: string;
  name: string;
  products: string;
  tier: "Exclusive India Distributor" | "Authorized OEM Partner";
  logoPath?: string;
}

export interface EnterpriseClient {
  id: string;
  name: string;
  sector:
    | "Enterprise & IT"
    | "Defence & Government"
    | "Automotive & Industrial"
    | "BFSI & Consulting"
    | "Academic & Research"
    | "Retail & Media";
  logoPath?: string;
}

export const featuredOems: FeaturedLogo[] = [
  { id: "techsmith", name: "TechSmith", logoPath: "/logos/suppliers/techsmith.svg", subtitle: "Exclusive India Distributor" },
  { id: "jetbrains", name: "JetBrains", logoPath: "/logos/suppliers/jetbrains.svg" },
  { id: "docker", name: "Docker", logoPath: "/logos/suppliers/docker.svg" },
  { id: "intel", name: "Intel", logoPath: "/logos/suppliers/intel.svg" },
  { id: "teamviewer", name: "TeamViewer", logoPath: "/logos/suppliers/teamviewer.svg" },
  { id: "anydesk", name: "AnyDesk", logoPath: "/logos/suppliers/anydesk.svg" },
  { id: "nordlayer", name: "NordLayer", logoPath: "/logos/suppliers/nordlayer.svg" },
  { id: "smartbear", name: "SmartBear", logoPath: "/logos/suppliers/smartbear.svg" },
  { id: "devexpress", name: "DevExpress", logoPath: "/logos/suppliers/devexpress.svg" },
  { id: "sparx-systems", name: "Sparx Systems", logoPath: "/logos/suppliers/sparx-systems.svg" },
  { id: "parallels", name: "Parallels", logoPath: "/logos/suppliers/parallels.svg" },
  { id: "embarcadero", name: "Embarcadero", logoPath: "/logos/suppliers/embarcadero.svg" },
  { id: "altova", name: "Altova", logoPath: "/logos/suppliers/altova.svg" },
  { id: "axure", name: "Axure RP", logoPath: "/logos/suppliers/axure.svg" },
  { id: "articulate", name: "Articulate", logoPath: "/logos/suppliers/articulate.svg" },
  { id: "aspose", name: "Aspose", logoPath: "/logos/suppliers/aspose.svg" },
  { id: "madcap", name: "MadCap Software", logoPath: "/logos/suppliers/madcap.svg" },
  { id: "winrar", name: "WinRAR", logoPath: "/logos/suppliers/winrar.svg" },
];

export const allOemSuppliers: OemSupplier[] = [
  {
    id: "techsmith",
    name: "TechSmith",
    products: "Snagit, Camtasia",
    tier: "Exclusive India Distributor",
    logoPath: "/logos/suppliers/techsmith.svg",
  },
  {
    id: "nordlayer",
    name: "NordLayer",
    products: "Enterprise VPN & Zero Trust Network Access",
    tier: "Authorized OEM Partner",
    logoPath: "/logos/suppliers/nordlayer.svg",
  },
  {
    id: "sparx-systems",
    name: "Sparx Systems",
    products: "Enterprise Architect",
    tier: "Authorized OEM Partner",
    logoPath: "/logos/suppliers/sparx-systems.svg",
  },
  {
    id: "devexpress",
    name: "DevExpress",
    products: ".NET, Blazor, JavaScript & Reporting UI Suites",
    tier: "Authorized OEM Partner",
    logoPath: "/logos/suppliers/devexpress.svg",
  },
  {
    id: "smartbear",
    name: "SmartBear",
    products: "SoapUI, TestComplete, TestExecute & API Tools",
    tier: "Authorized OEM Partner",
    logoPath: "/logos/suppliers/smartbear.svg",
  },
  {
    id: "madcap",
    name: "MadCap Software",
    products: "Flare, MadPak & Technical Authoring Suite",
    tier: "Authorized OEM Partner",
    logoPath: "/logos/suppliers/madcap.svg",
  },
  {
    id: "intel",
    name: "Intel",
    products: "Compilers, Parallel Studio, VTune Profiler",
    tier: "Authorized OEM Partner",
    logoPath: "/logos/suppliers/intel.svg",
  },
  {
    id: "editplus",
    name: "EditPlus",
    products: "Code & Text Editor Commercial Licenses",
    tier: "Authorized OEM Partner",
  },
  {
    id: "teamviewer",
    name: "TeamViewer",
    products: "All Commercial & Enterprise Editions",
    tier: "Authorized OEM Partner",
    logoPath: "/logos/suppliers/teamviewer.svg",
  },
  {
    id: "winrar",
    name: "WinRAR",
    products: "Enterprise Compression & Archiving Licenses",
    tier: "Authorized OEM Partner",
    logoPath: "/logos/suppliers/winrar.svg",
  },
  {
    id: "lispworks",
    name: "LispWorks",
    products: "Common Lisp IDE & Enterprise Runtime",
    tier: "Authorized OEM Partner",
  },
  {
    id: "allround-automations",
    name: "Allround Automations",
    products: "PL/SQL Developer",
    tier: "Authorized OEM Partner",
  },
  {
    id: "activestate",
    name: "ActiveState",
    products: "ActivePerl, Komodo & Language Runtimes",
    tier: "Authorized OEM Partner",
  },
  {
    id: "anydesk",
    name: "AnyDesk",
    products: "Enterprise Remote Desktop & Support",
    tier: "Authorized OEM Partner",
    logoPath: "/logos/suppliers/anydesk.svg",
  },
  {
    id: "solid-documents",
    name: "Solid Documents",
    products: "Solid Converter & PDF Reconstruction Tools",
    tier: "Authorized OEM Partner",
  },
  {
    id: "altova",
    name: "Altova",
    products: "XMLSpy, MissionKit & Data Integration",
    tier: "Authorized OEM Partner",
    logoPath: "/logos/suppliers/altova.svg",
  },
  {
    id: "axure",
    name: "Axure RP Pro",
    products: "UX Wireframing & Interactive Prototyping",
    tier: "Authorized OEM Partner",
    logoPath: "/logos/suppliers/axure.svg",
  },
  {
    id: "embarcadero",
    name: "Embarcadero",
    products: "RAD Studio, Delphi, C++Builder (All Products)",
    tier: "Authorized OEM Partner",
    logoPath: "/logos/suppliers/embarcadero.svg",
  },
  {
    id: "webworks",
    name: "WebWorks",
    products: "ePublisher Documentation Platform",
    tier: "Authorized OEM Partner",
  },
  {
    id: "softwarefx",
    name: "SoftwareFX",
    products: "ChartFX & Data Visualization Components",
    tier: "Authorized OEM Partner",
  },
  {
    id: "terminalworks",
    name: "TerminalWorks",
    products: "TSPrint, TSScan & Remote Printing Solutions",
    tier: "Authorized OEM Partner",
  },
  {
    id: "jetbrains",
    name: "JetBrains",
    products: "IntelliJ IDEA, ReSharper & All Products Pack",
    tier: "Authorized OEM Partner",
    logoPath: "/logos/suppliers/jetbrains.svg",
  },
  {
    id: "parallels",
    name: "Parallels",
    products: "Remote Application Server (RAS), Desktop & Server",
    tier: "Authorized OEM Partner",
    logoPath: "/logos/suppliers/parallels.svg",
  },
  {
    id: "oxygenxml",
    name: "Oxygen XML",
    products: "XML Editor, Author & Developer Suites",
    tier: "Authorized OEM Partner",
  },
  {
    id: "activepdf",
    name: "ActivePDF",
    products: "Enterprise PDF Automation & Server SDKs",
    tier: "Authorized OEM Partner",
  },
  {
    id: "accusoft",
    name: "Accusoft",
    products: "Imaging, Document Viewing & Barcode SDKs",
    tier: "Authorized OEM Partner",
  },
  {
    id: "articulate",
    name: "Articulate",
    products: "Articulate 360 & Storyline eLearning Suites",
    tier: "Authorized OEM Partner",
    logoPath: "/logos/suppliers/articulate.svg",
  },
  {
    id: "datawatch",
    name: "Datawatch",
    products: "Monarch Data Preparation & Report Mining",
    tier: "Authorized OEM Partner",
  },
  {
    id: "nevron",
    name: "Nevron",
    products: ".NET Vision, Chart & Diagramming Controls",
    tier: "Authorized OEM Partner",
  },
  {
    id: "pkware",
    name: "PKWARE",
    products: "PKZIP / SecureZIP Enterprise Encryption",
    tier: "Authorized OEM Partner",
  },
  {
    id: "dtsearch",
    name: "dtSearch",
    products: "Enterprise Text Retrieval & Search Engine",
    tier: "Authorized OEM Partner",
  },
  {
    id: "ispring",
    name: "iSpring",
    products: "iSpring Suite & Rapid eLearning Authoring",
    tier: "Authorized OEM Partner",
  },
  {
    id: "matfor",
    name: "MatFor",
    products: "Scientific & Numerical Visualization Libraries",
    tier: "Authorized OEM Partner",
  },
  {
    id: "microquill",
    name: "MicroQuill",
    products: "SmartHeap Memory Management & Performance Tools",
    tier: "Authorized OEM Partner",
  },
  {
    id: "sourceinsight",
    name: "Source Insight",
    products: "Program Editor & Code Browser",
    tier: "Authorized OEM Partner",
  },
  {
    id: "spreadsheetgear",
    name: "SpreadsheetGear",
    products: ".NET Excel Reporting & Calculation Engine",
    tier: "Authorized OEM Partner",
  },
  {
    id: "n-software",
    name: "/n software",
    products: "IPWorks Security, EDI & Protocol Components",
    tier: "Authorized OEM Partner",
  },
  {
    id: "cdata",
    name: "CData",
    products: "Enterprise Data Connectivity & Drivers",
    tier: "Authorized OEM Partner",
  },
  {
    id: "aspose",
    name: "Aspose",
    products: "File Format APIs for .NET, Java & Cloud",
    tier: "Authorized OEM Partner",
    logoPath: "/logos/suppliers/aspose.svg",
  },
  {
    id: "docker",
    name: "Docker",
    products: "Docker Business, Team & Enterprise Subscriptions",
    tier: "Authorized OEM Partner",
    logoPath: "/logos/suppliers/docker.svg",
  },
  {
    id: "grapecity",
    name: "GrapeCity",
    products: "ActiveReports, Spread & ComponentOne Suites",
    tier: "Authorized OEM Partner",
  },
];

export const enterpriseClients: EnterpriseClient[] = [
  { id: "siemens", name: "Siemens Industry Software (I) Pvt. Ltd.", sector: "Enterprise & IT", logoPath: "/logos/clients/siemens.svg" },
  { id: "philips", name: "Philips India", sector: "Enterprise & IT", logoPath: "/logos/clients/philips.svg" },
  { id: "samsung-rd", name: "Samsung R&D", sector: "Enterprise & IT", logoPath: "/logos/clients/samsung.svg" },
  { id: "lt-infotech", name: "L&T Infotech", sector: "Enterprise & IT", logoPath: "/logos/clients/lt-infotech.svg" },
  { id: "lt-emsys", name: "L&T Emsys", sector: "Enterprise & IT" },
  { id: "infosys", name: "Infosys", sector: "Enterprise & IT", logoPath: "/logos/clients/infosys.svg" },
  { id: "wipro", name: "Wipro", sector: "Enterprise & IT", logoPath: "/logos/clients/wipro.svg" },
  { id: "ge-india", name: "GE India", sector: "Automotive & Industrial" },
  { id: "honeywell", name: "Honeywell Technology Solutions", sector: "Enterprise & IT", logoPath: "/logos/clients/honeywell.svg" },
  { id: "niit", name: "NIIT", sector: "Academic & Research" },
  { id: "ministry-of-defence", name: "Ministry of Defence", sector: "Defence & Government", logoPath: "/logos/clients/ministry-of-defence.svg" },
  { id: "bits-pilani", name: "BITS, Pilani", sector: "Academic & Research" },
  { id: "fidelity", name: "Fidelity", sector: "BFSI & Consulting" },
  { id: "airbus", name: "Airbus", sector: "Automotive & Industrial", logoPath: "/logos/clients/airbus.svg" },
  { id: "dmart", name: "D-Mart", sector: "Retail & Media" },
  { id: "hettich", name: "Hettich", sector: "Automotive & Industrial" },
  { id: "mahindra", name: "Mahindra & Mahindra", sector: "Automotive & Industrial", logoPath: "/logos/clients/mahindra.svg" },
  { id: "kpmg", name: "KPMG", sector: "BFSI & Consulting", logoPath: "/logos/clients/kpmg.svg" },
  { id: "department-of-space", name: "Department of Space", sector: "Defence & Government", logoPath: "/logos/clients/department-of-space.svg" },
  { id: "department-of-education", name: "Department of Education", sector: "Defence & Government" },
  { id: "apssdc", name: "APSSDC", sector: "Defence & Government" },
  { id: "daimlerchrysler", name: "DaimlerChrysler", sector: "Automotive & Industrial" },
  { id: "discovery-india", name: "Discovery India", sector: "Retail & Media" },
  { id: "deloitte", name: "Deloitte", sector: "BFSI & Consulting", logoPath: "/logos/clients/deloitte.svg" },
  { id: "bbmp-bangalore", name: "BBMP, Bangalore", sector: "Defence & Government" },
  { id: "hindustan-petroleum", name: "Hindustan Petroleum", sector: "Automotive & Industrial" },
  { id: "hewlett-packard", name: "Hewlett Packard", sector: "Enterprise & IT", logoPath: "/logos/clients/hp.svg" },
  { id: "samsung-india", name: "Samsung India", sector: "Enterprise & IT" },
  { id: "allianz-cornhill", name: "Allianz Cornhill", sector: "BFSI & Consulting" },
  { id: "citibank", name: "Citibank", sector: "BFSI & Consulting", logoPath: "/logos/clients/citibank.svg" },
  { id: "mastercard", name: "Mastercard", sector: "BFSI & Consulting", logoPath: "/logos/clients/mastercard.svg" },
  { id: "morgan-stanley", name: "Morgan Stanley", sector: "BFSI & Consulting", logoPath: "/logos/clients/morgan-stanley.svg" },
  { id: "iit-mumbai", name: "IIT, Mumbai", sector: "Academic & Research", logoPath: "/logos/clients/iit-mumbai.svg" },
  { id: "kia-motors", name: "KIA Motors", sector: "Automotive & Industrial", logoPath: "/logos/clients/kia.svg" },
  { id: "hyundai-motors", name: "Hyundai Motors India", sector: "Automotive & Industrial", logoPath: "/logos/clients/hyundai.svg" },
];

// Balanced 5-wave ordering (4 slots per wave) for aspect-ratio harmony & sector diversity
const FEATURED_CLIENT_ORDER = [
  // Wave 1 — Flagship Enterprise & Defence
  "infosys",
  "airbus",
  "siemens",
  "ministry-of-defence",
  // Wave 2 — Global Tech & Advisory
  "samsung-rd",
  "deloitte",
  "philips",
  "kpmg",
  // Wave 3 — Aerospace, BFSI & Space
  "honeywell",
  "citibank",
  "morgan-stanley",
  "department-of-space",
  // Wave 4 — Automotive & Engineering (all wide horizontal wordmarks)
  "hyundai-motors",
  "lt-infotech",
  "mahindra",
  "kia-motors",
  // Wave 5 — Iconic Emblems & Institutions (all compact square/rounded marks)
  "iit-mumbai",
  "wipro",
  "hewlett-packard",
  "mastercard",
];

export const featuredClients: FeaturedLogo[] = FEATURED_CLIENT_ORDER.map((id) =>
  enterpriseClients.find((c) => c.id === id)
)
  .filter((c): c is EnterpriseClient & { logoPath: string } =>
    Boolean(c && c.logoPath)
  )
  .map((c) => ({
    id: c.id,
    name: c.name,
    logoPath: c.logoPath,
  }));
