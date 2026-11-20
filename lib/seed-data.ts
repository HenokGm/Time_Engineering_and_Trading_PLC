import { 
  BrandingSettings, 
  Product, 
  Category, 
  HomePageSection, 
  CMSPage, 
  BlogPost, 
  MenuItem, 
  User, 
  ActivityLog, 
  Inquiry,
  CompanyLocation,
  TeamMember
} from './types';

export const initialBranding: BrandingSettings = {
  companyName: "Time Engineering and Trading PLC",
  tagline: "Industrial Electrical Systems, Heavy Machinery & Engineering Trading Solutions",
  logoPrimary: "/images/logo.png",
  logoSecondary: "/images/logo.png",
  favicon: "/images/logo.png",
  primaryColor: "#FA8D00",       // Clock Gear Orange
  primaryHover: "#DD6800",       // Darker Orange Hover
  secondaryColor: "#1E293B",     // Industrial Slate Charcoal
  accentColor: "#F59E0B",        // Warm Amber Gold Accent
  backgroundColor: "#FFFFFF",    // Pure White
  surfaceColor: "#FFFFFF",
  textPrimary: "#0F172A",        // Deep Charcoal Headings
  textSecondary: "#475569",      // Slate body text
  fontHeading: "Inter, Poppins, sans-serif",
  fontBody: "Inter, sans-serif",
  borderRadius: 12,              // 12px rounded corners
  buttonStyle: "filled",
  headerStyle: "sticky",
  footerStyle: "mega",
  socialLinks: [
    { platform: "LinkedIn", url: "https://linkedin.com/company/time-engineering-trading", icon: "Linkedin" },
    { platform: "Facebook", url: "https://facebook.com/timeengineeringtrading", icon: "Facebook" },
    { platform: "Telegram", url: "https://t.me/timeengineering", icon: "Send" },
    { platform: "Twitter", url: "https://twitter.com/timeengineering", icon: "Twitter" },
  ],
  contactInfo: {
    phone: "+251 114 424570",
    email: "info@timeengineeringplc.com",
    whatsapp: "+251911234567",
    address: "Ethio-China Friendship Road, Meskel Flower Area, Commercial Center 3rd Floor, Addis Ababa, Ethiopia",
    mapEmbedUrl: "https://www.openstreetmap.org/export/embed.html?bbox=38.7575%2C8.9922%2C38.7775%2C9.0122&layer=mapnik&marker=9.0022%2C38.7675",
    latitude: 9.0022,
    longitude: 38.7675,
  },
  businessHours: "Monday - Friday: 08:00 AM - 05:30 PM | Saturday: 08:30 AM - 01:00 PM",
  currency: "ETB",
  currencySymbol: "Br",
  taxRate: 15.0,
  taxInclusive: false,
  defaultLanguage: "en",
  maintenanceMode: false,
  maintenanceMessage: "Time Engineering and Trading portal is undergoing scheduled maintenance.",
};

export const initialCategories: Category[] = [
  {
    id: "cat-magnet-wire",
    name: "Magnet & Winding Wire",
    slug: "magnet-winding-wire",
    description: "High-thermal class enameled copper and aluminum magnet wires for electric motors, transformers, relays, and coils.",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80",
    icon: "Zap",
    parentId: null,
    order: 1,
    featured: true,
    displayMode: "grid",
    seo: {
      metaTitle: "Enameled Magnet & Motor Winding Copper Wire | VoltPulse",
      metaDescription: "Class 180C, 200C, and 220C enameled copper magnet wire spools and drums. IEC 60317 & NEMA MW 35 compliant.",
      keywords: ["magnet wire", "enameled copper wire", "motor winding wire", "Class H wire", "copper coil"],
    },
  },
  {
    id: "cat-submersible-wire",
    name: "Submersible Motor Wire",
    slug: "submersible-motor-wire",
    description: "Water-impermeable insulated winding wire engineered specifically for deep-well submersible pump motors.",
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80",
    icon: "Droplets",
    parentId: "cat-magnet-wire",
    order: 2,
    featured: true,
    displayMode: "table",
    seo: {
      metaTitle: "Submersible Pump Motor Winding Wire | VoltPulse",
      metaDescription: "Polypropylene and polyamide dual insulated winding wires for submersible pumps and motors.",
    },
  },
  {
    id: "cat-power-cables",
    name: "Power & Industrial Cables",
    slug: "power-industrial-cables",
    description: "Low-voltage and medium-voltage armored XLPE power cables, trailing cables, and rubber flexible cables.",
    image: "https://images.unsplash.com/photo-1544724569-5f546fd6f2b5?auto=format&fit=crop&w=800&q=80",
    icon: "Cable",
    parentId: null,
    order: 3,
    featured: true,
    displayMode: "detailed",
    seo: {
      metaTitle: "Low & Medium Voltage XLPE Armored Power Cables",
      metaDescription: "Heavy-duty 0.6/1kV and 11kV steel wire armored multi-core copper power cables for industrial plants.",
    },
  },
  {
    id: "cat-transformers",
    name: "Transformers & Substations",
    slug: "transformers-substations",
    description: "Oil-immersed step-down power transformers, cast resin dry-type transformers, and pad-mounted substations.",
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80",
    icon: "Layers",
    parentId: null,
    order: 4,
    featured: true,
    displayMode: "grid",
    seo: {
      metaTitle: "Industrial Distribution & Dry-Type Transformers",
      metaDescription: "100kVA to 5000kVA step-down distribution transformers for factories and electrical substations.",
    },
  },
  {
    id: "cat-electric-motors",
    name: "Electric Motors & Drives",
    slug: "electric-motors-drives",
    description: "High-efficiency IE3 and IE4 three-phase induction squirrel cage motors, explosion-proof motors, and VFDs.",
    image: "https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=800&q=80",
    icon: "Cpu",
    parentId: null,
    order: 5,
    featured: true,
    displayMode: "grid",
    seo: {
      metaTitle: "Three-Phase Induction Motors IE3 / IE4 | VoltPulse",
      metaDescription: "Cast iron heavy duty electric induction motors from 0.75kW up to 315kW.",
    },
  },
  {
    id: "cat-switchgear",
    name: "Switchgear & Distribution Panels",
    slug: "switchgear-distribution",
    description: "Air Circuit Breakers (ACB), Molded Case Breakers (MCCB), copper busbars, and motor control centers (MCC).",
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80",
    icon: "ShieldAlert",
    parentId: null,
    order: 6,
    featured: true,
    displayMode: "table",
    seo: {
      metaTitle: "Industrial Switchgear & Low Voltage Air Circuit Breakers",
      metaDescription: "630A to 4000A ACBs, MCCBs, and custom copper busbar systems for power distribution.",
    },
  },
  {
    id: "cat-tools-instruments",
    name: "Testing Instruments & Winding Tools",
    slug: "testing-tools",
    description: "Digital insulation resistance testers, winding resistance meters, automatic coil winders, and pullers.",
    image: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=800&q=80",
    icon: "Wrench",
    parentId: null,
    order: 7,
    featured: false,
    displayMode: "grid",
    seo: {
      metaTitle: "High-Voltage Insulation Megohmmeters & Coil Winding Equipment",
      metaDescription: "Precision electrical workshop diagnostic instruments, automated stator coil winding machines.",
    },
  },
];

export const initialProducts: Product[] = [
  {
    id: "prod-dualcoat-magnet-wire",
    name: "Class H 180°C Dual-Coat Enameled Copper Magnet Wire",
    sku: "VP-MW-180-CU",
    slug: "class-h-180c-dual-coat-enameled-copper-magnet-wire",
    shortDescription: "Modified polyester base-coat with polyamide-imide top-coat for high-speed motor winding and heavy-duty transformers.",
    longDescription: `<h3>Engineered for High-Stress Electromagnetic Windings</h3>
<p>The VoltPulse Class H (180°C) Dual-Coated Enameled Copper Wire is manufactured with 99.99% oxygen-free electrolytic grade copper (Cu-ETP/OFE). It features a two-tier insulation jacket consisting of a modified THEIC polyester/polyesterimide base coat bonded to an ultra-tough Polyamide-imide (PAI) outer enamel.</p>
<h4>Key Operational Highlights:</h4>
<ul>
  <li><strong>Exceptional Heat Shock Resistance:</strong> Resists crazing and cracking during high-temperature baking and varnishing up to 200°C.</li>
  <li><strong>High Dielectric Breakdown:</strong> Breakdown voltage exceeds 8.5 kV at room temperature, conforming with IEC 60317-13.</li>
  <li><strong>Superior Windability:</strong> Ultra-low surface friction coefficient (0.04-0.06) prevents scuffing in automated multi-axis CNC high-speed winding machines.</li>
  <li><strong>Refrigerant & Solvent Resistant:</strong> Chemically inert against modern synthetic ester oils and standard transformer cooling oils.</li>
</ul>`,
    images: [
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1544724569-5f546fd6f2b5?auto=format&fit=crop&w=1000&q=80",
    ],
    categoryId: "cat-magnet-wire",
    categoryName: "Magnet & Winding Wire",
    secondaryCategoryIds: ["cat-electric-motors", "cat-transformers"],
    tags: ["copper wire", "magnet wire", "enameled wire", "Class H", "IEC 60317-13", "NEMA MW 35-C"],
    brand: "VoltPulse CopperTech",
    attributes: {
      "Conductor Material": "Electrolytic Grade Copper (Cu ≥ 99.99%)",
      "Insulation Type": "THEIC Polyester Base + Polyamide-imide Overcoat",
      "Thermal Class": "Class H (180°C continuous / 200°C peak)",
      "Standards Compliance": "IEC 60317-13, NEMA MW 35-C, JIS C3202",
      "Breakdown Voltage": "> 8,500 Volts (Grade 2)",
      "Elongation at Break": "> 34%",
      "Available Gauges": "14 AWG to 34 AWG (0.16mm to 2.00mm)",
      "Packaging Standard": "PT-25, DIN 250, DIN 355 Spools & 150kg Drums",
    },
    variants: [
      { id: "v-18awg", name: "18 AWG (1.024 mm) - 20kg Spool", sku: "VP-MW-18AWG-20K", price: 245.00, stock: 150, attributes: { "Wire Gauge": "18 AWG (1.02 mm)", "Spool Weight": "20 kg" } },
      { id: "v-20awg", name: "20 AWG (0.812 mm) - 20kg Spool", sku: "VP-MW-20AWG-20K", price: 252.00, stock: 120, attributes: { "Wire Gauge": "20 AWG (0.81 mm)", "Spool Weight": "20 kg" } },
      { id: "v-22awg", name: "22 AWG (0.644 mm) - 15kg Spool", sku: "VP-MW-22AWG-15K", price: 198.00, stock: 95, attributes: { "Wire Gauge": "22 AWG (0.64 mm)", "Spool Weight": "15 kg" } },
      { id: "v-24awg", name: "24 AWG (0.511 mm) - 10kg Spool", sku: "VP-MW-24AWG-10K", price: 139.00, stock: 80, attributes: { "Wire Gauge": "24 AWG (0.51 mm)", "Spool Weight": "10 kg" } },
    ],
    pricing: {
      basePrice: 245.00,
      pricePerUnit: "per spool (20kg)",
      tierPricing: [
        { minQty: 1, price: 245.00 },
        { minQty: 5, price: 230.00 },
        { minQty: 20, price: 215.00 },
        { minQty: 50, price: 198.00 },
      ],
      moq: 1,
    },
    stock: 445,
    leadTime: "Immediate Dispatch (Same Day for in-stock spools)",
    isRfqOnly: false,
    relatedProductIds: ["prod-submersible-pump-wire", "prod-precision-coil-winder", "prod-digital-megohmmeter-5kv"],
    documents: [
      { title: "Technical Datasheet - Class H Enameled Copper Wire.pdf", fileUrl: "/docs/datasheet-class-h-wire.pdf", size: "1.4 MB", type: "PDF" },
      { title: "RoHS & REACH Material Compliance Certificate.pdf", fileUrl: "/docs/rohs-reach-certificate.pdf", size: "640 KB", type: "PDF" },
      { title: "Wire Gauge AWG to mm Conversion Chart.pdf", fileUrl: "/docs/awg-to-metric-chart.pdf", size: "820 KB", type: "PDF" },
    ],
    seo: {
      metaTitle: "Class H 180°C Enameled Copper Magnet Wire (18-24 AWG) | VoltPulse",
      metaDescription: "Dual-coated polyester/polyamide-imide enameled copper winding wire for electric motors and transformers. Bulk spools in stock.",
      keywords: ["magnet wire", "enameled copper wire", "18 awg copper wire", "class h winding wire"],
    },
    status: "published",
    badge: "Best Seller",
    showPrice: true,
    cardStyle: "detailed",
    featured: true,
    isNewArrival: true,
  },
  {
    id: "prod-submersible-pump-wire",
    name: "Submersible Motor Polypropylene Winding Wire (Water-Proof)",
    sku: "VP-SUB-PP-100",
    slug: "submersible-motor-polypropylene-winding-wire",
    shortDescription: "Solid copper conductor with dual-layer extruded Polypropylene (PP) and Polyamide (Nylon) protective sheath for underwater deep-well motors.",
    longDescription: `<h3>Formulated Specifically for Wet Stator Submersible Well Pumps</h3>
<p>Unlike standard enameled magnet wire, submersible motor winding wire is permanently submerged in water inside wet-winding electric pump stators. VoltPulse submersible winding wire uses electrolytic solid copper conductor coated with an inner high-dielectric polypropylene jacket and an outer abrasion-resistant polyamide nylon skin.</p>
<h4>Technical Highlights:</h4>
<ul>
  <li>Continuous operation in hydrostatic water pressures exceeding 4.0 MPa (40 bar).</li>
  <li>Insulation resistance in room temperature water > 10,000 MΩ·km.</li>
  <li>Resistant to sandy, saline, and slightly acidic deep groundwater conditions.</li>
</ul>`,
    images: [
      "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1000&q=80",
    ],
    categoryId: "cat-submersible-wire",
    categoryName: "Submersible Motor Wire",
    secondaryCategoryIds: ["cat-magnet-wire"],
    tags: ["submersible wire", "pump winding", "polypropylene wire", "deep well wire", "nylon sheath"],
    brand: "VoltPulse HydroShield",
    attributes: {
      "Conductor Type": "Single Solid Soft Drawn Bare Copper (99.95%)",
      "Primary Insulation": "Special Grade Extruded Polypropylene (PP)",
      "Jacketing Overcoat": "Mechanically Tough Polyamide (Nylon 6/6)",
      "Working Temperature": "-40°C to +90°C in water immersion",
      "Test Voltage in Water": "3,000V AC for 5 minutes without breakdown",
      "Water Pressure Rating": "Up to 50 kg/cm² (500 meters immersion)",
      "Wire Diameters": "0.8 mm up to 3.0 mm",
    },
    variants: [
      { id: "v-sub-10mm", name: "1.0 mm Conductor - 1,000m Drum", sku: "VP-SUB-10MM-1K", price: 310.00, stock: 45, attributes: { "Conductor OD": "1.0 mm", "Length": "1000 meters" } },
      { id: "v-sub-14mm", name: "1.4 mm Conductor - 1,000m Drum", sku: "VP-SUB-14MM-1K", price: 540.00, stock: 38, attributes: { "Conductor OD": "1.4 mm", "Length": "1000 meters" } },
      { id: "v-sub-18mm", name: "1.8 mm Conductor - 500m Drum", sku: "VP-SUB-18MM-500", price: 475.00, stock: 26, attributes: { "Conductor OD": "1.8 mm", "Length": "500 meters" } },
    ],
    pricing: {
      basePrice: 310.00,
      pricePerUnit: "per drum (1,000m)",
      tierPricing: [
        { minQty: 1, price: 310.00 },
        { minQty: 5, price: 290.00 },
        { minQty: 10, price: 275.00 },
      ],
      moq: 1,
    },
    stock: 109,
    leadTime: "1-2 Business Days",
    isRfqOnly: false,
    relatedProductIds: ["prod-dualcoat-magnet-wire", "prod-digital-megohmmeter-5kv"],
    documents: [
      { title: "Submersible Pump Winding Wire Specification.pdf", fileUrl: "/docs/submersible-wire-spec.pdf", size: "1.1 MB", type: "PDF" },
    ],
    seo: {
      metaTitle: "Submersible Pump Motor Winding Wire (PP/Nylon) | VoltPulse",
      metaDescription: "Dual layer water-proof submersible motor winding wire for deep-well bore pumps. 1.0mm - 2.5mm diameters in stock.",
    },
    status: "published",
    badge: "Specialized",
    showPrice: true,
    cardStyle: "detailed",
    featured: true,
  },
  {
    id: "prod-xlpe-armored-cable-4core",
    name: "0.6/1kV 4-Core Copper XLPE SWA Armored Industrial Power Cable",
    sku: "VP-CBL-XLPE-4C",
    slug: "0-6-1kv-4-core-copper-xlpe-swa-armored-industrial-power-cable",
    shortDescription: "Multi-strand class 2 plain annealed copper, cross-linked polyethylene (XLPE) insulation, extruded PVC bedding, Steel Wire Armor (SWA), and PVC outer sheath.",
    longDescription: `<h3>Heavy-Duty Mains Power Distribution for Industrial Plants</h3>
<p>VoltPulse 0.6/1kV XLPE/SWA/PVC armored power cables are engineered for harsh industrial installations, direct underground burial, cable duct networks, and power station feeds.</p>
<h4>Construction Details:</h4>
<ul>
  <li><strong>Conductors:</strong> High-conductivity stranded circular or shaped plain annealed copper (Class 2, BS EN 60228).</li>
  <li><strong>Insulation:</strong> Cross-Linked Polyethylene (XLPE) rated for 90°C continuous maximum conductor temperature and 250°C short-circuit thermal limit.</li>
  <li><strong>Bedding & Armor:</strong> Extruded PVC bedding wrapped with galvanized high-tensile Steel Wire Armor (SWA) providing superior mechanical crushing protection.</li>
  <li><strong>Outer Sheath:</strong> UV-stabilized, flame-retardant Black PVC compliant with IEC 60332-1-2.</li>
</ul>`,
    images: [
      "https://images.unsplash.com/photo-1544724569-5f546fd6f2b5?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80",
    ],
    categoryId: "cat-power-cables",
    categoryName: "Power & Industrial Cables",
    secondaryCategoryIds: ["cat-switchgear"],
    tags: ["power cable", "XLPE cable", "armored cable", "SWA cable", "4 core cable", "BS 5467", "IEC 60502-1"],
    brand: "VoltPulse PowerLine",
    attributes: {
      "Voltage Rating": "0.6/1.0 kV (U0/U)",
      "Standard Compliance": "BS 5467, IEC 60502-1, BS EN 60228",
      "Core Configuration": "4 Cores (Brown, Black, Grey, Blue / Yellow-Green)",
      "Armor Type": "Galvanized Steel Wire Armor (SWA)",
      "Maximum Conductor Temp": "90°C Normal / 250°C Short-Circuit",
      "Flame Retardancy": "IEC 60332-1-2 Single Cable Flame Propagation",
      "Min Bending Radius": "8 x Cable Overall Diameter",
    },
    variants: [
      { id: "v-4x25", name: "4 x 25 mm² - Cut to Length (per Meter)", sku: "VP-4X25-M", price: 18.50, stock: 2400, attributes: { "Conductor Size": "4 x 25 mm²", "Current Rating": "127 A" } },
      { id: "v-4x50", name: "4 x 50 mm² - Cut to Length (per Meter)", sku: "VP-4X50-M", price: 34.20, stock: 1850, attributes: { "Conductor Size": "4 x 50 mm²", "Current Rating": "192 A" } },
      { id: "v-4x95", name: "4 x 95 mm² - Cut to Length (per Meter)", sku: "VP-4X95-M", price: 62.80, stock: 1200, attributes: { "Conductor Size": "4 x 95 mm²", "Current Rating": "298 A" } },
      { id: "v-4x185", name: "4 x 185 mm² - Cut to Length (per Meter)", sku: "VP-4X185-M", price: 119.50, stock: 800, attributes: { "Conductor Size": "4 x 185 mm²", "Current Rating": "441 A" } },
    ],
    pricing: {
      basePrice: 18.50,
      pricePerUnit: "per meter",
      tierPricing: [
        { minQty: 50, price: 18.50 },
        { minQty: 200, price: 17.20 },
        { minQty: 500, price: 15.90 },
        { minQty: 1000, price: 14.80 },
      ],
      moq: 50,
    },
    stock: 6250,
    leadTime: "Cut and reeled in 24 hours. Custom drum shipment ready in 3 days.",
    isRfqOnly: false,
    relatedProductIds: ["prod-switchgear-acb-3200a", "prod-dry-type-transformer-1000kva", "prod-copper-busbar-etp"],
    documents: [
      { title: "BS 5467 4-Core XLPE SWA Cable Catalog.pdf", fileUrl: "/docs/xlpe-swa-cable-datasheet.pdf", size: "2.3 MB", type: "PDF" },
      { title: "Cable Current-Carrying Capacities & Voltage Drop Table.pdf", fileUrl: "/docs/cable-current-ratings.pdf", size: "910 KB", type: "PDF" },
    ],
    seo: {
      metaTitle: "4-Core Copper XLPE SWA Armored Power Cable 0.6/1kV | VoltPulse",
      metaDescription: "Factory direct BS 5467 & IEC 60502-1 armored copper power cables. Cut to length from 25mm2 to 185mm2.",
    },
    status: "published",
    badge: "Hot",
    showPrice: true,
    cardStyle: "detailed",
    featured: true,
  },
  {
    id: "prod-dry-type-transformer-1000kva",
    sku: "VP-XFMR-1000",
    name: "1000 kVA 11kV/415V Cast Resin Dry-Type Distribution Transformer",
    slug: "1000-kva-11kv-415v-cast-resin-dry-type-transformer",
    shortDescription: "Non-flammable, self-extinguishing vacuum cast coil dry-type step-down transformer for indoor industrial substations, commercial towers, and data centers.",
    longDescription: `<h3>High Safety & Zero Maintenance Substation Power Transformation</h3>
<p>The VoltPulse 1000 kVA Cast Resin Dry-Type Transformer eliminates fire and oil leak risks inherent in traditional fluid-filled transformers. Cast under vacuum with high-grade epoxy resin and quartz powder filler, the high-voltage coils are permanently hermetic and impervious to moisture and atmospheric corrosion.</p>
<h4>Engineering Attributes:</h4>
<ul>
  <li><strong>Core Construction:</strong> Grain-oriented silicon electrical steel laminations step-lap stacked for ultra-low no-load core losses.</li>
  <li><strong>HV Windings:</strong> Vacuum cast epoxy with Class F (155°C) thermal endurance.</li>
  <li><strong>LV Windings:</strong> High-purity electrolytic copper foil wound with pre-preg insulation for maximum short-circuit dynamic withstand capability.</li>
  <li><strong>Protection & Accessories:</strong> PT100 temperature sensors embedded in every phase, microcomputer temperature controller, and IP21/IP31 protective steel enclosure.</li>
</ul>`,
    images: [
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=1000&q=80",
    ],
    categoryId: "cat-transformers",
    categoryName: "Transformers & Substations",
    secondaryCategoryIds: ["cat-switchgear"],
    tags: ["transformer", "1000 kVA", "dry-type transformer", "cast resin", "11kV transformer", "substation"],
    brand: "VoltPulse PowerGrid",
    attributes: {
      "Rated Capacity": "1000 kVA (AN) / 1300 kVA (AF with forced fans)",
      "High Voltage (Primary)": "11,000 Volts (11 kV) ±2x2.5% Off-circuit tapping",
      "Low Voltage (Secondary)": "415 / 240 Volts (3 Phase 4 Wire)",
      "Vector Group": "Dyn11",
      "Cooling Method": "AN (Natural Air) / AF (Forced Air optional)",
      "Insulation Class": "Class F (Temperature Rise 100K)",
      "Standards": "IEC 60076-11, IEEE C57.12.01, EN 50588-1 (EcoDesign Tier 2)",
      "Enclosure Protection": "IP21 Indoor Steel Casing with Interlocked Doors",
    },
    variants: [
      { id: "v-trans-1000-ip20", name: "1000 kVA IP20 Standard Enclosure", sku: "VP-XFMR-1000-IP20", price: 28500.00, stock: 4, attributes: { "Enclosure": "IP20 Indoor", "Cooling": "AN Natural Air" } },
      { id: "v-trans-1000-ip31", name: "1000 kVA IP31 Weatherproof with Forced Cooling Fans", sku: "VP-XFMR-1000-IP31-AF", price: 32400.00, stock: 2, attributes: { "Enclosure": "IP31 Enhanced", "Cooling": "AF Forced Cooling Fans (+30% capacity)" } },
    ],
    pricing: {
      basePrice: 28500.00,
      pricePerUnit: "per unit",
      tierPricing: [
        { minQty: 1, price: 28500.00 },
        { minQty: 3, price: 26900.00 },
      ],
      moq: 1,
    },
    stock: 6,
    leadTime: "In-stock units ship in 5 business days. Custom primary voltages: 4-6 weeks.",
    isRfqOnly: true,
    relatedProductIds: ["prod-switchgear-acb-3200a", "prod-xlpe-armored-cable-4core", "prod-copper-busbar-etp"],
    documents: [
      { title: "1000kVA Cast Resin Transformer Dimension Drawing & Schematics.pdf", fileUrl: "/docs/1000kva-transformer-drawing.pdf", size: "3.8 MB", type: "PDF" },
      { title: "IEC 60076 Type Test Certification Report.pdf", fileUrl: "/docs/transformer-type-test.pdf", size: "4.5 MB", type: "PDF" },
    ],
    seo: {
      metaTitle: "1000 kVA 11kV/415V Cast Resin Dry-Type Transformer | VoltPulse",
      metaDescription: "EcoDesign Tier 2 compliant 1000kVA cast resin dry-type distribution transformers with PT100 temperature monitoring.",
    },
    status: "published",
    badge: "Custom",
    showPrice: true,
    cardStyle: "detailed",
    featured: true,
  },
  {
    id: "prod-ie4-induction-motor-55kw",
    sku: "VP-MOT-55KW",
    name: "IE4 Super Premium Efficiency 55kW (75HP) Three-Phase Induction Motor",
    slug: "ie4-super-premium-efficiency-55kw-three-phase-induction-motor",
    shortDescription: "Cast iron heavy-duty squirrel cage 4-pole AC motor, 1480 RPM, IP55, Class H insulation, designed for severe continuous industrial duty.",
    longDescription: `<h3>Maximum Energy Savings for Pumps, Compressors, Fans & Mills</h3>
<p>VoltPulse IE4 Super-Premium efficiency motors are engineered to meet and exceed strict international MEPS standards. By minimizing rotor I²R losses through precision-slotted magnetic core laminations and high-purity copper windings, these motors deliver over 96.0% efficiency, drastically lowering lifetime operating energy bills.</p>
<h4>Key Features:</h4>
<ul>
  <li>Heavy rugged grey cast-iron frame with reinforced structural ribbed cooling fins.</li>
  <li>SKF or NSK grease-lubricated high-load bearings with relubrication nipples.</li>
  <li>Dual insulated Class H winding wires with vacuum pressure impregnation (VPI) for long VFD duty life.</li>
  <li>PTC thermistors embedded in windings for comprehensive thermal protection.</li>
</ul>`,
    images: [
      "https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80",
    ],
    categoryId: "cat-electric-motors",
    categoryName: "Electric Motors & Drives",
    secondaryCategoryIds: ["cat-magnet-wire"],
    tags: ["electric motor", "induction motor", "55kW motor", "IE4 motor", "75HP motor", "squirrel cage", "cast iron"],
    brand: "VoltPulse MotorWorks",
    attributes: {
      "Rated Power": "55 kW / 75 HP",
      "Rated Speed": "1480 RPM (4 Poles / 50 Hz) or 1780 RPM (60 Hz)",
      "Supply Voltage": "400V / 690V Star-Delta (Δ/Y)",
      "Efficiency Class": "IE4 Super Premium (96.2% at full load)",
      "Frame Size": "250M Cast Iron",
      "Mounting Options": "B3 Foot Mount / B5 Flange Mount / B35 Foot-Flange",
      "Ingress Protection": "IP55 Standard (IP56 / IP65 available)",
      "Insulation Class": "Class H (Temperature rise Class B 80K)",
    },
    variants: [
      { id: "v-mot-b3", name: "55kW B3 (Foot Mounted)", sku: "VP-MOT-55KW-B3", price: 4650.00, stock: 12, attributes: { "Mounting": "B3 Foot Mounted" } },
      { id: "v-mot-b5", name: "55kW B5 (Flange Mounted)", sku: "VP-MOT-55KW-B5", price: 4820.00, stock: 8, attributes: { "Mounting": "B5 Flange Mounted" } },
      { id: "v-mot-b35", name: "55kW B35 (Foot & Flange)", sku: "VP-MOT-55KW-B35", price: 4980.00, stock: 6, attributes: { "Mounting": "B35 Foot & Flange" } },
    ],
    pricing: {
      basePrice: 4650.00,
      pricePerUnit: "per motor",
      tierPricing: [
        { minQty: 1, price: 4650.00 },
        { minQty: 3, price: 4380.00 },
        { minQty: 10, price: 4100.00 },
      ],
      moq: 1,
    },
    stock: 26,
    leadTime: "Ready for crated transport in 48 hours.",
    isRfqOnly: false,
    relatedProductIds: ["prod-switchgear-acb-3200a", "prod-dualcoat-magnet-wire", "prod-precision-coil-winder"],
    documents: [
      { title: "VoltPulse IE4 55kW Motor Dimensions & Torque Curves.pdf", fileUrl: "/docs/ie4-55kw-motor-spec.pdf", size: "1.9 MB", type: "PDF" },
      { title: "Motor Installation, Maintenance & Lubrication Manual.pdf", fileUrl: "/docs/motor-maintenance-manual.pdf", size: "3.1 MB", type: "PDF" },
    ],
    seo: {
      metaTitle: "55 kW (75 HP) IE4 Super Premium Induction Motor | VoltPulse",
      metaDescription: "High-efficiency 55kW 4-pole cast iron squirrel cage electric motor. In-stock with B3 and B35 mounts.",
    },
    status: "published",
    badge: "New",
    showPrice: true,
    cardStyle: "detailed",
    featured: true,
  },
  {
    id: "prod-switchgear-acb-3200a",
    sku: "VP-ACB-3200",
    name: "3200A 4-Pole 65kA Fixed / Drawout Air Circuit Breaker (ACB)",
    slug: "3200a-4-pole-65ka-air-circuit-breaker-acb",
    shortDescription: "Intelligent low-voltage power circuit breaker equipped with full-color micro-controller protection unit, RS-485 Modbus, and motorized spring charge.",
    longDescription: `<h3>Next-Generation Circuit Protection for Main Low Voltage Switchboards</h3>
<p>The VoltPulse 3200A Air Circuit Breaker provides mission-critical protection against overloads, short-circuits, ground faults, and phase imbalance in industrial substations, marine distribution, and commercial master switchgear.</p>
<h4>Key Capabilities:</h4>
<ul>
  <li>65kA rated ultimate short-circuit breaking capacity (Icu = Ics = 100% rated).</li>
  <li>Equipped with VP-Touch electronic trip unit with real-time waveform capture, harmonic measurement, and Modbus RTU telemetry.</li>
  <li>Rapid arc chute design with integrated magnetic blowout coils for arc quenching in under 20ms.</li>
  <li>Interlocked safety shutters prevent contact with live busbars when breaker is racked out.</li>
</ul>`,
    images: [
      "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80",
    ],
    categoryId: "cat-switchgear",
    categoryName: "Switchgear & Distribution Panels",
    secondaryCategoryIds: ["cat-power-cables", "cat-transformers"],
    tags: ["air circuit breaker", "ACB", "3200A", "switchgear", "circuit breaker", "IEC 60947-2", "drawout breaker"],
    brand: "VoltPulse PowerGuard",
    attributes: {
      "Rated Current (In)": "3200 Amperes",
      "Number of Poles": "4-Pole (100% rated Neutral)",
      "Breaking Capacity (Icu)": "65 kA @ 415V AC (Ics = 100% Icu)",
      "Rated Voltage (Ue)": "Up to 690V AC 50/60Hz",
      "Installation Type": "Draw-out with Cradle / Fixed Version",
      "Trip Unit Type": "Multifunction Microprocessor with Graphic LCD",
      "Communication": "Modbus RTU over RS-485 / Profibus optional",
      "Standards": "IEC 60947-2, EN 60947-2, GB/T 14048.2",
    },
    variants: [
      { id: "v-acb-fixed", name: "3200A 4P Fixed Type ACB", sku: "VP-ACB-3200-FIX", price: 6200.00, stock: 7, attributes: { "Mounting": "Fixed Front Connection" } },
      { id: "v-acb-drawout", name: "3200A 4P Drawout Type with Cradle & Motor Mechanism", sku: "VP-ACB-3200-DW", price: 8150.00, stock: 5, attributes: { "Mounting": "Drawout with Racking Chassis" } },
    ],
    pricing: {
      basePrice: 6200.00,
      pricePerUnit: "per unit",
      tierPricing: [
        { minQty: 1, price: 6200.00 },
        { minQty: 3, price: 5850.00 },
        { minQty: 6, price: 5490.00 },
      ],
      moq: 1,
    },
    stock: 12,
    leadTime: "Shipped in 3 business days.",
    isRfqOnly: false,
    relatedProductIds: ["prod-copper-busbar-etp", "prod-dry-type-transformer-1000kva", "prod-xlpe-armored-cable-4core"],
    documents: [
      { title: "VoltPulse ACB 3200A Technical User Manual.pdf", fileUrl: "/docs/acb-3200a-manual.pdf", size: "4.2 MB", type: "PDF" },
      { title: "Secondary Wiring & Modbus Register Map.pdf", fileUrl: "/docs/acb-modbus-map.pdf", size: "1.2 MB", type: "PDF" },
    ],
    seo: {
      metaTitle: "3200A 4-Pole 65kA Air Circuit Breaker (ACB) | VoltPulse",
      metaDescription: "Industrial 3200A 4P drawout and fixed air circuit breakers with LCD micro-trip unit and Modbus connectivity.",
    },
    status: "published",
    badge: "Hot",
    showPrice: true,
    cardStyle: "table",
    featured: true,
  },
  {
    id: "prod-copper-busbar-etp",
    sku: "VP-BB-ETP",
    name: "Electrolytic Tough Pitch (ETP) Solid Copper Busbar (99.9% Cu)",
    slug: "electrolytic-tough-pitch-copper-busbar-flat-bars",
    shortDescription: "High electrical conductivity flat copper bars with round edge, bare or tin-plated for switchboard distribution and transformer links.",
    longDescription: `<h3>Optimal Current Transfer for Industrial Switchboards & Substation Links</h3>
<p>VoltPulse C11000 ETP Copper Busbars deliver high electrical conductivity (≥ 100% IACS) and low thermal resistance. Available with smooth extruded edges or optional electrolytic tin plating (5-10 microns) to prevent surface oxidation in humid or corrosive environments.</p>`,
    images: [
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=1000&q=80",
    ],
    categoryId: "cat-switchgear",
    categoryName: "Switchgear & Distribution Panels",
    secondaryCategoryIds: ["cat-transformers"],
    tags: ["copper busbar", "ETP copper", "tin plated busbar", "switchboard busbar", "C11000", "ASTM B187"],
    brand: "VoltPulse CopperTech",
    attributes: {
      "Copper Purity": "≥ 99.90% ETP Copper (UNS C11000)",
      "Conductivity": "≥ 100% IACS",
      "Standard Length": "4.0 or 6.0 Meters (Custom cutting available)",
      "Surface Finish": "Bare Bright Extruded / Electro-tin Plated",
      "Standards": "ASTM B187, DIN 43671, BS EN 13601",
      "Edge Profile": "Full Rounded Edge (Radius = 0.5 x thickness)",
    },
    variants: [
      { id: "v-bb-50x5", name: "50 mm x 5 mm (Bare, 4m bar)", sku: "VP-BB-50X5-4M", price: 86.00, stock: 180, attributes: { "Dimension": "50 x 5 mm", "Current Rating": "630 A" } },
      { id: "v-bb-80x10", name: "80 mm x 10 mm (Bare, 4m bar)", sku: "VP-BB-80X10-4M", price: 275.00, stock: 110, attributes: { "Dimension": "80 x 10 mm", "Current Rating": "1600 A" } },
      { id: "v-bb-100x10-tin", name: "100 mm x 10 mm (Tin-Plated, 4m bar)", sku: "VP-BB-100X10-TIN-4M", price: 360.00, stock: 75, attributes: { "Dimension": "100 x 10 mm", "Finish": "Tin Plated", "Current Rating": "2100 A" } },
    ],
    pricing: {
      basePrice: 86.00,
      pricePerUnit: "per 4m length",
      tierPricing: [
        { minQty: 1, price: 86.00 },
        { minQty: 10, price: 81.00 },
        { minQty: 50, price: 76.50 },
      ],
      moq: 1,
    },
    stock: 365,
    leadTime: "Immediate dispatch from regional warehouse.",
    isRfqOnly: false,
    relatedProductIds: ["prod-switchgear-acb-3200a", "prod-xlpe-armored-cable-4core"],
    documents: [
      { title: "DIN 43671 Copper Busbar Current Capacity Calculation Table.pdf", fileUrl: "/docs/busbar-capacity-table.pdf", size: "850 KB", type: "PDF" },
    ],
    seo: {
      metaTitle: "ETP Copper Busbars 99.9% Cu (Bare & Tin Plated) | VoltPulse",
      metaDescription: "High conductivity ETP copper busbars for switchgear and power transformers. Fast delivery in standard lengths and custom cuts.",
    },
    status: "published",
    badge: "",
    showPrice: true,
    cardStyle: "table",
    featured: false,
  },
  {
    id: "prod-digital-megohmmeter-5kv",
    sku: "VP-MEG-5KV",
    name: "VoltPulse 5kV Industrial Digital Insulation Resistance Tester (Megohmmeter)",
    slug: "voltpulse-5kv-industrial-digital-insulation-resistance-tester",
    shortDescription: "High-voltage diagnostic insulation tester up to 5000V with Polarization Index (PI), Dielectric Absorption Ratio (DAR), and USB test data export.",
    longDescription: `<h3>Accurate Diagnostics for Large Motor Stators, Transformers & High-Voltage Cables</h3>
<p>Periodic insulation resistance testing prevents catastrophic electrical fires and unexpected machinery breakdowns. The VoltPulse 5kV Digital Megohmmeter is designed for tough field use in substations, generating plants, and heavy motor repair shops.</p>
<h4>Measurement Capabilities:</h4>
<ul>
  <li>Selectable test voltages: 500V, 1000V, 2500V, 5000V DC.</li>
  <li>Insulation resistance measuring span: 0.01 MΩ up to 5,000 GΩ (5 TΩ).</li>
  <li>Automated calculation of Polarization Index (PI) and Dielectric Absorption Ratio (DAR).</li>
  <li>High noise immunity with up to 4mA short-circuit charging current for fast stabilization on high-capacitance cables.</li>
</ul>`,
    images: [
      "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=1000&q=80",
    ],
    categoryId: "cat-tools-instruments",
    categoryName: "Testing Instruments & Winding Tools",
    secondaryCategoryIds: ["cat-electric-motors", "cat-magnet-wire"],
    tags: ["megohmmeter", "insulation tester", "5kV tester", "diagnostic tool", "winding tester"],
    brand: "VoltPulse Instruments",
    attributes: {
      "Test Voltages": "500V, 1000V, 2500V, 5000V DC (±5%)",
      "Measurement Range": "0.01 MΩ to 5,000 GΩ (5 TΩ)",
      "Short Circuit Current": "4.0 mA maximum for rapid charging",
      "Auto Calculations": "PI (Polarization Index), DAR, DD (Dielectric Discharge)",
      "Safety Category": "CAT IV 600V / CAT III 1000V compliant with IEC 61010-1",
      "Power Source": "Rechargeable Lithium-ion battery (8 hours continuous test)",
    },
    variants: [
      { id: "v-meg-std", name: "Standard 5kV Kit with Heavy Duty Test Leads & Hard Case", sku: "VP-MEG-5KV-STD", price: 1890.00, stock: 15, attributes: { "Package": "Standard Hard Case" } },
      { id: "v-meg-cal", name: "5kV Kit with NIST Traceable Calibration Certificate", sku: "VP-MEG-5KV-NIST", price: 2150.00, stock: 8, attributes: { "Package": "NIST Calibration Certified" } },
    ],
    pricing: {
      basePrice: 1890.00,
      pricePerUnit: "per test instrument kit",
      tierPricing: [
        { minQty: 1, price: 1890.00 },
        { minQty: 3, price: 1750.00 },
      ],
      moq: 1,
    },
    stock: 23,
    leadTime: "Ships in 24 hours.",
    isRfqOnly: false,
    relatedProductIds: ["prod-dualcoat-magnet-wire", "prod-submersible-pump-wire", "prod-ie4-induction-motor-55kw"],
    documents: [
      { title: "VoltPulse 5kV Insulation Tester Operating Manual.pdf", fileUrl: "/docs/megohmmeter-5kv-manual.pdf", size: "2.8 MB", type: "PDF" },
    ],
    seo: {
      metaTitle: "5kV Digital High-Voltage Megohmmeter Insulation Tester | VoltPulse",
      metaDescription: "Accurate PI/DAR automated diagnostic 5kV insulation resistance tester for motors and power transformers.",
    },
    status: "published",
    badge: "New",
    showPrice: true,
    cardStyle: "detailed",
    featured: true,
  },
  {
    id: "prod-precision-coil-winder",
    sku: "VP-WIND-CNC4S",
    name: "CNC 4-Spindle Automatic Stator & Transformer Coil Winding Machine",
    slug: "cnc-4-spindle-automatic-stator-transformer-coil-winding-machine",
    shortDescription: "Programmable high-speed multi-axis winding machine with closed-loop tension controllers and 10-inch color touchscreen interface.",
    longDescription: `<h3>Automated Mass Production for Motor Stators, Solenoids & Power Coils</h3>
<p>The VoltPulse CNC-4S Coil Winder delivers unmatched coil layering precision, eliminating wire crossovers and irregular wire packing. Program up to 999 winding sequence steps with variable pitch control, automatic fly-wire routing, and pneumatic wire cutting.</p>`,
    images: [
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1000&q=80",
    ],
    categoryId: "cat-tools-instruments",
    categoryName: "Testing Instruments & Winding Tools",
    secondaryCategoryIds: ["cat-magnet-wire"],
    tags: ["coil winder", "CNC winding machine", "stator winder", "transformer winding", "motor repair tools"],
    brand: "VoltPulse Automation",
    attributes: {
      "Number of Spindles": "4 Synchronized High-Torque Spindles",
      "Wire Diameter Range": "0.08 mm to 1.60 mm (14 AWG - 40 AWG)",
      "Maximum Spindle Speed": "6,000 RPM (Servo Driven)",
      "Traverse Axis Pitch": "0.001 mm to 9.999 mm precision step",
      "Controller": "Industrial PLC with 10-inch Full-Color Touchscreen",
      "Power Supply": "220V AC 50/60Hz Single Phase (1.5 kW)",
    },
    variants: [
      { id: "v-winder-4s", name: "CNC 4-Spindle Base Machine", sku: "VP-CNC-WIND-4S", price: 11400.00, stock: 3, attributes: { "Spindles": "4 Spindles" } },
      { id: "v-winder-4s-auto", name: "CNC 4-Spindle with Auto-Tension & Wire Cutter", sku: "VP-CNC-WIND-4S-ATC", price: 13800.00, stock: 2, attributes: { "Spindles": "4 Spindles + Pneumatic Cutters" } },
    ],
    pricing: {
      basePrice: 11400.00,
      pricePerUnit: "per machine",
      tierPricing: [
        { minQty: 1, price: 11400.00 },
        { minQty: 2, price: 10800.00 },
      ],
      moq: 1,
    },
    stock: 5,
    leadTime: "Custom tooling package ready in 2 weeks.",
    isRfqOnly: true,
    relatedProductIds: ["prod-dualcoat-magnet-wire", "prod-digital-megohmmeter-5kv"],
    documents: [
      { title: "CNC Multi-Spindle Coil Winding Machine Specs.pdf", fileUrl: "/docs/coil-winder-specs.pdf", size: "3.4 MB", type: "PDF" },
    ],
    seo: {
      metaTitle: "CNC 4-Spindle Automatic Coil Winding Machine | VoltPulse",
      metaDescription: "High-precision servo-driven programmable coil winder for transformers, solenoids, and motor stators.",
    },
    status: "published",
    badge: "Specialized",
    showPrice: true,
    cardStyle: "detailed",
    featured: false,
  },
];

export const initialHomePageSections: HomePageSection[] = [
  {
    id: "sec-hero",
    type: "hero",
    title: "Hero Banner Slider",
    enabled: true,
    order: 1,
    layoutVariant: "split",
    config: {
      autoplay: true,
      interval: 6000,
      slides: [
        {
          tag: "Industrial Grade Magnet Wire",
          heading: "Class H 180°C Enameled Copper Wire For High-Stress Motor Windings",
          description: "Dual-coat modified polyester base with polyamide-imide top-coat. Conforming with IEC 60317-13 and NEMA MW 35-C standards.",
          ctaPrimaryText: "Explore Magnet Wire",
          ctaPrimaryLink: "/products?category=cat-magnet-wire",
          ctaSecondaryText: "Request Custom RFQ",
          ctaSecondaryLink: "/rfq",
          image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
          stats: "99.99% Pure Copper • IEC Certified • 14-34 AWG",
        },
        {
          tag: "Power Distribution",
          heading: "Medium Voltage XLPE Armored Cables & Substation Transformers",
          description: "Heavy-duty power cables up to 33kV and cast resin dry-type distribution transformers engineered for maximum electrical reliability.",
          ctaPrimaryText: "View Power Equipment",
          ctaPrimaryLink: "/products?category=cat-power-cables",
          ctaSecondaryText: "Download Technical Catalog",
          ctaSecondaryLink: "/about",
          image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80",
          stats: "Up to 5000 kVA • SWA Armored • Tested to 90°C",
        },
        {
          tag: "Motor Works & Drives",
          heading: "IE4 Super Premium Induction Motors & Intelligent Switchgear",
          description: "Cut industrial energy consumption with high-efficiency 3-phase squirrel cage induction motors and microprocessor-protected ACBs.",
          ctaPrimaryText: "Browse Electric Motors",
          ctaPrimaryLink: "/products?category=cat-electric-motors",
          ctaSecondaryText: "Talk to an Engineer",
          ctaSecondaryLink: "/contact",
          image: "https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=1200&q=80",
          stats: "0.75kW to 315kW • IP55 Cast Iron • In-Stock",
        },
      ],
    },
  },
  {
    id: "sec-trust-bar",
    type: "trust_bar",
    title: "Key Trust & Production Stats",
    enabled: true,
    order: 2,
    layoutVariant: "grid4",
    config: {
      stats: [
        { label: "Years in Electrical Industry", value: "32+", icon: "Award", description: "Established 1994" },
        { label: "Standard Products in Stock", value: "4,500+", icon: "Boxes", description: "Ready to ship immediately" },
        { label: "Industrial Clients Worldwide", value: "1,850+", icon: "Globe", description: "Across 48 countries" },
        { label: "Engineering RFQ Response", value: "< 2 Hours", icon: "Clock", description: "Direct technical quotation" },
      ],
    },
  },
  {
    id: "sec-featured-categories",
    type: "featured_categories",
    title: "Browse By Core Product Categories",
    subtitle: "Complete industrial electrical infrastructure solutions from raw magnet wire to high-voltage substations",
    enabled: true,
    order: 3,
    layoutVariant: "grid",
    config: {
      showCount: true,
      limit: 6,
    },
  },
  {
    id: "sec-featured-products",
    type: "featured_products",
    title: "Featured Electrical Equipment & Solutions",
    subtitle: "High-demand enameled wire, heavy power cables, transformers, and diagnostic testing gear",
    enabled: true,
    order: 4,
    layoutVariant: "grid4",
    config: {
      mode: "featured",
      limit: 8,
      showPrice: true,
      showBadge: true,
    },
  },
  {
    id: "sec-new-arrivals",
    type: "new_arrivals",
    title: "New Arrivals & Product Innovations",
    subtitle: "Discover our latest high-efficiency motor winding wires, energy-saving distribution transformers, and cooperative services",
    enabled: true,
    order: 5,
    layoutVariant: "grid4",
    config: {
      limit: 4,
      showBadge: true,
      showQuickQuote: true,
    },
  },
  {
    id: "sec-why-choose-us",
    type: "why_choose_us",
    title: "Why Industrial Engineers Choose VoltPulse",
    subtitle: "Uncompromising metallurgy, strict dielectric testing, and complete batch traceability",
    enabled: true,
    order: 5,
    layoutVariant: "grid3",
    config: {
      items: [
        {
          title: "99.99% Electrolytic Copper",
          description: "We use exclusively virgin Cu-ETP / OFE cathode copper to ensure guaranteed IACS conductivity exceeding 100% and lowest electrical losses.",
          icon: "ShieldCheck",
        },
        {
          title: "100% Spark & Dielectric Tested",
          description: "Every drum of magnet wire and length of power cable undergoes continuous high-voltage spark testing during extrusion and final QA inspection.",
          icon: "Zap",
        },
        {
          title: "Full Material Certification",
          description: "Mill test certificates, heat shock reports, and RoHS/REACH compliance documentation supplied with every single commercial consignment.",
          icon: "FileText",
        },
        {
          title: "Direct B2B Tiered Volume Pricing",
          description: "Transparent volume discounts for transformer manufacturers, motor rewinders, and switchboard panel builders.",
          icon: "TrendingDown",
        },
        {
          title: "Emergency 24/7 Breakdown Supply",
          description: "Dedicated rapid dispatch hotline for plant shutdowns, urgent motor rewinds, and unexpected utility cable failures.",
          icon: "PhoneCall",
        },
        {
          title: "Custom Slitting, Cutting & Reeling",
          description: "We cut power cables to exact client schedules and offer custom spool weights, eliminating on-site scrap and spool change downtime.",
          icon: "Scissors",
        },
      ],
    },
  },
  {
    id: "sec-category-showcase",
    type: "category_showcase",
    title: "Interactive Electrical Showcase",
    subtitle: "Filter through main electrical categories with instant technical preview",
    enabled: true,
    order: 6,
    layoutVariant: "tabs",
    config: {},
  },
  {
    id: "sec-promo-strip",
    type: "promo_strip",
    title: "Promotional Banner / Flash Allocation",
    enabled: true,
    order: 7,
    layoutVariant: "countdown",
    config: {
      badge: "Q4 Industrial Allocation",
      heading: "Special Contract Pricing on Class H 180°C Enameled Copper Wire Drums",
      subheading: "Lock in base copper market rates for annual motor rewinding and transformer production schedules. Valid until quota is reserved.",
      buttonText: "Request Allocation Quote",
      buttonLink: "/rfq",
      endDate: "2026-12-31T23:59:59Z",
      discountHighlight: "Save up to 18% on full container loads (FCL)",
    },
  },
  {
    id: "sec-testimonials",
    type: "testimonials",
    title: "Trusted by Leading Motor Manufacturers & Utilities",
    subtitle: "See what chief electrical engineers and procurement managers say about VoltPulse reliability",
    enabled: true,
    order: 8,
    layoutVariant: "grid3",
    config: {
      testimonials: [
        {
          name: "Marcus Vance",
          role: "Chief Engineer, Atlas Pump & Submersible Works",
          company: "Atlas Pumps International",
          content: "VoltPulse water-proof submersible motor wire has cut our warranty failure rate to virtually zero. The polypropylene insulation holds up flawlessly under deep-well hydrostatic pressures.",
          rating: 5,
        },
        {
          name: "Elena Rostova",
          role: "Procurement Director, EnergoGrid Substations",
          company: "EnergoGrid Regional Utility",
          content: "Their 1000 kVA cast resin transformers passed all rigorous third-party dielectric type tests on first submission. Delivered 2 weeks ahead of our commissioning milestone.",
          rating: 5,
        },
        {
          name: "David Chen",
          role: "Managing Director, Apex High-Speed Motor Rewinds",
          company: "Apex Rewinds & Machine Co.",
          content: "The low friction enamel on the Class H wire allows our automated CNC winders to run at full 6,000 RPM without any enamel flaking or pinhole defects. Superb consistency.",
          rating: 5,
        },
      ],
    },
  },
  {
    id: "sec-news-announcements",
    type: "news_announcements",
    title: "News & Announcements",
    subtitle: "Stay updated with important corporate milestones, general assembly notices, and financial growth reports",
    enabled: true,
    order: 9,
    layoutVariant: "grid3",
    config: {
      limit: 3,
      showPinnedBadge: true,
    },
  },
  {
    id: "sec-latest-blog",
    type: "latest_blog",
    title: "Technical Resources & Insights",
    subtitle: "Engineering whitepapers, wire gauge comparison formulas, and financial literacy guides",
    enabled: true,
    order: 10,
    layoutVariant: "grid3",
    config: {
      limit: 3,
    },
  },
  {
    id: "sec-cta-strip",
    type: "cta_strip",
    title: "Have Custom Electrical Specifications or Urgent RFQ?",
    subtitle: "Send your bill of materials (BOM) or cable schedule to our senior electrical engineers for a firm quote within 2 hours.",
    enabled: true,
    order: 10,
    layoutVariant: "banner",
    config: {
      primaryButtonText: "Submit Project RFQ",
      primaryButtonLink: "/rfq",
      secondaryButtonText: "Talk to an Engineer on WhatsApp",
      secondaryButtonLink: "https://wa.me/18005558658",
      phoneText: "+1 (800) 555-8658",
    },
  },
  {
    id: "sec-newsletter",
    type: "newsletter",
    title: "Stay Ahead of Copper Market Trends & Standards",
    subtitle: "Subscribe to our monthly LME copper price digest and electrical engineering technical bulletin.",
    enabled: true,
    order: 11,
    layoutVariant: "centered",
    config: {
      placeholder: "Enter your corporate work email...",
      buttonText: "Subscribe to Bulletin",
    },
  },
];

export const initialCMSPages: CMSPage[] = [
  {
    id: "page-about",
    title: "About VoltPulse Electrical Industries",
    slug: "about",
    metaTitle: "About Us | VoltPulse Industrial Electrical Manufacturing",
    metaDescription: "Over 30 years manufacturing high-temperature magnet wire, power cables, and industrial transformers.",
    content: `<h2>Powering Modern Industry Since 1994</h2>
<p>VoltPulse Electrical Industries is an international manufacturer and supplier of electrical conductors, magnetic winding wire, power cables, transformers, and industrial switchgear.</p>
<p>From our state-of-the-art wire drawing and enameled coating plants to our heavy electrical testing laboratories, we deliver uncompromising product quality to motor rewinders, transformer builders, utility grids, and industrial EPC contractors.</p>
<h3>Our Production Capabilities</h3>
<ul>
  <li>Continuous oxygen-free copper rod casting and multi-wire drawing lines.</li>
  <li>Computer-controlled horizontal and vertical enameled wire coating towers.</li>
  <li>Triple-extrusion lines for MV/HV cross-linked polyethylene (XLPE) power cables.</li>
  <li>Vacuum casting chambers for resin-encapsulated dry-type transformers up to 35kV.</li>
</ul>`,
    status: "published",
    publishedAt: "2026-01-15T10:00:00Z",
  },
  {
    id: "page-services",
    title: "Engineering & Technical Services",
    slug: "services",
    metaTitle: "Electrical Engineering Services & Custom Winding | VoltPulse",
    metaDescription: "Custom motor winding consultation, transformer oil testing, and turnkey cable cutting schedules.",
    content: `<h2>Specialized Electrical Engineering Support</h2>
<p>Beyond our standard catalog, VoltPulse provides specialized technical services to assist electrical contractors and maintenance departments.</p>
<h3>1. Custom Stator Coil Winding & Prototyping</h3>
<p>We wind custom stator coils and transformer windings for specialized prototypes, marine propulsion motors, and high-frequency induction furnaces.</p>
<h3>2. Cable Cutting, Pulling Eye Fitting & Drum Schedules</h3>
<p>We cut LV/MV cables to your exact pull schedule, fit factory-sealed pulling eyes, and deliver sequentially numbered drums directly to your trench site.</p>
<h3>3. High-Voltage Diagnostic Insulation Testing</h3>
<p>Our field engineering team provides on-site Partial Discharge (PD), Tan Delta (dielectric loss angle), and 5kV/10kV insulation resistance testing for installed assets.</p>`,
    status: "published",
    publishedAt: "2026-01-20T10:00:00Z",
  },
  {
    id: "page-projects",
    title: "Featured Projects & Case Studies",
    slug: "projects",
    metaTitle: "Projects & Case Studies | VoltPulse Electrical Installations",
    metaDescription: "Explore our recent electrical supply projects across municipal water pumping, data centers, and heavy steel plants.",
    content: `<h2>Proven Performance in Mission-Critical Facilities</h2>
<p>VoltPulse products are installed in demanding industrial applications around the globe.</p>
<div class="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
  <div class="border p-4 rounded-lg bg-white shadow-sm">
    <h4 class="font-bold text-lg text-primary">Metro Deep Well Water Supply Project</h4>
    <p class="text-sm text-gray-600">Supplied 120,000 meters of double-insulated polypropylene submersible pump winding wire for 45 deep-well municipal water supply pumps operating at depths up to 380 meters.</p>
  </div>
  <div class="border p-4 rounded-lg bg-white shadow-sm">
    <h4 class="font-bold text-lg text-primary">Hyperscale Cloud Data Center Power Feed</h4>
    <p class="text-sm text-gray-600">Manufactured sixteen (16) 2500 kVA cast resin dry-type transformers and 18,000 meters of 4x185mm² XLPE armored cable with zero-defect commissioning.</p>
  </div>
</div>`,
    status: "published",
    publishedAt: "2026-02-01T10:00:00Z",
  },
  {
    id: "page-faq",
    title: "Frequently Asked Questions (FAQ)",
    slug: "faq",
    metaTitle: "Frequently Asked Questions | VoltPulse Electrical Equipment",
    metaDescription: "Answers to common questions regarding magnet wire gauges, minimum orders, shipping, and technical certifications.",
    content: `<h2>Frequently Asked Questions</h2>
<h3>What is the difference between Class H and Class C enameled wire?</h3>
<p>Class H wire is rated for 180°C continuous operation and is standard for industrial AC induction motors and general dry transformers. Class C is rated for 200°C or 220°C continuous duty and is selected for high-heat hermetic refrigeration compressors, traction motors, and aerospace coils.</p>

<h3>Do you cut power cables to custom lengths?</h3>
<p>Yes. Any order over 50 meters can be custom cut and reeled onto wooden or steel-reinforced drums according to your site pulling schedule.</p>

<h3>How quickly can you provide an RFQ quotation?</h3>
<p>For standard wire spools, cables, and motors, our engineering sales team issues formal PDF quotes within 2 business hours. For custom 11kV/33kV transformers, quotes are provided within 24 hours.</p>

<h3>What test certificates accompany shipments?</h3>
<p>All consignments include our Mill Test Certificate (MTC) detailing copper purity, diameter tolerance, elongation, and breakdown voltage. Third-party type test reports (IEC / KEMA / UL) are available upon request.</p>`,
    status: "published",
    publishedAt: "2026-02-10T10:00:00Z",
  },
  {
    id: "page-privacy",
    title: "Privacy Policy & Data Security",
    slug: "privacy-policy",
    metaTitle: "Privacy Policy | VoltPulse Electrical Industries",
    metaDescription: "Our commitment to corporate customer privacy, quote confidentiality, and data handling.",
    content: `<h2>Privacy Policy</h2>
<p>VoltPulse respects the confidentiality of all corporate client information, project schematics, bills of materials (BOM), and commercial proposals submitted through this portal.</p>
<p>We do not sell, rent, or distribute client contact details. Technical specifications and project inquiries are used strictly to provide quotations and execute orders.</p>`,
    status: "published",
    publishedAt: "2026-01-01T10:00:00Z",
  },
  {
    id: "page-terms",
    title: "Terms of Sale & Industrial Warranty",
    slug: "terms",
    metaTitle: "Terms of Sale & Warranty | VoltPulse Electrical",
    metaDescription: "Commercial terms, delivery conditions, copper price indexation clauses, and product warranties.",
    content: `<h2>Terms of Sale</h2>
<p>All electrical equipment sold by VoltPulse is covered by our standard 24-month industrial replacement warranty against manufacturing defects in copper metallurgy, enamel adherence, or dielectric insulation breakdown under rated operating parameters.</p>`,
    status: "published",
    publishedAt: "2026-01-01T10:00:00Z",
  },
];

export const initialBlogPosts: BlogPost[] = [
  {
    id: "post-awg-guide",
    title: "Comprehensive AWG vs Metric (mm) Wire Gauge Guide for Motor Rewinding",
    slug: "comprehensive-awg-vs-metric-wire-gauge-guide-motor-rewinding",
    excerpt: "Detailed comparison charts, cross-sectional area calculations, and ampacity guidelines when switching between American Wire Gauge and Metric enameled magnet wire.",
    content: `<p>Selecting the precise cross-sectional conductor area is the single most critical factor when rewinding three-phase induction stators or building high-frequency transformers.</p>
<h3>Why Gauge Accuracy Matters</h3>
<p>Even a 5% reduction in conductor area increases winding resistance proportionally, triggering exponential $I^2R$ copper losses and localized hot spots that degrade the enamel coating prematurely.</p>
<h3>Conversion Formulas:</h3>
<p>To convert AWG gauge $n$ to diameter in millimeters:</p>
<pre><code>d = 0.127 mm × 92^((36 - n) / 39)</code></pre>
<p>Refer to our downloadable charts in the technical resources section for pre-calculated values from 10 AWG down to 40 AWG.</p>`,
    coverImage: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1000&q=80",
    author: "Dr. Alistair Ross, Chief Metallurgist",
    category: "Technical Standards",
    tags: ["wire gauge", "AWG", "motor rewinding", "copper wire", "IEC standards"],
    publishedAt: "2026-02-15T09:00:00Z",
    readTime: "6 min read",
  },
  {
    id: "post-class-h-insulation",
    title: "Understanding IEC 60317-13 Class H (180°C) vs Class 200 Dual-Coated Enamels",
    slug: "understanding-iec-60317-13-class-h-vs-class-200-dual-coated-enamels",
    excerpt: "Why modern high-efficiency electric vehicle and industrial inverter-driven motors require polyamide-imide dual-layer overcoats to combat high-frequency PWM voltage spikes.",
    content: `<p>With the widespread adoption of Variable Frequency Drives (VFDs) utilizing high-speed IGBT and SiC switching, motor winding insulation is exposed to steep dV/dt voltage transients and partial discharge phenomenon.</p>
<h3>The Advantage of Dual Coating</h3>
<p>A dual-coated wire combines a thick base of THEIC polyester with a thin, tough outer skin of Polyamide-imide (PAI). The PAI top coat provides exceptional mechanical toughness during automated coil insertion while maintaining chemical resistance to varnishes and refrigerants.</p>`,
    coverImage: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1000&q=80",
    author: "Elena Rostova, Insulation Specialist",
    category: "Insulation Science",
    tags: ["insulation", "Class H", "IEC 60317-13", "VFD motors"],
    publishedAt: "2026-02-28T14:30:00Z",
    readTime: "8 min read",
  },
  {
    id: "post-dry-type-vs-oil-transformers",
    title: "Cast Resin Dry-Type vs Oil-Immersed Transformers: Total Cost of Ownership",
    slug: "cast-resin-dry-type-vs-oil-immersed-transformers-cost-comparison",
    excerpt: "Analyzing civil engineering savings, fire barrier requirements, insurance premiums, and maintenance overhead between dry and oil-filled distribution substations.",
    content: `<p>When planning a modern industrial facility or commercial high-rise substation, selecting between oil-filled and cast resin dry-type transformers involves much more than just the initial capital purchase price.</p>
<h3>Safety and Civil Work Savings</h3>
<p>Cast resin dry-type transformers are self-extinguishing and contain no flammable oil. This eliminates the requirement for exterior concrete containment blast walls, oil collection sumps, and deluge water spray fire systems, saving up to 40% in civil substation construction costs.</p>`,
    coverImage: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80",
    author: "Marcus Vance, Senior Electrical Consultant",
    category: "Substations",
    tags: ["transformers", "dry type", "cast resin", "substation design"],
    publishedAt: "2026-03-05T11:15:00Z",
    readTime: "7 min read",
  },
];

export const initialMenuItems: MenuItem[] = [
  { id: "m-home", menuLocation: "header", label: "Home", url: "/", order: 1 },
  { id: "m-about", menuLocation: "header", label: "About us", url: "/about", order: 2 },
  { id: "m-services", menuLocation: "header", label: "Services", url: "/services", order: 3 },
  { id: "m-products", menuLocation: "header", label: "Products", url: "/products", order: 4, badge: "Catalog" },
  { id: "m-news", menuLocation: "header", label: "News & Announcement", url: "/news", order: 5 },
  { id: "m-contact", menuLocation: "header", label: "Contact us", url: "/contact", order: 6 },

  // Footer Navigation
  { id: "f-products", menuLocation: "footer", label: "Products & Services", url: "/products", order: 1 },
  { id: "f-about", menuLocation: "footer", label: "Our Story & Leadership", url: "/about", order: 2 },
  { id: "f-news", menuLocation: "footer", label: "News & Announcements", url: "/news", order: 3 },
  { id: "f-rfq", menuLocation: "footer", label: "Request for Quote (RFQ)", url: "/rfq", order: 4 },
  { id: "f-faq", menuLocation: "footer", label: "FAQ & Support", url: "/faq", order: 5 },
  { id: "f-privacy", menuLocation: "footer", label: "Privacy Policy", url: "/pages/privacy-policy", order: 6 },
  { id: "f-terms", menuLocation: "footer", label: "Terms of Service", url: "/pages/terms", order: 7 },
];

export const initialUsers: User[] = [
  { 
    id: "usr-super-admin", 
    name: "Alexander Wright", 
    email: "admin@fanasacco.com", 
    role: "super_admin", 
    avatar: "/images/avatars/admin.jpg",
    salt: "9f4145216a8edaa755871b65d447de23",
    passwordHash: "e7d6ad946975f38acbbfd8eb6bc39a5999d2340ce6aaa3bce91a5182c968e90c4e7324f507defd4b6d35029cc9a3158ce3c7d4a15a3544c249060d6f670beb98", // admin123
    status: "active",
    createdAt: "2026-01-01T00:00:00Z"
  },
  { 
    id: "usr-prod-admin", 
    name: "Sarah Jenkins", 
    email: "manager@fanasacco.com", 
    role: "product_admin", 
    avatar: "/images/avatars/sarah.jpg",
    salt: "1b490ac1d097289f04d66dccc784ee0c",
    passwordHash: "2b5da26e3b3370305a38421359f3030b791a5f7d556e60d34c95c4da3cdb3fde6b902756cf37c53a5d5c09b254b88dae945b944bf442347e53a0da779cf211bb", // manager123
    status: "active",
    createdAt: "2026-01-05T00:00:00Z"
  },
  { 
    id: "usr-content-admin", 
    name: "David Chen", 
    email: "editor@fanasacco.com", 
    role: "content_admin", 
    avatar: "/images/avatars/david.jpg",
    salt: "e75183828ce485c01590dac4c7ee8d76",
    passwordHash: "00ec235a96e04bcdc32ee2bab4c275099630fb5de3dc09fde06ae18d287190b593ac21e1f062104586d1d64557e16f75350a106efbebbe6cc8dfd8fbb095cad5", // editor123
    status: "active",
    createdAt: "2026-01-10T00:00:00Z"
  },
  { 
    id: "usr-sales-rep", 
    name: "Michael Vance", 
    email: "sales@fanasacco.com", 
    role: "sales_viewer", 
    avatar: "/images/avatars/michael.jpg",
    salt: "2b35f2f52e2f2c41234a039b4a250f4a",
    passwordHash: "00cf5e75c397f3f942d43dcd5adb814dd46a8f19ccfa2d1039020aa4562096ae16d53f8610f007b9e8ec4a6d5a94638b1b9ab4fc9c09a8d6db34a85d75470960", // sales123
    status: "active",
    createdAt: "2026-01-15T00:00:00Z"
  },
];

export const initialLocations: CompanyLocation[] = [
  {
    id: "loc-hq",
    name: "Time Engineering and Trading PLC - Corporate Headquarters",
    isHeadquarters: true,
    address: "Ethio-China Friendship Road, Meskel Flower Area, Commercial Center 3rd Floor",
    city: "Addis Ababa",
    country: "Ethiopia",
    latitude: 9.0022,
    longitude: 38.7675,
    phone: "+251 114 424570",
    email: "info@timeengineeringplc.com",
    workingHours: "Monday - Friday: 08:00 AM - 05:30 PM | Saturday: 08:30 AM - 01:00 PM",
  },
  {
    id: "loc-gofa-workshop",
    name: "Time Engineering Heavy Equipment Workshop & Assembly Plant",
    isHeadquarters: false,
    address: "Gofa Mebrat Hayl Industrial Zone, Near NOC Fuel Station",
    city: "Addis Ababa",
    country: "Ethiopia",
    latitude: 8.9782,
    longitude: 38.7495,
    phone: "+251 114 405880",
    email: "workshop@timeengineeringplc.com",
    workingHours: "Monday - Saturday: 08:00 AM - 06:00 PM",
  },
  {
    id: "loc-bole-showroom",
    name: "Time Engineering Electrical & Spare Parts Showroom",
    isHeadquarters: false,
    address: "Bole Medhanialem Commercial Complex, Ground Floor",
    city: "Addis Ababa",
    country: "Ethiopia",
    latitude: 8.9984,
    longitude: 38.7885,
    phone: "+251 116 638899",
    email: "sales@timeengineeringplc.com",
    workingHours: "Monday - Saturday: 08:30 AM - 06:30 PM",
  },
];

export const initialTeamMembers: TeamMember[] = [
  {
    id: "team-ceo-gyteom",
    name: "Gyteom Tesfay",
    role: "CEO",
    isTopLeader: true,
    image: "/images/team/ceo.jpg",
    quote: "We prioritize financial wellness, providing tools and resources to support consistent saving habits and financial literacy. With user-friendly account management and attentive customer support, our savings accounts are crafted to empower you with confidence in your financial journey. In addition, we offer tailored services to meet unique financial needs, from managing daily expenses to achieving major milestones, ensuring our members' financial well-being remains a top priority.",
    bio: "Pioneering financial inclusion and sustainable member wealth generation across Ethiopia for over two decades.",
    order: 1,
    email: "ceo@fanasacco.com",
    phone: "+251 11 662 5550",
    website: "https://fanasacco.com",
    linkedin: "https://linkedin.com",
  },
  {
    id: "team-ermias",
    name: "Ermias Tsigabu",
    role: "CEO & CO-FOUNDER",
    isTopLeader: false,
    image: "/images/team/ermias.jpg",
    bio: "Leading strategic financial initiatives and digital cooperative transformation across all regional branches.",
    order: 2,
    email: "ermias@fanasacco.com",
    phone: "+251 91 100 0001",
    website: "https://fanasacco.com",
    linkedin: "https://linkedin.com",
  },
  {
    id: "team-birhane",
    name: "Birhane Araya",
    role: "CTO & CO-FOUNDER",
    isTopLeader: false,
    image: "/images/team/birhane.jpg",
    bio: "Architecting secure, compliant core cooperative banking platforms and seamless mobile member experiences.",
    order: 3,
    email: "birhane@fanasacco.com",
    phone: "+251 91 100 0002",
    website: "https://fanasacco.com",
    linkedin: "https://linkedin.com",
  },
  {
    id: "team-efrem",
    name: "Efrem Guesh",
    role: "VP OF MARKETING",
    isTopLeader: false,
    image: "/images/team/efrem.jpg",
    bio: "Driving community outreach, financial literacy programs, and sustainable member growth nationwide.",
    order: 4,
    email: "efrem@fanasacco.com",
    phone: "+251 91 100 0003",
    website: "https://fanasacco.com",
    linkedin: "https://linkedin.com",
  },
];

export const initialInquiries: Inquiry[] = [
  {
    id: "inq-101",
    type: "rfq",
    customerName: "Robert Sterling",
    email: "r.sterling@pacificmotorworks.com",
    phone: "+1 (415) 890-2341",
    company: "Pacific Heavy Motor Works Inc.",
    message: "Urgent quote needed for annual scheduled rewinds. Please quote on 200 spools of 18 AWG and 150 spools of 20 AWG Class H Dual-coat magnet wire.",
    status: "new",
    items: [
      {
        productId: "prod-dualcoat-magnet-wire",
        productName: "Class H 180°C Dual-Coat Enameled Copper Magnet Wire",
        sku: "VP-MW-180-CU",
        quantity: 200,
        selectedVariant: "18 AWG (1.024 mm) - 20kg Spool",
        notes: "Deliver in 4 phased quarterly drops.",
      },
      {
        productId: "prod-digital-megohmmeter-5kv",
        productName: "VoltPulse 5kV Industrial Digital Insulation Resistance Tester",
        sku: "VP-MEG-5KV-STD",
        quantity: 2,
        selectedVariant: "NIST Calibration Certified",
      },
    ],
    createdAt: "2026-03-08T09:30:00Z",
    updatedAt: "2026-03-08T09:30:00Z",
    assignedTo: "usr-sales-rep",
    adminNotes: "Client is an authorized Siemens motor warranty repair facility. High priority RFQ.",
  },
  {
    id: "inq-102",
    type: "product_inquiry",
    customerName: "Carlos Mendez",
    email: "cmendez@electrogen.mx",
    phone: "+52 55 4123 9980",
    company: "ElectroGen Utilities Mexico",
    message: "Can you confirm if your 1000 kVA cast resin transformer is equipped with PT100 temperature sensors on all 3 phases and neutral? We need the drawing with terminal dimensions.",
    status: "reviewed",
    items: [
      {
        productId: "prod-dry-type-transformer-1000kva",
        productName: "1000 kVA 11kV/415V Cast Resin Dry-Type Distribution Transformer",
        sku: "VP-XFMR-1000",
        quantity: 1,
      },
    ],
    createdAt: "2026-03-07T14:15:00Z",
    updatedAt: "2026-03-07T16:00:00Z",
    assignedTo: "usr-sales-rep",
    adminNotes: "Sent datasheet and dimensional drawing via email.",
  },
  {
    id: "inq-103",
    type: "contact",
    customerName: "Anita Sharma",
    email: "asharma@gulfpowertech.ae",
    phone: "+971 4 883 4901",
    company: "Gulf Powertech Contracting LLC",
    message: "We are interested in becoming an authorized distributor for VoltPulse enameled copper wires and low-voltage air circuit breakers in the UAE and Saudi Arabia.",
    status: "quoted",
    createdAt: "2026-03-05T11:20:00Z",
    updatedAt: "2026-03-06T10:00:00Z",
    assignedTo: "usr-super-admin",
    adminNotes: "Scheduled introductory video conference with international sales director.",
  },
];

export const initialActivityLogs: ActivityLog[] = [
  {
    id: "log-1",
    action: "UPDATE_BRANDING",
    entity: "BrandingSettings",
    details: "Updated primary brand color to Electric Blue and configured corporate contact information.",
    user: "Alexander Wright (Super Admin)",
    timestamp: "2026-03-08T08:00:00Z",
  },
  {
    id: "log-2",
    action: "CREATE_PRODUCT",
    entity: "Product",
    entityId: "prod-dualcoat-magnet-wire",
    details: "Added Class H 180°C Enameled Copper Magnet Wire with 4 gauge variants.",
    user: "Sarah Jenkins (Product Admin)",
    timestamp: "2026-03-08T08:15:00Z",
  },
  {
    id: "log-3",
    action: "RECEIVE_RFQ",
    entity: "Inquiry",
    entityId: "inq-101",
    details: "New RFQ received from Pacific Heavy Motor Works Inc. for 200 spools.",
    user: "System Event",
    timestamp: "2026-03-08T09:30:00Z",
  },
];
