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
  "companyName": "Time Engineering PLC",
  "tagline": "Industrial Electrical Systems, Heavy Machinery & Engineering Trading Solutions",
  "logoPrimary": "/images/logo.png",
  "logoSecondary": "/images/logo.png",
  "favicon": "/images/logo.png",
  "primaryColor": "#FA8D00",
  "primaryHover": "#DD6800",
  "secondaryColor": "#1E293B",
  "accentColor": "#FA8D00",
  "backgroundColor": "#FFFFFF",
  "surfaceColor": "#FFFFFF",
  "textPrimary": "#0F172A",
  "textSecondary": "#475569",
  "fontHeading": "'Montserrat', sans-serif",
  "fontBody": "Inter, sans-serif",
  "borderRadius": 24,
  "buttonStyle": "filled",
  "headerStyle": "sticky",
  "footerStyle": "mega",
  "socialLinks": [
    {
      "platform": "LinkedIn",
      "url": "https://linkedin.com/company/time-engineering-trading",
      "icon": "Linkedin"
    },
    {
      "platform": "Facebook",
      "url": "https://facebook.com/timeengineeringtrading",
      "icon": "Facebook"
    },
    {
      "platform": "Telegram",
      "url": "https://t.me/timeengineering",
      "icon": "Send"
    },
    {
      "platform": "Twitter",
      "url": "https://twitter.com/timeengineering",
      "icon": "Twitter"
    }
  ],
  "contactInfo": {
    "phone": "+251 114 424570",
    "email": "info@timeengineeringplc.com",
    "whatsapp": "+251911424570",
    "address": "Ethio-China Friendship Road, Meskel Flower Area, Commercial Center, Addis Ababa, Ethiopia",
    "mapEmbedUrl": "https://www.openstreetmap.org/export/embed.html?bbox=38.7575%2C8.9922%2C38.7775%2C9.0122&layer=mapnik&marker=9.0022%2C38.7675",
    "latitude": 9.0022,
    "longitude": 38.7675
  },
  "businessHours": "Monday - Friday: 08:00 AM - 05:30 PM | Saturday: 08:30 AM - 01:00 PM",
  "currency": "ETB",
  "currencySymbol": "Br",
  "taxRate": 15,
  "taxInclusive": false,
  "defaultLanguage": "en",
  "maintenanceMode": false,
  "maintenanceMessage": "Time Engineering and Trading portal is undergoing scheduled maintenance."
};



export const initialCategories: Category[] = [
  {
    "id": "cat-magnet-wire",
    "name": "Magnet & Winding Wire",
    "slug": "magnet-winding-wire",
    "description": "High-thermal class enameled copper and aluminum magnet wires for electric motors, transformers, relays, and coils.",
    "image": "https://images.unsplash.com/photo-1544724569-5f546fd6f2b5?auto=format&fit=crop&w=800&q=80",
    "icon": "Zap",
    "parentId": null,
    "order": 1,
    "featured": true,
    "displayMode": "grid",
    "seo": {
      "metaTitle": "Enameled Magnet & Motor Winding Copper Wire | Time Engineering PLC",
      "metaDescription": "Class 180C and 200C enameled copper magnet wire spools and drums in Ethiopia. IEC 60317 & NEMA MW 35 compliant.",
      "keywords": [
        "magnet wire",
        "enameled copper wire",
        "motor winding wire",
        "Class H wire",
        "copper coil"
      ]
    }
  },
  {
    "id": "cat-submersible-wire",
    "name": "Submersible Motor Wire",
    "slug": "submersible-motor-wire",
    "description": "Water-impermeable insulated winding wire engineered specifically for deep-well submersible pump motors.",
    "image": "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80",
    "icon": "Droplets",
    "parentId": "cat-magnet-wire",
    "order": 2,
    "featured": true,
    "displayMode": "table",
    "seo": {
      "metaTitle": "Submersible Pump Motor Winding Wire | Time Engineering PLC (Time Engineering PLC (VoltPulse Series) Series)",
      "metaDescription": "Polypropylene and polyamide dual insulated winding wires for submersible pumps and motors."
    }
  },
  {
    "id": "cat-power-cables",
    "name": "Power & Industrial Cables",
    "slug": "power-industrial-cables",
    "description": "Low-voltage and medium-voltage armored XLPE power cables, trailing cables, and rubber flexible cables.",
    "image": "https://images.unsplash.com/photo-1544724569-5f546fd6f2b5?auto=format&fit=crop&w=800&q=80",
    "icon": "Cable",
    "parentId": null,
    "order": 3,
    "featured": true,
    "displayMode": "detailed",
    "seo": {
      "metaTitle": "Low & Medium Voltage XLPE Armored Power Cables",
      "metaDescription": "Heavy-duty 0.6/1kV and 11kV steel wire armored multi-core copper power cables for industrial plants."
    }
  },
  {
    "id": "cat-transformers",
    "name": "Transformers & Substations",
    "slug": "transformers-substations",
    "description": "Oil-immersed step-down power transformers, cast resin dry-type transformers, and pad-mounted substations.",
    "image": "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80",
    "icon": "Layers",
    "parentId": null,
    "order": 4,
    "featured": true,
    "displayMode": "grid",
    "seo": {
      "metaTitle": "Industrial Distribution & Dry-Type Transformers",
      "metaDescription": "100kVA to 5000kVA step-down distribution transformers for factories and electrical substations."
    }
  },
  {
    "id": "cat-electric-motors",
    "name": "Electric Motors & Drives",
    "slug": "electric-motors-drives",
    "description": "High-efficiency IE3 and IE4 three-phase induction squirrel cage motors, explosion-proof motors, and VFDs.",
    "image": "https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=800&q=80",
    "icon": "Cpu",
    "parentId": null,
    "order": 5,
    "featured": true,
    "displayMode": "grid",
    "seo": {
      "metaTitle": "Three-Phase Induction Motors IE3 / IE4 | Time Engineering PLC (Time Engineering PLC (VoltPulse Series) Series)",
      "metaDescription": "Cast iron heavy duty electric induction motors from 0.75kW up to 315kW."
    }
  },
  {
    "id": "cat-switchgear",
    "name": "Switchgear & Distribution Panels",
    "slug": "switchgear-distribution",
    "description": "Air Circuit Breakers (ACB), Molded Case Breakers (MCCB), copper busbars, and motor control centers (MCC).",
    "image": "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80",
    "icon": "ShieldAlert",
    "parentId": null,
    "order": 6,
    "featured": true,
    "displayMode": "table",
    "seo": {
      "metaTitle": "Industrial Switchgear & Low Voltage Air Circuit Breakers",
      "metaDescription": "630A to 4000A ACBs, MCCBs, and custom copper busbar systems for power distribution."
    }
  },
  {
    "id": "cat-tools-instruments",
    "name": "Testing Instruments & Winding Tools",
    "slug": "testing-tools",
    "description": "Digital insulation resistance testers, winding resistance meters, automatic coil winders, and pullers.",
    "image": "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=800&q=80",
    "icon": "Wrench",
    "parentId": null,
    "order": 7,
    "featured": false,
    "displayMode": "grid",
    "seo": {
      "metaTitle": "High-Voltage Insulation Megohmmeters & Coil Winding Equipment",
      "metaDescription": "Precision electrical workshop diagnostic instruments, automated stator coil winding machines."
    }
  }
];



export const initialProducts: Product[] = [
  {
    "leadTime": "In-Stock / 24-48h Dispatch",
    "isRfqOnly": false,
    "relatedProductIds": [],
    "documents": [],
    "status": "published",
    "showPrice": true,
    "cardStyle": "detailed",
    "isNewArrival": true,
    "id": "prod-dualcoat-magnet-wire",
    "name": "Class H 180°C Dual-Coat Enameled Copper Magnet Wire",
    "sku": "TE-MW-180-CU",
    "slug": "class-h-180c-dual-coat-enameled-copper-magnet-wire",
    "shortDescription": "Modified polyester base-coat with polyamide-imide top-coat for high-speed motor winding and heavy-duty transformers.",
    "longDescription": "<h3>Engineered for High-Stress Electromagnetic Windings</h3><p>The VoltPulse Class H (180°C) Dual-Coated Enameled Copper Wire is manufactured with 99.99% oxygen-free electrolytic grade copper (Cu-ETP/OFE). It features a two-tier insulation jacket consisting of a modified THEIC polyester/polyesterimide base coat bonded to an ultra-tough Polyamide-imide (PAI) outer enamel.</p><h4>Key Operational Highlights:</h4><ul><li><strong>Exceptional Heat Shock Resistance:</strong> Resists crazing and cracking during high-temperature baking and varnishing up to 200°C.</li><li><strong>High Dielectric Breakdown:</strong> Breakdown voltage exceeds 8.5 kV at room temperature, conforming with IEC 60317-13.</li><li><strong>Superior Windability:</strong> Ultra-low surface friction coefficient (0.04-0.06) prevents scuffing in automated multi-axis CNC high-speed winding machines.</li><li><strong>Refrigerant & Solvent Resistant:</strong> Chemically inert against modern synthetic ester oils and standard transformer cooling oils.</li></ul>",
    "images": [
      "https://images.unsplash.com/photo-1544724569-5f546fd6f2b5?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80"
    ],
    "categoryId": "cat-magnet-wire",
    "categoryName": "Magnet & Winding Wire",
    "secondaryCategoryIds": [
      "cat-electric-motors",
      "cat-transformers"
    ],
    "tags": [
      "copper wire",
      "magnet wire",
      "enameled wire",
      "Class H",
      "IEC 60317-13",
      "NEMA MW 35-C"
    ],
    "brand": "VoltPulse by Time Engineering PLC",
    "attributes": {
      "Conductor Material": "Electrolytic Grade Copper (Cu ≥ 99.99%)",
      "Insulation Type": "THEIC Polyester Base + Polyamide-imide Overcoat",
      "Thermal Class": "Class H (180°C continuous / 200°C peak)",
      "Standards Compliance": "IEC 60317-13, NEMA MW 35-C, JIS C3202",
      "Breakdown Voltage": "> 8,500 Volts (Grade 2)",
      "Elongation at Break": "> 34%",
      "Available Gauges": "14 AWG to 34 AWG (0.16mm to 2.00mm)",
      "Packaging Standard": "PT-25, DIN 250, DIN 355 Spools & 150kg Drums"
    },
    "variants": [
      {
        "id": "v-18awg",
        "name": "18 AWG (1.024 mm) - 20kg Spool",
        "sku": "TE-MW-18AWG-20K",
        "price": 28500,
        "stock": 150,
        "attributes": {
          "Wire Gauge": "18 AWG (1.02 mm)",
          "Spool Weight": "20 kg"
        }
      },
      {
        "id": "v-20awg",
        "name": "20 AWG (0.812 mm) - 20kg Spool",
        "sku": "TE-MW-20AWG-20K",
        "price": 29200,
        "stock": 120,
        "attributes": {
          "Wire Gauge": "20 AWG (0.81 mm)",
          "Spool Weight": "20 kg"
        }
      },
      {
        "id": "v-22awg",
        "name": "22 AWG (0.644 mm) - 15kg Spool",
        "sku": "TE-MW-22AWG-15K",
        "price": 22800,
        "stock": 95,
        "attributes": {
          "Wire Gauge": "22 AWG (0.64 mm)",
          "Spool Weight": "15 kg"
        }
      },
      {
        "id": "v-24awg",
        "name": "24 AWG (0.511 mm) - 10kg Spool",
        "sku": "TE-MW-24AWG-10K",
        "price": 15900,
        "stock": 80,
        "attributes": {
          "Wire Gauge": "24 AWG (0.51 mm)",
          "Spool Weight": "10 kg"
        }
      }
    ],
    "pricing": {
      "moq": 1,
      "basePrice": 28500,
      "pricePerUnit": "per spool (20kg)",
      "tierPricing": [
        {
          "minQty": 1,
          "price": 28500
        },
        {
          "minQty": 5,
          "price": 26800
        },
        {
          "minQty": 20,
          "price": 24900
        },
        {
          "minQty": 50,
          "price": 23200
        }
      ]
    },
    "stock": 445,
    "minOrderQty": 1,
    "weightKg": 20,
    "dimensionsCm": {
      "length": 25,
      "width": 25,
      "height": 20
    },
    "featured": true,
    "published": true,
    "specSheetUrl": "/specs/class-h-180-dual-coat.pdf",
    "metaTitle": "Class H 180°C Dual-Coat Enameled Copper Magnet Wire | Time Engineering PLC",
    "metaDescription": "Certified IEC 60317-13 Class H enameled copper winding wire spools and drums for industrial electric motor rewinding and transformers in Ethiopia.",
    "seo": {
      "metaTitle": "Class H 180°C Dual-Coat Enameled Copper Magnet Wire | Time Engineering PLC",
      "metaDescription": "Certified IEC 60317-13 Class H enameled copper winding wire spools and drums for industrial electric motor rewinding and transformers in Ethiopia.",
      "keywords": [
        "copper wire",
        "magnet wire",
        "enameled wire",
        "Class H",
        "IEC 60317-13",
        "NEMA MW 35-C"
      ]
    }
  },
  {
    "leadTime": "In-Stock / 24-48h Dispatch",
    "isRfqOnly": false,
    "relatedProductIds": [],
    "documents": [],
    "status": "published",
    "showPrice": true,
    "cardStyle": "detailed",
    "isNewArrival": true,
    "id": "prod-class200-pai-magnet-wire",
    "name": "Class 200°C Polyamide-Imide (PAI) Heavy-Build Copper Magnet Wire",
    "sku": "TE-MW-200-PAI",
    "slug": "class-200c-polyamide-imide-pai-heavy-build-copper-magnet-wire",
    "shortDescription": "Ultra-high thermal endurance magnet wire for hermetic refrigeration compressors, traction motors, and aerospace coils.",
    "longDescription": "<h3>Extreme Thermal and Chemical Resistance</h3><p>Engineered for mission-critical motors subjected to heavy overloads and aggressive chemicals. The pure Polyamide-imide (PAI) heavy-build coating provides continuous 200°C thermal endurance and extreme resistance to Freon refrigerants and synthetic compressor oils.</p><ul><li><strong>Continuous 200°C Duty:</strong> Peak overload survivability up to 240°C.</li><li><strong>Freon & Ammonia Resistant:</strong> Specifically formulated for sealed hermetic chiller and refrigeration compressors.</li><li><strong>Double Insulation Build:</strong> Grade 2 dielectric barrier withstands steep voltage surges (dV/dt) from inverter drives.</li></ul>",
    "images": [
      "https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1544724569-5f546fd6f2b5?auto=format&fit=crop&w=1000&q=80"
    ],
    "categoryId": "cat-magnet-wire",
    "categoryName": "Magnet & Winding Wire",
    "secondaryCategoryIds": [
      "cat-electric-motors"
    ],
    "tags": [
      "magnet wire",
      "Class 200",
      "PAI",
      "traction motors",
      "hermetic wire",
      "IEC 60317-26"
    ],
    "brand": "VoltPulse by Time Engineering PLC",
    "attributes": {
      "Conductor": "Oxygen-Free Copper (OFE ≥ 99.99%)",
      "Thermal Class": "Class 200 (200°C continuous / 240°C peak)",
      "Standards Compliance": "IEC 60317-26, NEMA MW 36-C",
      "Breakdown Voltage": "> 9,200 Volts (Grade 2)",
      "Refrigerant Compatibility": "R134a, R410A, R404A, Ammonia (NH3)"
    },
    "variants": [
      {
        "id": "v-c200-16awg",
        "name": "16 AWG (1.29 mm) - 25kg Spool",
        "sku": "TE-MW-200-16-25K",
        "price": 38500,
        "stock": 75,
        "attributes": {
          "Wire Gauge": "16 AWG",
          "Spool Weight": "25 kg"
        }
      },
      {
        "id": "v-c200-19awg",
        "name": "19 AWG (0.91 mm) - 20kg Spool",
        "sku": "TE-MW-200-19-20K",
        "price": 31800,
        "stock": 90,
        "attributes": {
          "Wire Gauge": "19 AWG",
          "Spool Weight": "20 kg"
        }
      }
    ],
    "pricing": {
      "moq": 1,
      "basePrice": 38500,
      "pricePerUnit": "per spool (25kg)",
      "tierPricing": [
        {
          "minQty": 1,
          "price": 38500
        },
        {
          "minQty": 5,
          "price": 36200
        },
        {
          "minQty": 15,
          "price": 34000
        }
      ]
    },
    "stock": 165,
    "minOrderQty": 1,
    "weightKg": 25,
    "dimensionsCm": {
      "length": 28,
      "width": 28,
      "height": 22
    },
    "featured": true,
    "published": true,
    "specSheetUrl": "/specs/class-200-pai.pdf",
    "metaTitle": "Class 200°C PAI Heavy-Build Copper Magnet Wire | Time Engineering PLC",
    "metaDescription": "Class 200 PAI enameled copper magnet wire for heavy traction and hermetic refrigeration motors conforming to IEC 60317-26.",
    "seo": {
      "metaTitle": "Class 200°C PAI Heavy-Build Copper Magnet Wire | Time Engineering PLC",
      "metaDescription": "Class 200 PAI enameled copper magnet wire for heavy traction and hermetic refrigeration motors conforming to IEC 60317-26.",
      "keywords": [
        "magnet wire",
        "Class 200",
        "PAI",
        "traction motors",
        "hermetic wire",
        "IEC 60317-26"
      ]
    }
  },
  {
    "leadTime": "In-Stock / 24-48h Dispatch",
    "isRfqOnly": false,
    "relatedProductIds": [],
    "documents": [],
    "status": "published",
    "showPrice": true,
    "cardStyle": "detailed",
    "isNewArrival": false,
    "id": "prod-enameled-aluminum-wire",
    "name": "Class 180°C Enameled Aluminum Magnet Wire",
    "sku": "TE-MW-AL-180",
    "slug": "class-180c-enameled-aluminum-magnet-wire",
    "shortDescription": "Lightweight, cost-effective enameled aluminum wire for distribution transformers, reactors, and microwave coils.",
    "longDescription": "<h3>Optimal Cost and Weight Savings for Transformers</h3><p>Manufactured from electrical-grade EC aluminum (purity ≥ 99.7%), this wire offers significant weight reduction and lower raw material expenditure while retaining Class H 180°C thermal stability under IEC 60317-15 standards.</p>",
    "images": [
      "https://images.unsplash.com/photo-1544724569-5f546fd6f2b5?auto=format&fit=crop&w=1000&q=80"
    ],
    "categoryId": "cat-magnet-wire",
    "categoryName": "Magnet & Winding Wire",
    "secondaryCategoryIds": [
      "cat-transformers"
    ],
    "tags": [
      "aluminum wire",
      "magnet wire",
      "Class H",
      "IEC 60317-15"
    ],
    "brand": "VoltPulse by Time Engineering PLC",
    "attributes": {
      "Conductor": "Electrical Grade Aluminum (EC ≥ 99.7%)",
      "Thermal Class": "Class H (180°C)",
      "Standards Compliance": "IEC 60317-15",
      "Breakdown Voltage": "> 6,000 Volts"
    },
    "variants": [
      {
        "id": "v-al-14awg",
        "name": "14 AWG (1.63 mm) - 15kg Spool",
        "sku": "TE-AL-14-15K",
        "price": 14500,
        "stock": 110,
        "attributes": {
          "Wire Gauge": "14 AWG",
          "Spool Weight": "15 kg"
        }
      }
    ],
    "pricing": {
      "moq": 1,
      "basePrice": 14500,
      "pricePerUnit": "per spool (15kg)",
      "tierPricing": [
        {
          "minQty": 1,
          "price": 14500
        },
        {
          "minQty": 10,
          "price": 13200
        }
      ]
    },
    "stock": 110,
    "minOrderQty": 1,
    "weightKg": 15,
    "dimensionsCm": {
      "length": 25,
      "width": 25,
      "height": 20
    },
    "featured": false,
    "published": true,
    "metaTitle": "Class 180°C Enameled Aluminum Magnet Wire | Time Engineering PLC",
    "metaDescription": "Cost-effective enameled aluminum winding wire for transformers and ballast coils in Ethiopia.",
    "seo": {
      "metaTitle": "Class 180°C Enameled Aluminum Magnet Wire | Time Engineering PLC",
      "metaDescription": "Cost-effective enameled aluminum winding wire for transformers and ballast coils in Ethiopia.",
      "keywords": [
        "aluminum wire",
        "magnet wire",
        "Class H",
        "IEC 60317-15"
      ]
    }
  },
  {
    "leadTime": "In-Stock / 24-48h Dispatch",
    "isRfqOnly": false,
    "relatedProductIds": [],
    "documents": [],
    "status": "published",
    "showPrice": true,
    "cardStyle": "detailed",
    "isNewArrival": false,
    "id": "prod-rectangular-copper-strip",
    "name": "Paper-Covered & Enameled Rectangular Copper Strip",
    "sku": "TE-MW-RECT-CU",
    "slug": "paper-covered-enameled-rectangular-copper-strip",
    "shortDescription": "Flat and rectangular copper strip conductors for power transformers, reactors, and large stator bars.",
    "longDescription": "<h3>Heavy Section Conductors for Power Transformers</h3><p>Supplied with high-density Nomex® or thermally upgraded Kraft electrical paper wrapping, or dual-enamel insulation. Designed for tight winding radii and minimal eddy current losses in utility-scale step-down transformers.</p>",
    "images": [
      "https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=1000&q=80"
    ],
    "categoryId": "cat-magnet-wire",
    "categoryName": "Magnet & Winding Wire",
    "secondaryCategoryIds": [
      "cat-transformers"
    ],
    "tags": [
      "rectangular wire",
      "copper strip",
      "transformer winding",
      "Nomex"
    ],
    "brand": "VoltPulse by Time Engineering PLC",
    "attributes": {
      "Conductor": "Cu-ETP (Purity ≥ 99.99%)",
      "Insulation": "Multi-layer Thermally Upgraded Kraft / Nomex®",
      "Standard": "IEC 60317-27"
    },
    "variants": [
      {
        "id": "v-rect-3x8",
        "name": "3.00 mm x 8.00 mm - 50kg Drum",
        "sku": "TE-RECT-3X8-50K",
        "price": 68000,
        "stock": 45,
        "attributes": {
          "Dimensions": "3x8 mm",
          "Weight": "50 kg"
        }
      }
    ],
    "pricing": {
      "moq": 1,
      "basePrice": 68000,
      "pricePerUnit": "per 50kg reel",
      "tierPricing": [
        {
          "minQty": 1,
          "price": 68000
        },
        {
          "minQty": 4,
          "price": 63500
        }
      ]
    },
    "stock": 45,
    "minOrderQty": 1,
    "weightKg": 50,
    "dimensionsCm": {
      "length": 35,
      "width": 35,
      "height": 30
    },
    "featured": false,
    "published": true,
    "metaTitle": "Paper-Covered Rectangular Copper Strip | Time Engineering PLC",
    "metaDescription": "Rectangular copper strip for high-voltage power transformer windings and generator stators.",
    "seo": {
      "metaTitle": "Paper-Covered Rectangular Copper Strip | Time Engineering PLC",
      "metaDescription": "Rectangular copper strip for high-voltage power transformer windings and generator stators.",
      "keywords": [
        "rectangular wire",
        "copper strip",
        "transformer winding",
        "Nomex"
      ]
    }
  },
  {
    "leadTime": "In-Stock / 24-48h Dispatch",
    "isRfqOnly": false,
    "relatedProductIds": [],
    "documents": [],
    "status": "published",
    "showPrice": true,
    "cardStyle": "detailed",
    "isNewArrival": true,
    "id": "prod-submersible-pump-wire",
    "name": "Submersible Motor Polypropylene Winding Wire (Water-Proof)",
    "sku": "TE-SW-PP-100",
    "slug": "submersible-motor-polypropylene-winding-wire-water-proof",
    "shortDescription": "Water-impermeable modified polypropylene insulated winding wire engineered for deep-well water pumps.",
    "longDescription": "<h3>Hydrostatic Pressure Rated for Agricultural & Municipal Boreholes</h3><p>The VoltPulse submersible pump motor wire features a solid oxygen-free copper core insulated with high-molecular modified Polypropylene (PP) and an external Polyamide jacket. Tested under continuous 50 bar hydrostatic pressure without insulation breakdown.</p><ul><li><strong>Zero Moisture Absorption:</strong> Eliminates insulation swelling and electrical tracking in submerged conditions.</li><li><strong>Deep-Well Performance:</strong> Proven reliability in Ethiopian Rift Valley borehole depths exceeding 350 meters.</li><li><strong>High Dielectric Strength:</strong> Submerged spark tested at 6,000V AC.</li></ul>",
    "images": [
      "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1544724569-5f546fd6f2b5?auto=format&fit=crop&w=1000&q=80"
    ],
    "categoryId": "cat-submersible-wire",
    "categoryName": "Submersible Motor Wire",
    "secondaryCategoryIds": [
      "cat-electric-motors"
    ],
    "tags": [
      "submersible wire",
      "pump wire",
      "polypropylene",
      "borehole wire",
      "deep-well motor"
    ],
    "brand": "VoltPulse by Time Engineering PLC",
    "attributes": {
      "Conductor": "Solid Cu-ETP (Cu ≥ 99.99%)",
      "Insulation": "Modified Polypropylene (PP) + Polyamide Jacket",
      "Thermal Rating": "90°C Submerged / 105°C Air",
      "Hydrostatic Rating": "Tested to 50 bar (500m water depth)",
      "Water Absorption": "< 0.01% after 72 hours immersion"
    },
    "variants": [
      {
        "id": "v-sub-16",
        "name": "1.60 mm Conductor - 1,000m Reel",
        "sku": "TE-SW-16-1000M",
        "price": 34500,
        "stock": 65,
        "attributes": {
          "Diameter": "1.60 mm",
          "Length": "1000 m"
        }
      },
      {
        "id": "v-sub-20",
        "name": "2.00 mm Conductor - 1,000m Reel",
        "sku": "TE-SW-20-1000M",
        "price": 42000,
        "stock": 50,
        "attributes": {
          "Diameter": "2.00 mm",
          "Length": "1000 m"
        }
      },
      {
        "id": "v-sub-25",
        "name": "2.50 mm Conductor - 1,000m Reel",
        "sku": "TE-SW-25-1000M",
        "price": 56000,
        "stock": 40,
        "attributes": {
          "Diameter": "2.50 mm",
          "Length": "1000 m"
        }
      }
    ],
    "pricing": {
      "moq": 1,
      "basePrice": 34500,
      "pricePerUnit": "per 1,000m reel",
      "tierPricing": [
        {
          "minQty": 1,
          "price": 34500
        },
        {
          "minQty": 3,
          "price": 32000
        },
        {
          "minQty": 10,
          "price": 29800
        }
      ]
    },
    "stock": 155,
    "minOrderQty": 1,
    "weightKg": 28,
    "dimensionsCm": {
      "length": 32,
      "width": 32,
      "height": 26
    },
    "featured": true,
    "published": true,
    "metaTitle": "Submersible Motor Polypropylene Winding Wire | Time Engineering PLC",
    "metaDescription": "Water-proof polypropylene winding wire for deep-well submersible pumps in Ethiopia. Tested to 50 bar hydrostatic pressure.",
    "seo": {
      "metaTitle": "Submersible Motor Polypropylene Winding Wire | Time Engineering PLC",
      "metaDescription": "Water-proof polypropylene winding wire for deep-well submersible pumps in Ethiopia. Tested to 50 bar hydrostatic pressure.",
      "keywords": [
        "submersible wire",
        "pump wire",
        "polypropylene",
        "borehole wire",
        "deep-well motor"
      ]
    }
  },
  {
    "leadTime": "In-Stock / 24-48h Dispatch",
    "isRfqOnly": false,
    "relatedProductIds": [],
    "documents": [],
    "status": "published",
    "showPrice": true,
    "cardStyle": "detailed",
    "isNewArrival": false,
    "id": "prod-pa-double-insulated-submersible-wire",
    "name": "Polyamide Double-Insulated High-Depth Submersible Wire",
    "sku": "TE-SW-PA-200",
    "slug": "polyamide-double-insulated-high-depth-submersible-wire",
    "shortDescription": "Heavy-duty dual nylon/polyamide jacketed wire for agricultural irrigation boreholes operating at depths up to 600m.",
    "longDescription": "<h3>Engineered for High-Pressure Agricultural Wells</h3><p>Designed for ultra-deep submersible motors where extreme hydrostatic head and abrasive sand particle suspension require reinforced physical sheath toughness alongside zero moisture penetration.</p>",
    "images": [
      "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1000&q=80"
    ],
    "categoryId": "cat-submersible-wire",
    "categoryName": "Submersible Motor Wire",
    "tags": [
      "submersible",
      "nylon jacket",
      "borehole",
      "irrigation"
    ],
    "brand": "VoltPulse by Time Engineering PLC",
    "attributes": {
      "Conductor": "Annealed Electrolytic Copper",
      "Sheath": "Dual Extruded Polyamide (Nylon 12)",
      "Max Depth": "Up to 600 meters",
      "Test Voltage": "8 kV Spark Tested"
    },
    "variants": [
      {
        "id": "v-pa-22",
        "name": "2.20 mm - 1,000m Reel",
        "sku": "TE-SW-PA22-1000",
        "price": 48500,
        "stock": 35,
        "attributes": {
          "Diameter": "2.20 mm",
          "Length": "1000 m"
        }
      }
    ],
    "pricing": {
      "moq": 1,
      "basePrice": 48500,
      "pricePerUnit": "per reel (1000m)",
      "tierPricing": [
        {
          "minQty": 1,
          "price": 48500
        },
        {
          "minQty": 5,
          "price": 45000
        }
      ]
    },
    "stock": 35,
    "minOrderQty": 1,
    "weightKg": 34,
    "dimensionsCm": {
      "length": 34,
      "width": 34,
      "height": 28
    },
    "featured": false,
    "published": true,
    "metaTitle": "Polyamide Double-Insulated Submersible Wire | Time Engineering PLC",
    "metaDescription": "Dual-jacketed submersible motor winding wire for ultra-deep agricultural boreholes across Ethiopia.",
    "seo": {
      "metaTitle": "Polyamide Double-Insulated Submersible Wire | Time Engineering PLC",
      "metaDescription": "Dual-jacketed submersible motor winding wire for ultra-deep agricultural boreholes across Ethiopia.",
      "keywords": [
        "submersible",
        "nylon jacket",
        "borehole",
        "irrigation"
      ]
    }
  },
  {
    "leadTime": "In-Stock / 24-48h Dispatch",
    "isRfqOnly": false,
    "relatedProductIds": [],
    "documents": [],
    "status": "published",
    "showPrice": true,
    "cardStyle": "detailed",
    "isNewArrival": false,
    "id": "prod-flat-submersible-drop-cable",
    "name": "3-Core Rubber Flat Submersible Pump Power Drop Cable",
    "sku": "TE-SW-FLAT-3C",
    "slug": "3-core-rubber-flat-submersible-pump-power-drop-cable",
    "shortDescription": "Heavy-duty continuous submersion EPR/Chloroprene flat power cable for connecting submersible pumps to wellheads.",
    "longDescription": "<h3>Continuous Submersion Power Feed for Borehole Pumps</h3><p>Manufactured with finely stranded flexible Class 5 copper conductors, Ethylene Propylene Rubber (EPR) insulation, and an oil-and-water resistant Chloroprene outer sheath. Flat profile fits neatly within borehole casing clearances.</p>",
    "images": [
      "https://images.unsplash.com/photo-1544724569-5f546fd6f2b5?auto=format&fit=crop&w=1000&q=80"
    ],
    "categoryId": "cat-submersible-wire",
    "categoryName": "Submersible Motor Wire",
    "secondaryCategoryIds": [
      "cat-power-cables"
    ],
    "tags": [
      "flat cable",
      "drop cable",
      "submersible pump cable",
      "EPR"
    ],
    "brand": "VoltPulse by Time Engineering PLC",
    "attributes": {
      "Conductor": "Class 5 Flexible Plain Copper",
      "Insulation": "EPR Rubber Type EI4",
      "Sheath": "Heavy Duty PCP / Chloroprene Rubber",
      "Voltage Rating": "450/750V"
    },
    "variants": [
      {
        "id": "v-flat-3x6",
        "name": "3x6 mm² - 500m Drum",
        "sku": "TE-FLAT-3X6-500",
        "price": 89000,
        "stock": 25,
        "attributes": {
          "Size": "3x6 mm²",
          "Length": "500 m"
        }
      },
      {
        "id": "v-flat-3x10",
        "name": "3x10 mm² - 500m Drum",
        "sku": "TE-FLAT-3X10-500",
        "price": 142000,
        "stock": 18,
        "attributes": {
          "Size": "3x10 mm²",
          "Length": "500 m"
        }
      }
    ],
    "pricing": {
      "moq": 1,
      "basePrice": 89000,
      "pricePerUnit": "per 500m drum",
      "tierPricing": [
        {
          "minQty": 1,
          "price": 89000
        },
        {
          "minQty": 3,
          "price": 84000
        }
      ]
    },
    "stock": 43,
    "minOrderQty": 1,
    "weightKg": 120,
    "dimensionsCm": {
      "length": 65,
      "width": 65,
      "height": 50
    },
    "featured": false,
    "published": true,
    "metaTitle": "3-Core Flat Submersible Pump Power Cable | Time Engineering PLC",
    "metaDescription": "Heavy-duty EPR flat drop cable for deep-well submersible pumps in Ethiopia.",
    "seo": {
      "metaTitle": "3-Core Flat Submersible Pump Power Cable | Time Engineering PLC",
      "metaDescription": "Heavy-duty EPR flat drop cable for deep-well submersible pumps in Ethiopia.",
      "keywords": [
        "flat cable",
        "drop cable",
        "submersible pump cable",
        "EPR"
      ]
    }
  },
  {
    "leadTime": "In-Stock / 24-48h Dispatch",
    "isRfqOnly": false,
    "relatedProductIds": [],
    "documents": [],
    "status": "published",
    "showPrice": true,
    "cardStyle": "detailed",
    "isNewArrival": true,
    "id": "prod-xlpe-armored-cable-4core",
    "name": "0.6/1kV 4-Core Copper XLPE SWA Armored Industrial Power Cable",
    "sku": "TE-PC-061-4C-SWA",
    "slug": "06-1kv-4-core-copper-xlpe-swa-armored-industrial-power-cable",
    "shortDescription": "Heavy-duty multi-core industrial feeder cable with galvanized steel wire armor for underground direct burial.",
    "longDescription": "<h3>Rugged Mechanical and Dielectric Protection</h3><p>Conforming with IEC 60502-1, this armored low-voltage power cable features multi-strand electrolytic copper conductors insulated with cross-linked polyethylene (XLPE) rated for 90°C continuous conductor operation. Bedded in extruded PVC with heavy galvanized Steel Wire Armor (SWA) and flame-retardant UV-stabilized outer sheath.</p>",
    "images": [
      "https://images.unsplash.com/photo-1498084393753-b411b2d26b34?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1544724569-5f546fd6f2b5?auto=format&fit=crop&w=1000&q=80"
    ],
    "categoryId": "cat-power-cables",
    "categoryName": "Power & Industrial Cables",
    "tags": [
      "power cable",
      "XLPE",
      "SWA",
      "armored cable",
      "IEC 60502-1",
      "underground cable"
    ],
    "brand": "VoltPulse by Time Engineering PLC",
    "attributes": {
      "Conductor": "Stranded Plain Annealed Copper Class 2",
      "Insulation": "Cross-Linked Polyethylene (XLPE rated 90°C)",
      "Armoring": "Galvanized Steel Wire Armor (SWA)",
      "Outer Sheath": "Flame-Retardant PVC Type ST2",
      "Voltage Rating": "0.6 / 1.0 (1.2) kV",
      "Standard": "IEC 60502-1, BS 5467"
    },
    "variants": [
      {
        "id": "v-4x35",
        "name": "4x35 mm² - 500m Drum",
        "sku": "TE-PC-4X35-500",
        "price": 165000,
        "stock": 30,
        "attributes": {
          "Size": "4x35 mm²",
          "Length": "500 m"
        }
      },
      {
        "id": "v-4x70",
        "name": "4x70 mm² - 500m Drum",
        "sku": "TE-PC-4X70-500",
        "price": 310000,
        "stock": 22,
        "attributes": {
          "Size": "4x70 mm²",
          "Length": "500 m"
        }
      },
      {
        "id": "v-4x120",
        "name": "4x120 mm² - 500m Drum",
        "sku": "TE-PC-4X120-500",
        "price": 520000,
        "stock": 15,
        "attributes": {
          "Size": "4x120 mm²",
          "Length": "500 m"
        }
      }
    ],
    "pricing": {
      "moq": 1,
      "basePrice": 165000,
      "pricePerUnit": "per 500m drum",
      "tierPricing": [
        {
          "minQty": 1,
          "price": 165000
        },
        {
          "minQty": 2,
          "price": 156000
        },
        {
          "minQty": 5,
          "price": 148000
        }
      ]
    },
    "stock": 67,
    "minOrderQty": 1,
    "weightKg": 280,
    "dimensionsCm": {
      "length": 90,
      "width": 90,
      "height": 75
    },
    "featured": true,
    "published": true,
    "metaTitle": "0.6/1kV 4-Core Copper XLPE SWA Armored Power Cable | Time Engineering PLC",
    "metaDescription": "Heavy-duty 4-core XLPE steel wire armored copper power cables in Ethiopia. Direct underground burial certified IEC 60502-1.",
    "seo": {
      "metaTitle": "0.6/1kV 4-Core Copper XLPE SWA Armored Power Cable | Time Engineering PLC",
      "metaDescription": "Heavy-duty 4-core XLPE steel wire armored copper power cables in Ethiopia. Direct underground burial certified IEC 60502-1.",
      "keywords": [
        "power cable",
        "XLPE",
        "SWA",
        "armored cable",
        "IEC 60502-1",
        "underground cable"
      ]
    }
  },
  {
    "leadTime": "In-Stock / 24-48h Dispatch",
    "isRfqOnly": false,
    "relatedProductIds": [],
    "documents": [],
    "status": "published",
    "showPrice": true,
    "cardStyle": "detailed",
    "isNewArrival": false,
    "id": "prod-mv-33kv-armored-cable",
    "name": "33kV Medium-Voltage Single-Core XLPE Insulated Underground Cable",
    "sku": "TE-PC-33KV-1C",
    "slug": "33kv-medium-voltage-single-core-xlpe-underground-cable",
    "shortDescription": "Utility-grade 33kV high-dielectric power cable for substation interconnects and primary grid distribution.",
    "longDescription": "<h3>Utility-Grade Medium Voltage Transmission</h3><p>Conforming with IEC 60502-2, this cable incorporates triple-extruded semiconductor screens, super-clean XLPE insulation, metallic copper screen tape, and aluminum wire armor (AWA) for single-core low induction losses.</p>",
    "images": [
      "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1000&q=80"
    ],
    "categoryId": "cat-power-cables",
    "categoryName": "Power & Industrial Cables",
    "secondaryCategoryIds": [
      "cat-transformers"
    ],
    "tags": [
      "33kV cable",
      "MV cable",
      "substation",
      "utility cable",
      "IEC 60502-2"
    ],
    "brand": "VoltPulse by Time Engineering PLC",
    "attributes": {
      "Voltage Rating": "19/33 (36) kV",
      "Insulation": "Dry Cured Cross-Linked Polyethylene (XLPE)",
      "Screen": "Helical Copper Tape Screen",
      "Armoring": "Aluminum Wire Armor (AWA)",
      "Standards": "IEC 60502-2, EEP Technical Specs"
    },
    "variants": [
      {
        "id": "v-33kv-1x185",
        "name": "1x185 mm² Cu/XLPE/AWA - 1,000m Drum",
        "sku": "TE-MV-33-185-1K",
        "price": 850000,
        "stock": 12,
        "attributes": {
          "Size": "1x185 mm²",
          "Length": "1000 m"
        }
      }
    ],
    "pricing": {
      "moq": 1,
      "basePrice": 850000,
      "pricePerUnit": "per 1,000m drum",
      "tierPricing": [
        {
          "minQty": 1,
          "price": 850000
        },
        {
          "minQty": 3,
          "price": 810000
        }
      ]
    },
    "stock": 12,
    "minOrderQty": 1,
    "weightKg": 650,
    "dimensionsCm": {
      "length": 140,
      "width": 140,
      "height": 110
    },
    "featured": false,
    "published": true,
    "metaTitle": "33kV Medium-Voltage Single-Core XLPE Cable | Time Engineering PLC",
    "metaDescription": "33kV underground utility cable conforming to IEC 60502-2 for Ethiopian electrical substation interconnects.",
    "seo": {
      "metaTitle": "33kV Medium-Voltage Single-Core XLPE Cable | Time Engineering PLC",
      "metaDescription": "33kV underground utility cable conforming to IEC 60502-2 for Ethiopian electrical substation interconnects.",
      "keywords": [
        "33kV cable",
        "MV cable",
        "substation",
        "utility cable",
        "IEC 60502-2"
      ]
    }
  },
  {
    "leadTime": "In-Stock / 24-48h Dispatch",
    "isRfqOnly": false,
    "relatedProductIds": [],
    "documents": [],
    "status": "published",
    "showPrice": true,
    "cardStyle": "detailed",
    "isNewArrival": false,
    "id": "prod-flexible-rubber-trailing-cable",
    "name": "Heavy-Duty EPR/PCP Flexible Rubber Trailing Cable (H07RN-F)",
    "sku": "TE-PC-H07RN-F",
    "slug": "heavy-duty-epr-pcp-flexible-rubber-trailing-cable-h07rn-f",
    "shortDescription": "High-flexibility oil, weather, and abrasion resistant rubber cable for gantry cranes, mining, and heavy mobile machinery.",
    "longDescription": "<h3>Tough Flexibility for Demanding Industrial Sites</h3><p>Class 5 fine copper conductors insulated with EPR rubber and jacketed in heavy-duty polychloroprene rubber. Built to endure continuous reeling, dragging across concrete, and chemical exposure in cement and quarry operations.</p>",
    "images": [
      "https://images.unsplash.com/photo-1544724569-5f546fd6f2b5?auto=format&fit=crop&w=1000&q=80"
    ],
    "categoryId": "cat-power-cables",
    "categoryName": "Power & Industrial Cables",
    "tags": [
      "rubber cable",
      "trailing cable",
      "H07RN-F",
      "crane cable"
    ],
    "brand": "VoltPulse by Time Engineering PLC",
    "attributes": {
      "Conductor": "Class 5 Flexible Tinned/Plain Copper",
      "Insulation": "EPR Rubber Type EI4",
      "Sheath": "Heavy Duty PCP Rubber EM2",
      "Standard": "IEC 60245, EN 50525-2-21"
    },
    "variants": [
      {
        "id": "v-h07-4x16",
        "name": "4x16 mm² - 100m Roll",
        "sku": "TE-H07-4X16-100",
        "price": 46000,
        "stock": 40,
        "attributes": {
          "Size": "4x16 mm²",
          "Length": "100 m"
        }
      }
    ],
    "pricing": {
      "moq": 1,
      "basePrice": 46000,
      "pricePerUnit": "per 100m roll",
      "tierPricing": [
        {
          "minQty": 1,
          "price": 46000
        },
        {
          "minQty": 5,
          "price": 42500
        }
      ]
    },
    "stock": 40,
    "minOrderQty": 1,
    "weightKg": 55,
    "dimensionsCm": {
      "length": 50,
      "width": 50,
      "height": 35
    },
    "featured": false,
    "published": true,
    "metaTitle": "Heavy-Duty EPR Flexible Rubber Trailing Cable | Time Engineering PLC",
    "metaDescription": "H07RN-F industrial rubber trailing cable for cranes, mining machinery, and heavy mobile equipment in Ethiopia.",
    "seo": {
      "metaTitle": "Heavy-Duty EPR Flexible Rubber Trailing Cable | Time Engineering PLC",
      "metaDescription": "H07RN-F industrial rubber trailing cable for cranes, mining machinery, and heavy mobile equipment in Ethiopia.",
      "keywords": [
        "rubber cable",
        "trailing cable",
        "H07RN-F",
        "crane cable"
      ]
    }
  },
  {
    "leadTime": "In-Stock / 24-48h Dispatch",
    "isRfqOnly": false,
    "relatedProductIds": [],
    "documents": [],
    "status": "published",
    "showPrice": true,
    "cardStyle": "detailed",
    "isNewArrival": false,
    "id": "prod-pvc-single-core-building-wire",
    "name": "Flame-Retardant Single-Core PVC Insulated Copper Building Wire",
    "sku": "TE-PC-THHN-CU",
    "slug": "flame-retardant-single-core-pvc-insulated-copper-building-wire",
    "shortDescription": "High-conductivity single-core wiring for motor control centers, factory distribution conduit, and commercial switchboards.",
    "longDescription": "<h3>Reliable Low-Voltage Panel and Conduit Wiring</h3><p>Manufactured with 99.99% pure annealed copper and heat-resistant, flame-retardant PVC insulation. Conforms to IEC 60227 and UL 83 standards.</p>",
    "images": [
      "https://images.unsplash.com/photo-1544724569-5f546fd6f2b5?auto=format&fit=crop&w=1000&q=80"
    ],
    "categoryId": "cat-power-cables",
    "categoryName": "Power & Industrial Cables",
    "tags": [
      "building wire",
      "conduit wire",
      "PVC single core",
      "THHN"
    ],
    "brand": "VoltPulse by Time Engineering PLC",
    "attributes": {
      "Conductor": "Solid or Stranded Plain Copper",
      "Insulation": "Flame-Retardant PVC (70°C / 90°C)",
      "Standard": "IEC 60227-3, BS 6004"
    },
    "variants": [
      {
        "id": "v-pvc-1x4",
        "name": "1x4 mm² (Red/Black/Earth) - 100m Coil",
        "sku": "TE-PVC-1X4-100",
        "price": 5800,
        "stock": 250,
        "attributes": {
          "Size": "1x4 mm²",
          "Length": "100 m"
        }
      },
      {
        "id": "v-pvc-1x10",
        "name": "1x10 mm² - 100m Coil",
        "sku": "TE-PVC-1X10-100",
        "price": 13500,
        "stock": 180,
        "attributes": {
          "Size": "1x10 mm²",
          "Length": "100 m"
        }
      }
    ],
    "pricing": {
      "moq": 1,
      "basePrice": 5800,
      "pricePerUnit": "per 100m coil",
      "tierPricing": [
        {
          "minQty": 1,
          "price": 5800
        },
        {
          "minQty": 10,
          "price": 5200
        },
        {
          "minQty": 50,
          "price": 4750
        }
      ]
    },
    "stock": 430,
    "minOrderQty": 1,
    "weightKg": 6,
    "dimensionsCm": {
      "length": 28,
      "width": 28,
      "height": 10
    },
    "featured": false,
    "published": true,
    "metaTitle": "Single-Core PVC Insulated Copper Building Wire | Time Engineering PLC",
    "metaDescription": "Flame-retardant single-core copper conduit and panel wire conforming to IEC 60227 in Ethiopia.",
    "seo": {
      "metaTitle": "Single-Core PVC Insulated Copper Building Wire | Time Engineering PLC",
      "metaDescription": "Flame-retardant single-core copper conduit and panel wire conforming to IEC 60227 in Ethiopia.",
      "keywords": [
        "building wire",
        "conduit wire",
        "PVC single core",
        "THHN"
      ]
    }
  },
  {
    "leadTime": "In-Stock / 24-48h Dispatch",
    "isRfqOnly": false,
    "relatedProductIds": [],
    "documents": [],
    "status": "published",
    "showPrice": true,
    "cardStyle": "detailed",
    "isNewArrival": true,
    "id": "prod-dry-type-transformer-1000kva",
    "name": "1000 kVA 11kV/415V Cast Resin Dry-Type Distribution Transformer",
    "sku": "TE-TR-1000-CR",
    "slug": "1000-kva-11kv-415v-cast-resin-dry-type-distribution-transformer",
    "shortDescription": "Fire-safe, maintenance-free epoxy vacuum-cast resin transformer engineered for factories, hospitals, and high-rise commercial facilities.",
    "longDescription": "<h3>Zero Fire Hazard Distribution for Indoor Substations</h3><p>Conforming with IEC 60076-11, this 1000 kVA cast resin dry-type transformer features vacuum encapsulated high-voltage windings using fiberglass-reinforced epoxy resin. Completely non-flammable and self-extinguishing, eliminating fire barriers and oil containment bunds.</p><ul><li><strong>High Impulse Withstand:</strong> Bil 75kV impulse rating with high dielectric strength.</li><li><strong>F2 / C2 / E2 Environmental Class:</strong> Resists severe condensation, heavy dust pollution, and ambient temperatures up to 50°C.</li><li><strong>IP31 Enclosure:</strong> Includes forced-air cross-flow cooling fans providing up to 25% temporary continuous overload capacity.</li></ul>",
    "images": [
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1000&q=80"
    ],
    "categoryId": "cat-transformers",
    "categoryName": "Transformers & Substations",
    "tags": [
      "dry-type transformer",
      "cast resin",
      "1000 kVA",
      "11kV transformer",
      "IEC 60076-11",
      "fire safe"
    ],
    "brand": "VoltPulse by Time Engineering PLC",
    "attributes": {
      "Rated Power": "1000 kVA (AN) / 1250 kVA (AF forced cooling)",
      "Primary Voltage": "11,000 Volts (11 kV) ± 2x2.5%",
      "Secondary Voltage": "415 / 240 Volts (3-Phase 4-Wire)",
      "Vector Group": "Dyn11",
      "Insulation Class": "Class F (155°C) / Class H (180°C)",
      "Partial Discharge": "< 10 pC at 1.30 Um",
      "Standards Compliance": "IEC 60076-11, CENELEC HD 464 S1"
    },
    "variants": [
      {
        "id": "v-tr-1000-ip00",
        "name": "1000 kVA - Unenclosed Core & Coils (IP00)",
        "sku": "TE-TR-1000-IP00",
        "price": 1650000,
        "stock": 4,
        "attributes": {
          "Protection": "IP00 Indoor Kiosk",
          "Cooling": "AN Natural Air"
        }
      },
      {
        "id": "v-tr-1000-ip31",
        "name": "1000 kVA - With IP31 Ventilated Enclosure & PT100 Controller",
        "sku": "TE-TR-1000-IP31",
        "price": 1820000,
        "stock": 3,
        "attributes": {
          "Protection": "IP31 Sheet Steel",
          "Cooling": "AF Forced Air Fans"
        }
      }
    ],
    "pricing": {
      "moq": 1,
      "basePrice": 1650000,
      "pricePerUnit": "per completed unit",
      "tierPricing": [
        {
          "minQty": 1,
          "price": 1650000
        },
        {
          "minQty": 2,
          "price": 1580000
        },
        {
          "minQty": 4,
          "price": 1510000
        }
      ]
    },
    "stock": 7,
    "minOrderQty": 1,
    "weightKg": 3850,
    "dimensionsCm": {
      "length": 180,
      "width": 110,
      "height": 195
    },
    "featured": true,
    "published": true,
    "metaTitle": "1000 kVA 11kV Cast Resin Dry-Type Transformer | Time Engineering PLC",
    "metaDescription": "Cast resin dry-type distribution transformers conforming to IEC 60076-11. Fire-safe, non-flammable for industrial plants in Ethiopia.",
    "seo": {
      "metaTitle": "1000 kVA 11kV Cast Resin Dry-Type Transformer | Time Engineering PLC",
      "metaDescription": "Cast resin dry-type distribution transformers conforming to IEC 60076-11. Fire-safe, non-flammable for industrial plants in Ethiopia.",
      "keywords": [
        "dry-type transformer",
        "cast resin",
        "1000 kVA",
        "11kV transformer",
        "IEC 60076-11",
        "fire safe"
      ]
    }
  },
  {
    "leadTime": "In-Stock / 24-48h Dispatch",
    "isRfqOnly": false,
    "relatedProductIds": [],
    "documents": [],
    "status": "published",
    "showPrice": true,
    "cardStyle": "detailed",
    "isNewArrival": false,
    "id": "prod-oil-immersed-transformer-2500kva",
    "name": "2500 kVA 33kV/400V ONAN Oil-Immersed Step-Down Utility Transformer",
    "sku": "TE-TR-2500-OIL",
    "slug": "2500-kva-33kv-400v-onan-oil-immersed-step-down-utility-transformer",
    "shortDescription": "Hermetically sealed corrugated tank distribution transformer with high-grade mineral insulating oil for utility substation grids.",
    "longDescription": "<h3>Utility-Scale Step-Down Power Distribution</h3><p>Engineered for Ethiopian Electric Power (EEP) and Ethiopian Electric Utility (EEU) standard 33kV distribution networks. Built with high-permeability grain-oriented silicon steel (CRGO) cores and vacuum degassed mineral oil conforming to IEC 60296.</p>",
    "images": [
      "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1000&q=80"
    ],
    "categoryId": "cat-transformers",
    "categoryName": "Transformers & Substations",
    "tags": [
      "oil transformer",
      "2500 kVA",
      "33kV",
      "step-down",
      "utility transformer"
    ],
    "brand": "VoltPulse by Time Engineering PLC",
    "attributes": {
      "Capacity": "2500 kVA ONAN",
      "HV Voltage": "33,000 V (33 kV)",
      "LV Voltage": "400 V / 230 V",
      "Cooling": "ONAN (Mineral Oil)",
      "Vector": "Dyn11",
      "Standard": "IEC 60076"
    },
    "variants": [
      {
        "id": "v-oil-2500",
        "name": "2500 kVA 33/0.4kV Complete Substation Unit",
        "sku": "TE-OIL-2500-33",
        "price": 3450000,
        "stock": 2,
        "attributes": {
          "Capacity": "2500 kVA",
          "Voltage": "33kV/400V"
        }
      }
    ],
    "pricing": {
      "moq": 1,
      "basePrice": 3450000,
      "pricePerUnit": "per completed unit",
      "tierPricing": [
        {
          "minQty": 1,
          "price": 3450000
        },
        {
          "minQty": 2,
          "price": 3280000
        }
      ]
    },
    "stock": 2,
    "minOrderQty": 1,
    "weightKg": 6400,
    "dimensionsCm": {
      "length": 240,
      "width": 170,
      "height": 230
    },
    "featured": false,
    "published": true,
    "metaTitle": "2500 kVA 33kV/400V Oil-Immersed Step-Down Transformer | Time Engineering PLC",
    "metaDescription": "33kV oil-immersed utility distribution transformer for substation grids in Ethiopia. Certified IEC 60076.",
    "seo": {
      "metaTitle": "2500 kVA 33kV/400V Oil-Immersed Step-Down Transformer | Time Engineering PLC",
      "metaDescription": "33kV oil-immersed utility distribution transformer for substation grids in Ethiopia. Certified IEC 60076.",
      "keywords": [
        "oil transformer",
        "2500 kVA",
        "33kV",
        "step-down",
        "utility transformer"
      ]
    }
  },
  {
    "leadTime": "In-Stock / 24-48h Dispatch",
    "isRfqOnly": false,
    "relatedProductIds": [],
    "documents": [],
    "status": "published",
    "showPrice": true,
    "cardStyle": "detailed",
    "isNewArrival": false,
    "id": "prod-compact-package-substation-500kva",
    "name": "500 kVA 15kV / 400V Outdoor Compact Package Substation (CSS)",
    "sku": "TE-SUB-500-CSS",
    "slug": "500-kva-15kv-400v-outdoor-compact-package-substation",
    "shortDescription": "Weatherproof factory-assembled substation housing HV ring main unit (RMU), transformer, and LV distribution panelboard.",
    "longDescription": "<h3>Plug-and-Play Outdoor Medium-Voltage Substation</h3><p>Designed for rapid deployment at industrial parks, commercial developments, and irrigation projects. IP54 double-skinned galvanized steel kiosk with natural ventilation and internal arc fault safety.</p>",
    "images": [
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80"
    ],
    "categoryId": "cat-transformers",
    "categoryName": "Transformers & Substations",
    "secondaryCategoryIds": [
      "cat-switchgear"
    ],
    "tags": [
      "package substation",
      "CSS",
      "kiosk substation",
      "500 kVA",
      "RMU"
    ],
    "brand": "VoltPulse by Time Engineering PLC",
    "attributes": {
      "Rating": "500 kVA",
      "HV Switchgear": "SF6-free Ring Main Unit (RMU)",
      "Transformer": "500 kVA Hermetically Sealed",
      "LV Board": "6-Way Outgoing MCCB Feeder Panel",
      "Enclosure": "IP54 Outdoor Weatherproof Kiosk"
    },
    "variants": [
      {
        "id": "v-css-500",
        "name": "500 kVA Package Substation Kiosk",
        "sku": "TE-CSS-500",
        "price": 2850000,
        "stock": 2,
        "attributes": {
          "Configuration": "RMU + 500kVA + LV Panel"
        }
      }
    ],
    "pricing": {
      "moq": 1,
      "basePrice": 2850000,
      "pricePerUnit": "per turnkey unit",
      "tierPricing": [
        {
          "minQty": 1,
          "price": 2850000
        },
        {
          "minQty": 2,
          "price": 2720000
        }
      ]
    },
    "stock": 2,
    "minOrderQty": 1,
    "weightKg": 4900,
    "dimensionsCm": {
      "length": 280,
      "width": 200,
      "height": 220
    },
    "featured": false,
    "published": true,
    "metaTitle": "500 kVA Compact Package Substation (CSS) | Time Engineering PLC",
    "metaDescription": "Factory-assembled outdoor package substation for industrial parks and commercial facilities in Ethiopia.",
    "seo": {
      "metaTitle": "500 kVA Compact Package Substation (CSS) | Time Engineering PLC",
      "metaDescription": "Factory-assembled outdoor package substation for industrial parks and commercial facilities in Ethiopia.",
      "keywords": [
        "package substation",
        "CSS",
        "kiosk substation",
        "500 kVA",
        "RMU"
      ]
    }
  },
  {
    "leadTime": "In-Stock / 24-48h Dispatch",
    "isRfqOnly": false,
    "relatedProductIds": [],
    "documents": [],
    "status": "published",
    "showPrice": true,
    "cardStyle": "detailed",
    "isNewArrival": true,
    "id": "prod-ie4-induction-motor-55kw",
    "name": "IE4 Super Premium Efficiency 55kW (75HP) Three-Phase Induction Motor",
    "sku": "TE-MOT-IE4-55KW",
    "slug": "ie4-super-premium-efficiency-55kw-75hp-three-phase-induction-motor",
    "shortDescription": "Ultra-high efficiency cast iron squirrel cage motor engineered for continuous 24/7 industrial pump, fan, and compressor drives.",
    "longDescription": "<h3>Maximum Energy Savings for Industrial Drives</h3><p>Conforming with IEC 60034-30-1 (IE4 Super Premium Efficiency), this motor cuts operating energy costs by up to 14% compared with legacy motors. Features premium-grade magnetic laminations, vacuum-pressure impregnated Class H winding, and oversized SKF deep-groove ball bearings.</p><ul><li><strong>Cast Iron Rigidity:</strong> Rugged EN-GJL-200 housing dampens vibration and withstands harsh factory dust.</li><li><strong>Inverter Duty Rated:</strong> Reinforced dual-layer phase insulation withstands 1,600V peak inverter pulses without partial discharge.</li><li><strong>IP55 / IP66 Weatherproofing:</strong> Sealed terminal box with auxiliary PT100 thermistor sensors embedded in each phase winding.</li></ul>",
    "images": [
      "https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1000&q=80"
    ],
    "categoryId": "cat-electric-motors",
    "categoryName": "Electric Motors & Drives",
    "tags": [
      "electric motor",
      "IE4 motor",
      "55kW motor",
      "three phase motor",
      "induction motor",
      "cast iron motor"
    ],
    "brand": "VoltPulse by Time Engineering PLC",
    "attributes": {
      "Rated Output": "55 kW (75 Horsepower)",
      "Efficiency Class": "IE4 Super Premium (96.2% efficiency)",
      "Synchronous Speed": "1,500 RPM (4-Pole / 50 Hz)",
      "Frame Size": "250M Cast Iron Construction",
      "Mounting Options": "B3 (Foot), B5 (Flange), B35 (Foot & Flange)",
      "Insulation / Temp Rise": "Class H Insulation (180°C) / Class B Rise (80K)",
      "Bearing Specification": "SKF Pre-Greased Heavy Duty 6315 C3",
      "Standards Compliance": "IEC 60034-1, IEC 60034-30-1, CE, ISO 9001"
    },
    "variants": [
      {
        "id": "v-55kw-b3",
        "name": "55kW 4P 400V - B3 Foot Mount",
        "sku": "TE-MOT-55-B3",
        "price": 295000,
        "stock": 12,
        "attributes": {
          "Mounting": "B3 (Foot)",
          "Voltage": "400V/690V Delta/Star"
        }
      },
      {
        "id": "v-55kw-b35",
        "name": "55kW 4P 400V - B35 Foot + Flange Mount",
        "sku": "TE-MOT-55-B35",
        "price": 315000,
        "stock": 8,
        "attributes": {
          "Mounting": "B35 (Foot & Flange)",
          "Voltage": "400V/690V Delta/Star"
        }
      }
    ],
    "pricing": {
      "moq": 1,
      "basePrice": 295000,
      "pricePerUnit": "per motor unit",
      "tierPricing": [
        {
          "minQty": 1,
          "price": 295000
        },
        {
          "minQty": 2,
          "price": 280000
        },
        {
          "minQty": 5,
          "price": 265000
        }
      ]
    },
    "stock": 20,
    "minOrderQty": 1,
    "weightKg": 420,
    "dimensionsCm": {
      "length": 95,
      "width": 55,
      "height": 65
    },
    "featured": true,
    "published": true,
    "metaTitle": "IE4 Super Premium 55kW Induction Motor | Time Engineering PLC",
    "metaDescription": "IE4 super premium efficiency three-phase electric induction motors (55kW/75HP) in Ethiopia. Cast iron frame IP55 certified IEC 60034-30.",
    "seo": {
      "metaTitle": "IE4 Super Premium 55kW Induction Motor | Time Engineering PLC",
      "metaDescription": "IE4 super premium efficiency three-phase electric induction motors (55kW/75HP) in Ethiopia. Cast iron frame IP55 certified IEC 60034-30.",
      "keywords": [
        "electric motor",
        "IE4 motor",
        "55kW motor",
        "three phase motor",
        "induction motor",
        "cast iron motor"
      ]
    }
  },
  {
    "leadTime": "In-Stock / 24-48h Dispatch",
    "isRfqOnly": false,
    "relatedProductIds": [],
    "documents": [],
    "status": "published",
    "showPrice": true,
    "cardStyle": "detailed",
    "isNewArrival": false,
    "id": "prod-ie3-induction-motor-11kw",
    "name": "IE3 Premium Efficiency 11kW (15HP) Cast Iron Three-Phase Motor",
    "sku": "TE-MOT-IE3-11KW",
    "slug": "ie3-premium-efficiency-11kw-15hp-cast-iron-three-phase-motor",
    "shortDescription": "Industrial workhorse motor for pumps, compressors, milling machines, and conveyor belts in manufacturing workshops.",
    "longDescription": "<h3>Reliable Workhorse for Industrial Plants</h3><p>Conforming to IEC 60034-30 IE3 efficiency standards, this 11kW 4-pole motor delivers 91.4% efficiency with low noise and minimal vibration. IP55 enclosure with tropicalized winding insulation.</p>",
    "images": [
      "https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=1000&q=80"
    ],
    "categoryId": "cat-electric-motors",
    "categoryName": "Electric Motors & Drives",
    "tags": [
      "IE3 motor",
      "11kW motor",
      "3-phase motor",
      "cast iron"
    ],
    "brand": "VoltPulse by Time Engineering PLC",
    "attributes": {
      "Power": "11 kW (15 HP)",
      "Speed": "1,460 RPM (4-Pole)",
      "Frame": "160M Cast Iron",
      "Efficiency": "IE3 Premium (91.4%)",
      "Standard": "IEC 60034-1"
    },
    "variants": [
      {
        "id": "v-11kw-b3",
        "name": "11kW 4P 400V - B3 Foot Mount",
        "sku": "TE-MOT-11-B3",
        "price": 82000,
        "stock": 25,
        "attributes": {
          "Mounting": "B3 Foot"
        }
      }
    ],
    "pricing": {
      "moq": 1,
      "basePrice": 82000,
      "pricePerUnit": "per unit",
      "tierPricing": [
        {
          "minQty": 1,
          "price": 82000
        },
        {
          "minQty": 3,
          "price": 77500
        },
        {
          "minQty": 10,
          "price": 73000
        }
      ]
    },
    "stock": 25,
    "minOrderQty": 1,
    "weightKg": 115,
    "dimensionsCm": {
      "length": 65,
      "width": 35,
      "height": 42
    },
    "featured": false,
    "published": true,
    "metaTitle": "IE3 Premium 11kW (15HP) Electric Motor | Time Engineering PLC",
    "metaDescription": "IE3 premium efficiency 11kW induction motor for manufacturing workshops and pumping stations in Ethiopia.",
    "seo": {
      "metaTitle": "IE3 Premium 11kW (15HP) Electric Motor | Time Engineering PLC",
      "metaDescription": "IE3 premium efficiency 11kW induction motor for manufacturing workshops and pumping stations in Ethiopia.",
      "keywords": [
        "IE3 motor",
        "11kW motor",
        "3-phase motor",
        "cast iron"
      ]
    }
  },
  {
    "leadTime": "In-Stock / 24-48h Dispatch",
    "isRfqOnly": false,
    "relatedProductIds": [],
    "documents": [],
    "status": "published",
    "showPrice": true,
    "cardStyle": "detailed",
    "isNewArrival": false,
    "id": "prod-industrial-vfd-75kw",
    "name": "Heavy-Duty Sensorless Vector Variable Frequency Drive (VFD) 75kW",
    "sku": "TE-DRV-VFD-75KW",
    "slug": "heavy-duty-sensorless-vector-variable-frequency-drive-vfd-75kw",
    "shortDescription": "Intelligent AC motor speed drive with Modbus RS-485, PID pump control, and built-in EMC filter.",
    "longDescription": "<h3>Precision Speed Control and Energy Optimization</h3><p>Engineered for high-inertia starting and demanding centrifugal pump/fan loads. Features advanced sensorless vector control (SVC), 150% overload capacity for 60 seconds, and protective conformal coated circuit boards.</p>",
    "images": [
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1000&q=80"
    ],
    "categoryId": "cat-electric-motors",
    "categoryName": "Electric Motors & Drives",
    "secondaryCategoryIds": [
      "cat-switchgear"
    ],
    "tags": [
      "VFD",
      "variable frequency drive",
      "inverter",
      "75kW drive",
      "motor control"
    ],
    "brand": "VoltPulse by Time Engineering PLC",
    "attributes": {
      "Rated Power": "75 kW (100 HP)",
      "Input Voltage": "3-Phase 380V - 480V ± 15%",
      "Control Mode": "Sensorless Vector Control (SVC) / V/F",
      "Overload Capacity": "150% for 60s, 180% for 3s",
      "Communication": "Modbus RTU / RS485"
    },
    "variants": [
      {
        "id": "v-vfd-75",
        "name": "75kW 3-Phase 400V Inverter Drive",
        "sku": "TE-VFD-75",
        "price": 195000,
        "stock": 10,
        "attributes": {
          "Rating": "75 kW 150A"
        }
      }
    ],
    "pricing": {
      "moq": 1,
      "basePrice": 195000,
      "pricePerUnit": "per drive unit",
      "tierPricing": [
        {
          "minQty": 1,
          "price": 195000
        },
        {
          "minQty": 2,
          "price": 184000
        }
      ]
    },
    "stock": 10,
    "minOrderQty": 1,
    "weightKg": 45,
    "dimensionsCm": {
      "length": 55,
      "width": 35,
      "height": 30
    },
    "featured": false,
    "published": true,
    "metaTitle": "75kW Variable Frequency Drive (VFD) Inverter | Time Engineering PLC",
    "metaDescription": "Heavy-duty 75kW sensorless vector VFD motor speed inverter for factories in Ethiopia.",
    "seo": {
      "metaTitle": "75kW Variable Frequency Drive (VFD) Inverter | Time Engineering PLC",
      "metaDescription": "Heavy-duty 75kW sensorless vector VFD motor speed inverter for factories in Ethiopia.",
      "keywords": [
        "VFD",
        "variable frequency drive",
        "inverter",
        "75kW drive",
        "motor control"
      ]
    }
  },
  {
    "leadTime": "In-Stock / 24-48h Dispatch",
    "isRfqOnly": false,
    "relatedProductIds": [],
    "documents": [],
    "status": "published",
    "showPrice": true,
    "cardStyle": "detailed",
    "isNewArrival": false,
    "id": "prod-slip-ring-wound-rotor-motor",
    "name": "High-Torque Slip-Ring Wound Rotor Induction Motor 132kW",
    "sku": "TE-MOT-SR-132KW",
    "slug": "high-torque-slip-ring-wound-rotor-induction-motor-132kw",
    "shortDescription": "High starting torque, low starting current wound rotor motor for cement ball mills, crushers, and heavy hoist winches.",
    "longDescription": "<h3>Severe Starting Duty for Mining & Cement Plants</h3><p>Features an insulated wound rotor connected to heavy bronze slip rings. Allows external rotor resistance banks to deliver up to 250% starting torque with minimal grid disturbance.</p>",
    "images": [
      "https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=1000&q=80"
    ],
    "categoryId": "cat-electric-motors",
    "categoryName": "Electric Motors & Drives",
    "tags": [
      "slip ring motor",
      "wound rotor",
      "132kW",
      "cement mill",
      "crusher motor"
    ],
    "brand": "VoltPulse by Time Engineering PLC",
    "attributes": {
      "Power": "132 kW (180 HP)",
      "Speed": "985 RPM (6-Pole)",
      "Rotor Voltage": "380 V Rotor",
      "Duty": "S1 Continuous / Heavy Starting",
      "Standard": "IEC 60034"
    },
    "variants": [
      {
        "id": "v-sr-132",
        "name": "132kW Slip-Ring Motor Complete",
        "sku": "TE-SR-132",
        "price": 540000,
        "stock": 3,
        "attributes": {
          "Rating": "132kW 6P"
        }
      }
    ],
    "pricing": {
      "moq": 1,
      "basePrice": 540000,
      "pricePerUnit": "per unit",
      "tierPricing": [
        {
          "minQty": 1,
          "price": 540000
        }
      ]
    },
    "stock": 3,
    "minOrderQty": 1,
    "weightKg": 1100,
    "dimensionsCm": {
      "length": 130,
      "width": 85,
      "height": 95
    },
    "featured": false,
    "published": true,
    "metaTitle": "132kW Slip-Ring Wound Rotor Motor | Time Engineering PLC",
    "metaDescription": "High-torque slip-ring wound rotor motors for cement mills and heavy crushers in Ethiopia.",
    "seo": {
      "metaTitle": "132kW Slip-Ring Wound Rotor Motor | Time Engineering PLC",
      "metaDescription": "High-torque slip-ring wound rotor motors for cement mills and heavy crushers in Ethiopia.",
      "keywords": [
        "slip ring motor",
        "wound rotor",
        "132kW",
        "cement mill",
        "crusher motor"
      ]
    }
  },
  {
    "leadTime": "In-Stock / 24-48h Dispatch",
    "isRfqOnly": false,
    "relatedProductIds": [],
    "documents": [],
    "status": "published",
    "showPrice": true,
    "cardStyle": "detailed",
    "isNewArrival": true,
    "id": "prod-switchgear-acb-3200a",
    "name": "3200A 4-Pole 65kA Fixed / Drawout Air Circuit Breaker (ACB)",
    "sku": "TE-SG-ACB-3200-4P",
    "slug": "3200a-4-pole-65ka-fixed-drawout-air-circuit-breaker-acb",
    "shortDescription": "Industrial low-voltage power circuit breaker with intelligent microprocessor electronic trip unit and motorized charging.",
    "longDescription": "<h3>Heavy Power Distribution Protection</h3><p>Conforming with IEC 60947-2, this 3200A 4-Pole Air Circuit Breaker is engineered as the incoming mains breaker for industrial main switchboards, utility generation feeds, and large commercial facilities. Features an intelligent electronic trip unit offering comprehensive LSI (Overload, Short-Time Delay, and Instantaneous) selective coordination.</p>",
    "images": [
      "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1000&q=80"
    ],
    "categoryId": "cat-switchgear",
    "categoryName": "Switchgear & Distribution Panels",
    "tags": [
      "air circuit breaker",
      "ACB",
      "3200A breaker",
      "switchgear",
      "IEC 60947-2",
      "drawout breaker"
    ],
    "brand": "VoltPulse by Time Engineering PLC",
    "attributes": {
      "Rated Operational Current (In)": "3,200 Amperes",
      "Number of Poles": "4-Pole (100% Rated Neutral)",
      "Breaking Capacity (Icu = Ics)": "65 kA @ 415V AC / 50 kA @ 690V AC",
      "Short-Time Withstand (Icw)": "65 kA for 1.0 second",
      "Rated Insulation Voltage (Ui)": "1,000 Volts AC",
      "Standard Compliance": "IEC 60947-2, EN 60947-2"
    },
    "variants": [
      {
        "id": "v-acb-fixed",
        "name": "3200A 4P - Fixed Type with Motorized Mechanism",
        "sku": "TE-ACB-3200-FIX",
        "price": 340000,
        "stock": 8,
        "attributes": {
          "Mounting": "Fixed Mount",
          "Operation": "Motorized Charging"
        }
      },
      {
        "id": "v-acb-drawout",
        "name": "3200A 4P - Drawout Type with Cradle Cassette",
        "sku": "TE-ACB-3200-DRW",
        "price": 395000,
        "stock": 5,
        "attributes": {
          "Mounting": "Drawout with Cradle",
          "Operation": "Motorized + Key Interlock"
        }
      }
    ],
    "pricing": {
      "moq": 1,
      "basePrice": 340000,
      "pricePerUnit": "per breaker unit",
      "tierPricing": [
        {
          "minQty": 1,
          "price": 340000
        },
        {
          "minQty": 2,
          "price": 322000
        },
        {
          "minQty": 4,
          "price": 305000
        }
      ]
    },
    "stock": 13,
    "minOrderQty": 1,
    "weightKg": 85,
    "dimensionsCm": {
      "length": 55,
      "width": 45,
      "height": 48
    },
    "featured": true,
    "published": true,
    "metaTitle": "3200A 4-Pole 65kA Air Circuit Breaker (ACB) | Time Engineering PLC",
    "metaDescription": "3200A 4-pole industrial drawout air circuit breaker conforming to IEC 60947-2 for main distribution switchboards in Ethiopia.",
    "seo": {
      "metaTitle": "3200A 4-Pole 65kA Air Circuit Breaker (ACB) | Time Engineering PLC",
      "metaDescription": "3200A 4-pole industrial drawout air circuit breaker conforming to IEC 60947-2 for main distribution switchboards in Ethiopia.",
      "keywords": [
        "air circuit breaker",
        "ACB",
        "3200A breaker",
        "switchgear",
        "IEC 60947-2",
        "drawout breaker"
      ]
    }
  },
  {
    "leadTime": "In-Stock / 24-48h Dispatch",
    "isRfqOnly": false,
    "relatedProductIds": [],
    "documents": [],
    "status": "published",
    "showPrice": true,
    "cardStyle": "detailed",
    "isNewArrival": false,
    "id": "prod-copper-busbar-etp",
    "name": "Electrolytic Tough Pitch (ETP) Solid Copper Busbar (99.9% Cu)",
    "sku": "TE-SG-BUSBAR-ETP",
    "slug": "electrolytic-tough-pitch-etp-solid-copper-busbar-99-9-cu",
    "shortDescription": "High-conductivity flat copper busbars with rounded edges for main switchboard power distribution and panel fabrication.",
    "longDescription": "<h3>Guaranteed 100%+ IACS Electrical Conductivity</h3><p>Extruded from virgin Cu-ETP (C11000) cathode copper, our solid busbars deliver superior conductivity, excellent thermal dissipation, and easy bending without surface cracking. Available in standard 4-meter lengths with bare or electro-tinned finish.</p>",
    "images": [
      "https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1544724569-5f546fd6f2b5?auto=format&fit=crop&w=1000&q=80"
    ],
    "categoryId": "cat-switchgear",
    "categoryName": "Switchgear & Distribution Panels",
    "tags": [
      "copper busbar",
      "ETP copper",
      "switchboard copper",
      "electrical busbar",
      "DIN 43671"
    ],
    "brand": "VoltPulse by Time Engineering PLC",
    "attributes": {
      "Copper Purity": "Cu ≥ 99.90% (Cu-ETP / CW004A)",
      "Conductivity": "≥ 100% IACS (58 MS/m)",
      "Standard Length": "4,000 mm (4 meters)",
      "Edge Profile": "Full Radius Rounded Edges",
      "Standards": "DIN 43671, ASTM B187, BS EN 13601"
    },
    "variants": [
      {
        "id": "v-bb-50x5",
        "name": "50mm x 5mm (620A) - 4-meter Bar (8.9kg)",
        "sku": "TE-BB-50X5-4M",
        "price": 14200,
        "stock": 160,
        "attributes": {
          "Dimensions": "50 x 5 mm",
          "Current Rating": "620 Amps"
        }
      },
      {
        "id": "v-bb-80x10",
        "name": "80mm x 10mm (1540A) - 4-meter Bar (28.5kg)",
        "sku": "TE-BB-80X10-4M",
        "price": 42500,
        "stock": 85,
        "attributes": {
          "Dimensions": "80 x 10 mm",
          "Current Rating": "1,540 Amps"
        }
      },
      {
        "id": "v-bb-100x10",
        "name": "100mm x 10mm (1880A) - 4-meter Bar (35.6kg)",
        "sku": "TE-BB-100X10-4M",
        "price": 53500,
        "stock": 70,
        "attributes": {
          "Dimensions": "100 x 10 mm",
          "Current Rating": "1,880 Amps"
        }
      }
    ],
    "pricing": {
      "moq": 1,
      "basePrice": 14200,
      "pricePerUnit": "per 4-meter bar",
      "tierPricing": [
        {
          "minQty": 1,
          "price": 14200
        },
        {
          "minQty": 5,
          "price": 13300
        },
        {
          "minQty": 20,
          "price": 12400
        },
        {
          "minQty": 50,
          "price": 11500
        }
      ]
    },
    "stock": 315,
    "minOrderQty": 1,
    "weightKg": 8.9,
    "dimensionsCm": {
      "length": 400,
      "width": 5,
      "height": 0.5
    },
    "featured": false,
    "published": true,
    "metaTitle": "ETP Solid Copper Busbars (99.9% Cu) | Time Engineering PLC",
    "metaDescription": "Pure electrolytic copper busbars (ETP/C11000) for switchboard panels and substations in Ethiopia. Conforming to DIN 43671.",
    "seo": {
      "metaTitle": "ETP Solid Copper Busbars (99.9% Cu) | Time Engineering PLC",
      "metaDescription": "Pure electrolytic copper busbars (ETP/C11000) for switchboard panels and substations in Ethiopia. Conforming to DIN 43671.",
      "keywords": [
        "copper busbar",
        "ETP copper",
        "switchboard copper",
        "electrical busbar",
        "DIN 43671"
      ]
    }
  },
  {
    "leadTime": "In-Stock / 24-48h Dispatch",
    "isRfqOnly": false,
    "relatedProductIds": [],
    "documents": [],
    "status": "published",
    "showPrice": true,
    "cardStyle": "detailed",
    "isNewArrival": false,
    "id": "prod-mccb-400a-3p",
    "name": "400A 3-Pole 50kA Thermal-Magnetic Molded Case Circuit Breaker (MCCB)",
    "sku": "TE-SG-MCCB-400A",
    "slug": "400a-3-pole-50ka-thermal-magnetic-molded-case-circuit-breaker",
    "shortDescription": "Adjustable thermal and magnetic trip MCCB for industrial motor feeders and distribution boards.",
    "longDescription": "<h3>Reliable Sub-Feeder Protection</h3><p>Conforming to IEC 60947-2, this compact 400A MCCB features adjustable thermal overload (0.7-1.0x In) and magnetic short-circuit protection. High breaking capacity of 50kA at 415V AC.</p>",
    "images": [
      "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=1000&q=80"
    ],
    "categoryId": "cat-switchgear",
    "categoryName": "Switchgear & Distribution Panels",
    "tags": [
      "MCCB",
      "molded case circuit breaker",
      "400A breaker",
      "IEC 60947-2"
    ],
    "brand": "VoltPulse by Time Engineering PLC",
    "attributes": {
      "Rated Current": "400 Amps",
      "Poles": "3-Pole",
      "Breaking Capacity": "50 kA @ 415V",
      "Trip Unit": "Adjustable Thermal-Magnetic"
    },
    "variants": [
      {
        "id": "v-mccb-400",
        "name": "400A 3P 50kA MCCB Unit",
        "sku": "TE-MCCB-400",
        "price": 42000,
        "stock": 30,
        "attributes": {
          "Rating": "400A 3P"
        }
      }
    ],
    "pricing": {
      "moq": 1,
      "basePrice": 42000,
      "pricePerUnit": "per breaker unit",
      "tierPricing": [
        {
          "minQty": 1,
          "price": 42000
        },
        {
          "minQty": 4,
          "price": 39000
        },
        {
          "minQty": 10,
          "price": 36500
        }
      ]
    },
    "stock": 30,
    "minOrderQty": 1,
    "weightKg": 5.5,
    "dimensionsCm": {
      "length": 26,
      "width": 14,
      "height": 11
    },
    "featured": false,
    "published": true,
    "metaTitle": "400A 3-Pole 50kA MCCB Circuit Breaker | Time Engineering PLC",
    "metaDescription": "400A molded case circuit breaker with 50kA breaking capacity conforming to IEC 60947-2 in Ethiopia.",
    "seo": {
      "metaTitle": "400A 3-Pole 50kA MCCB Circuit Breaker | Time Engineering PLC",
      "metaDescription": "400A molded case circuit breaker with 50kA breaking capacity conforming to IEC 60947-2 in Ethiopia.",
      "keywords": [
        "MCCB",
        "molded case circuit breaker",
        "400A breaker",
        "IEC 60947-2"
      ]
    }
  },
  {
    "leadTime": "In-Stock / 24-48h Dispatch",
    "isRfqOnly": false,
    "relatedProductIds": [],
    "documents": [],
    "status": "published",
    "showPrice": true,
    "cardStyle": "detailed",
    "isNewArrival": false,
    "id": "prod-mcc-motor-control-center",
    "name": "Modular Low-Voltage Motor Control Center (MCC) Panel Enclosure",
    "sku": "TE-SG-MCC-PANEL",
    "slug": "modular-low-voltage-motor-control-center-mcc-panel-enclosure",
    "shortDescription": "Form 4b segregated intelligent motor control center with withdrawable starter buckets, soft-starters, and VFDs.",
    "longDescription": "<h3>Form 4b Segregation for Industrial Plants</h3><p>Custom engineered for continuous manufacturing plants. Provides complete operational safety with independent functional compartments, busbar insulation, and emergency bypass controls.</p>",
    "images": [
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1000&q=80"
    ],
    "categoryId": "cat-switchgear",
    "categoryName": "Switchgear & Distribution Panels",
    "secondaryCategoryIds": [
      "cat-electric-motors"
    ],
    "tags": [
      "MCC panel",
      "motor control center",
      "Form 4b",
      "switchboard"
    ],
    "brand": "VoltPulse by Time Engineering PLC",
    "attributes": {
      "Segregation Form": "Form 4b Type 7",
      "Busbar Rating": "Up to 4000A Cu",
      "Short Circuit": "65kA 1-second rated",
      "Standard": "IEC 61439-1 / 2"
    },
    "variants": [
      {
        "id": "v-mcc-8tier",
        "name": "8-Feeder Modular MCC Column",
        "sku": "TE-MCC-8F",
        "price": 890000,
        "stock": 3,
        "attributes": {
          "Columns": "1 Column 8 Feeder Drawers"
        }
      }
    ],
    "pricing": {
      "moq": 1,
      "basePrice": 890000,
      "pricePerUnit": "per column assembly",
      "tierPricing": [
        {
          "minQty": 1,
          "price": 890000
        }
      ]
    },
    "stock": 3,
    "minOrderQty": 1,
    "weightKg": 380,
    "dimensionsCm": {
      "length": 80,
      "width": 80,
      "height": 220
    },
    "featured": false,
    "published": true,
    "metaTitle": "Modular Motor Control Center (MCC) Panels | Time Engineering PLC",
    "metaDescription": "Form 4b modular low-voltage motor control centers conforming to IEC 61439 for industrial facilities in Ethiopia.",
    "seo": {
      "metaTitle": "Modular Motor Control Center (MCC) Panels | Time Engineering PLC",
      "metaDescription": "Form 4b modular low-voltage motor control centers conforming to IEC 61439 for industrial facilities in Ethiopia.",
      "keywords": [
        "MCC panel",
        "motor control center",
        "Form 4b",
        "switchboard"
      ]
    }
  },
  {
    "leadTime": "In-Stock / 24-48h Dispatch",
    "isRfqOnly": false,
    "relatedProductIds": [],
    "documents": [],
    "status": "published",
    "showPrice": true,
    "cardStyle": "detailed",
    "isNewArrival": true,
    "id": "prod-digital-megohmmeter-5kv",
    "name": "5kV Industrial Digital Insulation Resistance Tester (Megohmmeter)",
    "sku": "TE-TI-MEG-5KV",
    "slug": "5kv-industrial-digital-insulation-resistance-tester-megohmmeter",
    "shortDescription": "High-voltage diagnostic insulation tester with Polarization Index (PI), Dielectric Absorption Ratio (DAR), and USB data logging.",
    "longDescription": "<h3>Professional Diagnostic Equipment for Rewind Shops & Substations</h3><p>Designed for testing high-voltage motors, power cables, switchgear, and transformers. Delivers selectable test voltages of 500V, 1000V, 2500V, and 5000V DC with resistance measurement up to 5 Teraohms (5 TΩ).</p><ul><li><strong>Automated Diagnostic Formulas:</strong> Automatically calculates Polarization Index (PI) and Dielectric Absorption Ratio (DAR).</li><li><strong>Dual Power Architecture:</strong> Operates on rechargeable Li-ion battery or continuous AC mains for lengthy 30-minute insulation stress tests.</li><li><strong>Substation Noise Rejection:</strong> Advanced 4mA noise filtering ensures stable readings even in live 230kV electrical substations.</li></ul>",
    "images": [
      "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?auto=format&fit=crop&w=1000&q=80"
    ],
    "categoryId": "cat-tools-instruments",
    "categoryName": "Testing Instruments & Winding Tools",
    "secondaryCategoryIds": [
      "cat-transformers",
      "cat-electric-motors"
    ],
    "tags": [
      "megohmmeter",
      "insulation tester",
      "5kV tester",
      "diagnostic tool",
      "PI test",
      "DAR test"
    ],
    "brand": "VoltPulse by Time Engineering PLC",
    "attributes": {
      "Test Voltages": "500V, 1000V, 2500V, 5000V DC",
      "Resistance Range": "0.01 MΩ up to 5.00 TΩ (Teraohms)",
      "Short Circuit Current": "> 3.0 mA (Rapid capacitive cable charging)",
      "Safety Rating": "CAT IV 600V / CAT III 1000V (IEC 61010-1)",
      "Data Storage": "Internal memory for 1,000 test logs + USB export"
    },
    "variants": [
      {
        "id": "v-meg-standard",
        "name": "5kV Megohmmeter Complete Kit with Heavy Silicone Test Leads",
        "sku": "TE-MEG-5K-KIT",
        "price": 145000,
        "stock": 15,
        "attributes": {
          "Includes": "Tester, Heavy Leads, Calibration Cert, Rugged Case"
        }
      }
    ],
    "pricing": {
      "moq": 1,
      "basePrice": 145000,
      "pricePerUnit": "per diagnostic kit",
      "tierPricing": [
        {
          "minQty": 1,
          "price": 145000
        },
        {
          "minQty": 2,
          "price": 136000
        },
        {
          "minQty": 5,
          "price": 128000
        }
      ]
    },
    "stock": 15,
    "minOrderQty": 1,
    "weightKg": 6.8,
    "dimensionsCm": {
      "length": 36,
      "width": 28,
      "height": 16
    },
    "featured": true,
    "published": true,
    "metaTitle": "5kV Industrial Digital Insulation Resistance Tester | Time Engineering PLC",
    "metaDescription": "5kV digital megohmmeter insulation resistance tester with PI and DAR calculation for motor rewinders and utilities in Ethiopia.",
    "seo": {
      "metaTitle": "5kV Industrial Digital Insulation Resistance Tester | Time Engineering PLC",
      "metaDescription": "5kV digital megohmmeter insulation resistance tester with PI and DAR calculation for motor rewinders and utilities in Ethiopia.",
      "keywords": [
        "megohmmeter",
        "insulation tester",
        "5kV tester",
        "diagnostic tool",
        "PI test",
        "DAR test"
      ]
    }
  },
  {
    "leadTime": "In-Stock / 24-48h Dispatch",
    "isRfqOnly": false,
    "relatedProductIds": [],
    "documents": [],
    "status": "published",
    "showPrice": true,
    "cardStyle": "detailed",
    "isNewArrival": true,
    "id": "prod-precision-coil-winder",
    "name": "CNC 4-Spindle Automatic Stator & Transformer Coil Winding Machine",
    "sku": "TE-TI-WIND-CNC4",
    "slug": "cnc-4-spindle-automatic-stator-transformer-coil-winding-machine",
    "shortDescription": "Microprocessor-controlled high-speed coil winding workstation with multi-axis servo traverse and automated wire tension control.",
    "longDescription": "<h3>High-Throughput Precision Electromagnetic Winding</h3><p>Engineered for high-volume motor rewind shops and transformer manufacturing workshops. The CNC 4-spindle winder features independent programmable brushless servo motors for both spindle rotation (up to 6,000 RPM) and precision linear traverse pitch.</p><ul><li><strong>Precision Pitch Resolution:</strong> Micro-step linear traverse pitch down to 0.001 mm ensures zero coil overlapping or gaps.</li><li><strong>Touchscreen CNC Interface:</strong> 7-inch color industrial HMI stores up to 999 winding programs with turns count, pitch, speed, and deceleration settings.</li><li><strong>Tension Regulators:</strong> Includes magnetic tension damping arms maintaining constant tension across 18 AWG to 36 AWG fine magnet wire.</li></ul>",
    "images": [
      "https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80"
    ],
    "categoryId": "cat-tools-instruments",
    "categoryName": "Testing Instruments & Winding Tools",
    "secondaryCategoryIds": [
      "cat-magnet-wire"
    ],
    "tags": [
      "coil winder",
      "winding machine",
      "CNC winder",
      "transformer winder",
      "stator winding"
    ],
    "brand": "VoltPulse by Time Engineering PLC",
    "attributes": {
      "Number of Spindles": "4 Independent High-Speed Spindles",
      "Spindle Speed Range": "100 RPM up to 6,000 RPM (Inverter Controlled)",
      "Applicable Wire Diameter": "0.08 mm to 1.60 mm (14 AWG to 40 AWG)",
      "Traverse Stroke": "110 mm maximum coil width",
      "Max Coil Diameter": "120 mm turning clearance",
      "Power Supply": "220V AC Single-Phase 50/60Hz"
    },
    "variants": [
      {
        "id": "v-winder-cnc4",
        "name": "4-Spindle CNC Coil Winder with 4x Tensioners",
        "sku": "TE-WIND-CNC4-SET",
        "price": 495000,
        "stock": 4,
        "attributes": {
          "Spindles": "4 Spindles",
          "Tensioners": "4x Magnetic Tension Arms"
        }
      }
    ],
    "pricing": {
      "moq": 1,
      "basePrice": 495000,
      "pricePerUnit": "per complete workstation",
      "tierPricing": [
        {
          "minQty": 1,
          "price": 495000
        },
        {
          "minQty": 2,
          "price": 468000
        }
      ]
    },
    "stock": 4,
    "minOrderQty": 1,
    "weightKg": 140,
    "dimensionsCm": {
      "length": 85,
      "width": 75,
      "height": 125
    },
    "featured": true,
    "published": true,
    "metaTitle": "CNC 4-Spindle Automatic Coil Winding Machine | Time Engineering PLC",
    "metaDescription": "CNC automated 4-spindle electromagnetic coil winding machine for motor rewinders and transformer workshops in Ethiopia.",
    "seo": {
      "metaTitle": "CNC 4-Spindle Automatic Coil Winding Machine | Time Engineering PLC",
      "metaDescription": "CNC automated 4-spindle electromagnetic coil winding machine for motor rewinders and transformer workshops in Ethiopia.",
      "keywords": [
        "coil winder",
        "winding machine",
        "CNC winder",
        "transformer winder",
        "stator winding"
      ]
    }
  },
  {
    "leadTime": "In-Stock / 24-48h Dispatch",
    "isRfqOnly": false,
    "relatedProductIds": [],
    "documents": [],
    "status": "published",
    "showPrice": true,
    "cardStyle": "detailed",
    "isNewArrival": false,
    "id": "prod-ttr-transformer-turns-ratio-meter",
    "name": "Automatic Three-Phase Transformer Turns Ratio (TTR) Test Set",
    "sku": "TE-TI-TTR-3P",
    "slug": "automatic-three-phase-transformer-turns-ratio-meter",
    "shortDescription": "High-precision handheld digital TTR meter with phase angle measurement for substation and distribution transformers.",
    "longDescription": "<h3>Rapid Diagnostic Verification of Transformer Windings</h3><p>Measures transformer transformation ratio from 0.8 to 10,000 with accuracy of 0.1%. Automatically verifies vector group connection (Dyn11, YNd11, etc.), excitation current, and phase error.</p>",
    "images": [
      "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1000&q=80"
    ],
    "categoryId": "cat-tools-instruments",
    "categoryName": "Testing Instruments & Winding Tools",
    "secondaryCategoryIds": [
      "cat-transformers"
    ],
    "tags": [
      "TTR meter",
      "turns ratio",
      "transformer tester",
      "vector group"
    ],
    "brand": "VoltPulse by Time Engineering PLC",
    "attributes": {
      "Ratio Range": "0.8000 to 10,000",
      "Ratio Accuracy": "± 0.1% of reading",
      "Phase Angle Range": "0 to 360 degrees",
      "Power Supply": "Built-in Lithium Rechargeable Battery"
    },
    "variants": [
      {
        "id": "v-ttr-kit",
        "name": "Three-Phase TTR Test Set with Standard Test Leads",
        "sku": "TE-TTR-3P-KIT",
        "price": 215000,
        "stock": 8,
        "attributes": {
          "Includes": "TTR Unit, 5m Leads, Case"
        }
      }
    ],
    "pricing": {
      "moq": 1,
      "basePrice": 215000,
      "pricePerUnit": "per test set",
      "tierPricing": [
        {
          "minQty": 1,
          "price": 215000
        },
        {
          "minQty": 2,
          "price": 202000
        }
      ]
    },
    "stock": 8,
    "minOrderQty": 1,
    "weightKg": 8.5,
    "dimensionsCm": {
      "length": 42,
      "width": 32,
      "height": 18
    },
    "featured": false,
    "published": true,
    "metaTitle": "Automatic Three-Phase Transformer Turns Ratio (TTR) Meter | Time Engineering PLC",
    "metaDescription": "Automatic 3-phase TTR transformer turns ratio test set with vector group detection for utilities in Ethiopia.",
    "seo": {
      "metaTitle": "Automatic Three-Phase Transformer Turns Ratio (TTR) Meter | Time Engineering PLC",
      "metaDescription": "Automatic 3-phase TTR transformer turns ratio test set with vector group detection for utilities in Ethiopia.",
      "keywords": [
        "TTR meter",
        "turns ratio",
        "transformer tester",
        "vector group"
      ]
    }
  },
  {
    "leadTime": "In-Stock / 24-48h Dispatch",
    "isRfqOnly": false,
    "relatedProductIds": [],
    "documents": [],
    "status": "published",
    "showPrice": true,
    "cardStyle": "detailed",
    "isNewArrival": false,
    "id": "prod-winding-resistance-tester-20a",
    "name": "20A DC Transformer & Motor Winding Resistance Ohmmeter",
    "sku": "TE-TI-RES-20A",
    "slug": "20a-dc-transformer-motor-winding-resistance-ohmmeter",
    "shortDescription": "Dual-channel high-current micro-ohmmeter with rapid inductive discharge circuit for heavy coils and transformer windings.",
    "longDescription": "<h3>Micro-Ohm Accuracy for Large Inductive Windings</h3><p>Outputs up to 20 Amps DC test current to rapidly saturate magnetic cores. Delivers precise resistance measurements down to 1 micro-ohm (1 µΩ) with automated temperature compensation.</p>",
    "images": [
      "https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?auto=format&fit=crop&w=1000&q=80"
    ],
    "categoryId": "cat-tools-instruments",
    "categoryName": "Testing Instruments & Winding Tools",
    "secondaryCategoryIds": [
      "cat-transformers",
      "cat-electric-motors"
    ],
    "tags": [
      "winding resistance",
      "micro-ohmmeter",
      "20A tester",
      "transformer testing"
    ],
    "brand": "VoltPulse by Time Engineering PLC",
    "attributes": {
      "Test Current": "Selectable 1A, 5A, 10A, 20A DC",
      "Resistance Range": "1 µΩ to 20 kΩ",
      "Accuracy": "± 0.2%",
      "Discharge Protection": "Automated Audio-Visual Inductive Discharge"
    },
    "variants": [
      {
        "id": "v-res-20a",
        "name": "20A Winding Resistance Tester Kit",
        "sku": "TE-RES-20A-KIT",
        "price": 185000,
        "stock": 10,
        "attributes": {
          "Includes": "Unit, Kelvin Clamps, Case"
        }
      }
    ],
    "pricing": {
      "moq": 1,
      "basePrice": 185000,
      "pricePerUnit": "per test set",
      "tierPricing": [
        {
          "minQty": 1,
          "price": 185000
        },
        {
          "minQty": 2,
          "price": 172000
        }
      ]
    },
    "stock": 10,
    "minOrderQty": 1,
    "weightKg": 9,
    "dimensionsCm": {
      "length": 44,
      "width": 34,
      "height": 18
    },
    "featured": false,
    "published": true,
    "metaTitle": "20A DC Winding Resistance Ohmmeter | Time Engineering PLC",
    "metaDescription": "20A DC winding resistance micro-ohmmeter for transformer coils and electric motors in Ethiopia.",
    "seo": {
      "metaTitle": "20A DC Winding Resistance Ohmmeter | Time Engineering PLC",
      "metaDescription": "20A DC winding resistance micro-ohmmeter for transformer coils and electric motors in Ethiopia.",
      "keywords": [
        "winding resistance",
        "micro-ohmmeter",
        "20A tester",
        "transformer testing"
      ]
    }
  }
];



export const initialHomePageSections: HomePageSection[] = [
  {
    "id": "sec-hero",
    "type": "hero",
    "title": "Hero Banner Slider",
    "enabled": true,
    "order": 1,
    "layoutVariant": "split",
    "config": {
      "autoplay": true,
      "interval": 6000,
      "slides": [
        {
          "tag": "Industrial Grade Magnet Wire",
          "heading": "Class H 180°C Enameled Copper Wire For High-Stress Motor Windings",
          "description": "Dual-coat modified polyester base with polyamide-imide top-coat. Conforming with IEC 60317-13 and NEMA MW 35-C standards.",
          "ctaPrimaryText": "Explore Magnet Wire",
          "ctaPrimaryLink": "/products?category=cat-magnet-wire",
          "ctaSecondaryText": "Request Custom RFQ",
          "ctaSecondaryLink": "/rfq",
          "image": "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
          "stats": "99.99% Pure Copper • IEC Certified • 14-34 AWG"
        },
        {
          "tag": "Power Distribution",
          "heading": "Medium Voltage XLPE Armored Cables & Substation Transformers",
          "description": "Heavy-duty power cables up to 33kV and cast resin dry-type distribution transformers engineered for maximum electrical reliability.",
          "ctaPrimaryText": "View Power Equipment",
          "ctaPrimaryLink": "/products?category=cat-power-cables",
          "ctaSecondaryText": "Download Technical Catalog",
          "ctaSecondaryLink": "/about",
          "image": "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80",
          "stats": "Up to 5000 kVA • SWA Armored • Tested to 90°C"
        },
        {
          "tag": "Motor Works & Drives",
          "heading": "IE4 Super Premium Induction Motors & Intelligent Switchgear",
          "description": "Cut industrial energy consumption with high-efficiency 3-phase squirrel cage induction motors and microprocessor-protected ACBs.",
          "ctaPrimaryText": "Browse Electric Motors",
          "ctaPrimaryLink": "/products?category=cat-electric-motors",
          "ctaSecondaryText": "Talk to an Engineer",
          "ctaSecondaryLink": "/contact",
          "image": "https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=1200&q=80",
          "stats": "0.75kW to 315kW • IP55 Cast Iron • In-Stock"
        }
      ]
    }
  },
  {
    "id": "sec-trust-bar",
    "type": "trust_bar",
    "title": "Key Trust & Production Stats",
    "enabled": true,
    "order": 2,
    "layoutVariant": "grid4",
    "config": {
      "stats": [
        {
          "label": "Years in Electrical Industry",
          "value": "32+",
          "icon": "Award",
          "description": "Established 1994"
        },
        {
          "label": "Standard Products in Stock",
          "value": "4,500+",
          "icon": "Boxes",
          "description": "Ready to ship immediately"
        },
        {
          "label": "Industrial Clients Worldwide",
          "value": "1,850+",
          "icon": "Globe",
          "description": "Across 48 countries"
        },
        {
          "label": "Engineering RFQ Response",
          "value": "< 2 Hours",
          "icon": "Clock",
          "description": "Direct technical quotation"
        }
      ]
    }
  },
  {
    "id": "sec-featured-categories",
    "type": "featured_categories",
    "title": "Browse By Core Product Categories",
    "subtitle": "Complete industrial electrical infrastructure solutions from raw magnet wire to high-voltage substations",
    "enabled": true,
    "order": 3,
    "layoutVariant": "grid",
    "config": {
      "showCount": true,
      "limit": 6
    }
  },
  {
    "id": "sec-featured-products",
    "type": "featured_products",
    "title": "Featured Electrical Equipment & Bestsellers",
    "subtitle": "High-demand enameled wire, heavy power cables, transformers, and diagnostic testing gear",
    "enabled": true,
    "order": 4,
    "layoutVariant": "grid4",
    "config": {
      "mode": "featured",
      "limit": 8,
      "showPrice": true,
      "showBadge": true
    }
  },
  {
    "id": "sec-new-arrivals",
    "type": "new_arrivals",
    "title": "New Arrivals & Product Innovations",
    "subtitle": "Explore our latest motor winding wires, energy-efficient distribution transformers, and heavy machinery additions",
    "enabled": true,
    "order": 5,
    "layoutVariant": "grid4",
    "config": {
      "limit": 4,
      "showBadge": true,
      "showQuickQuote": true
    }
  },
  {
    "id": "sec-why-choose-us",
    "type": "why_choose_us",
    "title": "Why Industrial Engineers Choose Time Engineering PLC",
    "subtitle": "Uncompromising metallurgy, strict dielectric testing, and complete batch traceability",
    "enabled": true,
    "order": 6,
    "layoutVariant": "grid3",
    "config": {
      "items": [
        {
          "title": "99.99% Electrolytic Copper",
          "description": "We use exclusively virgin Cu-ETP / OFE cathode copper to ensure guaranteed IACS conductivity exceeding 100% and lowest electrical losses.",
          "icon": "ShieldCheck"
        },
        {
          "title": "100% Spark & Dielectric Tested",
          "description": "Every drum of magnet wire and length of power cable undergoes continuous high-voltage spark testing during extrusion and final QA inspection.",
          "icon": "Zap"
        },
        {
          "title": "Full Material Certification",
          "description": "Mill test certificates, heat shock reports, and RoHS/REACH compliance documentation supplied with every single commercial consignment.",
          "icon": "FileText"
        },
        {
          "title": "Direct B2B Tiered Volume Pricing",
          "description": "Transparent volume discounts for transformer manufacturers, motor rewinders, and switchboard panel builders.",
          "icon": "TrendingDown"
        },
        {
          "title": "Emergency 24/7 Breakdown Supply",
          "description": "Dedicated rapid dispatch hotline for plant shutdowns, urgent motor rewinds, and unexpected utility cable failures.",
          "icon": "PhoneCall"
        },
        {
          "title": "Custom Slitting, Cutting & Reeling",
          "description": "We cut power cables to exact client schedules and offer custom spool weights, eliminating on-site scrap and spool change downtime.",
          "icon": "Scissors"
        }
      ]
    }
  },
  {
    "id": "sec-category-showcase",
    "type": "category_showcase",
    "title": "Interactive Electrical Showcase",
    "subtitle": "Filter through main electrical categories with instant technical preview",
    "enabled": true,
    "order": 7,
    "layoutVariant": "tabs",
    "config": {}
  },
  {
    "id": "sec-promo-strip",
    "type": "promo_strip",
    "title": "Promotional Banner / Flash Allocation",
    "enabled": true,
    "order": 8,
    "layoutVariant": "countdown",
    "config": {
      "badge": "Q4 Industrial Allocation",
      "heading": "Special Contract Pricing on Class H 180°C Enameled Copper Wire Drums",
      "subheading": "Lock in base copper market rates for annual motor rewinding and transformer production schedules. Valid until quota is reserved.",
      "buttonText": "Request Allocation Quote",
      "buttonLink": "/rfq",
      "endDate": "2026-12-31T23:59:59Z",
      "discountHighlight": "Save up to 18% on full container loads (FCL)"
    }
  },
  {
    "id": "sec-testimonials",
    "type": "testimonials",
    "title": "Trusted by Leading Motor Manufacturers & Industrial Utilities",
    "subtitle": "See what chief electrical engineers and industrial procurement managers say about Time Engineering reliability",
    "enabled": true,
    "order": 9,
    "layoutVariant": "grid3",
    "config": {
      "testimonials": [
        {
          "name": "Eng. Dawit Haile",
          "role": "Chief Electrical Engineer",
          "company": "Mugher Cement Enterprise",
          "content": "Time Engineering's Class H 180°C dual-coat magnet wire and heavy-duty 4-core XLPE armored cables have significantly reduced our kiln motor downtime. Guaranteed 99.99% copper purity and same-day delivery in Addis Ababa make them our primary partner.",
          "rating": 5
        },
        {
          "name": "Eng. Selamawit Bekele",
          "role": "Lead Substation Project Engineer",
          "company": "Regional Power Distribution Grid",
          "content": "We commissioned their 1000 kVA cast resin dry-type transformers and 3200A air circuit breakers with zero defect reports. Their technical team provided full IEC test documentation and MTC sheets within hours.",
          "rating": 5
        },
        {
          "name": "Eng. Yared Tadesse",
          "role": "Managing Director",
          "company": "Addis High-Voltage Motor Rewind & Transformer Services",
          "content": "For deep borehole pumps in the Rift Valley, the VoltPulse water-proof polypropylene submersible wire is unbeatable. It withstands heavy hydrostatic pressure where ordinary wires fail within months.",
          "rating": 5
        }
      ]
    }
  },
  {
    "id": "sec-news-announcements",
    "type": "news_announcements",
    "title": "News & Announcements",
    "subtitle": "Stay updated with corporate milestones, industrial facility expansions, and technical press releases",
    "enabled": true,
    "order": 10,
    "layoutVariant": "grid3",
    "config": {
      "limit": 3,
      "showPinnedBadge": true
    }
  },
  {
    "id": "sec-latest-blog",
    "type": "latest_blog",
    "title": "Technical Resources & Electrical Standards",
    "subtitle": "Engineering whitepapers, wire gauge comparison formulas, and insulation standards guides",
    "enabled": true,
    "order": 11,
    "layoutVariant": "grid3",
    "config": {
      "limit": 3
    }
  },
  {
    "id": "sec-cta-strip",
    "type": "cta_strip",
    "title": "Have Custom Electrical Specifications or Urgent RFQ?",
    "subtitle": "Send your bill of materials (BOM) or cable schedule to our senior electrical engineers for a firm quote within 2 hours.",
    "enabled": true,
    "order": 12,
    "layoutVariant": "banner",
    "config": {
      "primaryButtonText": "Submit Project RFQ",
      "primaryButtonLink": "/rfq",
      "secondaryButtonText": "Talk to an Engineer on WhatsApp",
      "secondaryButtonLink": "https://wa.me/251911424570",
      "phoneText": "+251 114 424570"
    }
  },
  {
    "id": "sec-newsletter",
    "type": "newsletter",
    "title": "Stay Ahead of Copper Market Trends & Standards",
    "subtitle": "Subscribe to our monthly LME copper price digest and electrical engineering technical bulletin.",
    "enabled": true,
    "order": 13,
    "layoutVariant": "centered",
    "config": {
      "placeholder": "Enter your corporate work email...",
      "buttonText": "Subscribe to Bulletin"
    }
  }
];



export const initialCMSPages: CMSPage[] = [
  {
    "id": "page-about",
    "title": "About Time Engineering PLC",
    "slug": "about",
    "metaTitle": "About Us | Time Engineering PLC - Industrial Electrical & Machinery Trading",
    "metaDescription": "Leading Ethiopian industrial supplier of magnet wire, power cables, transformers, electric motors, and switchgear under the VoltPulse series.",
    "content": "<h2>Powering Ethiopian and Regional Industry Since 1994</h2>\n<p>Time Engineering PLC (Time Engineering and Trading PLC) is a premier Ethiopian industrial engineering, machinery, and electrical equipment company based in Addis Ababa. For over three decades, we have supplied certified electromagnetic conductors, power distribution equipment, and heavy industrial machinery to electrical utilities, motor rewinders, transformer manufacturers, and industrial plants across East Africa.</p>\n<p>Our flagship <strong>VoltPulse™ Series</strong> represents certified IEC and NEMA standard electrical hardware manufactured with 99.99% electrolytic copper (Cu-ETP/OFE) for maximum thermal endurance and energy efficiency.</p>\n<h3>Our Core Business Divisions</h3>\n<ul>\n  <li><strong>Magnet & Winding Wire:</strong> Class H (180°C) and Class 200 (PAI) dual-coated enameled copper and aluminum wire for high-stress motor rewinding and transformer production.</li>\n  <li><strong>Submersible Pump Wire:</strong> Specialized polypropylene (PP) and polyamide water-proof winding wire for deep-well irrigation and municipal water pumps.</li>\n  <li><strong>Power & Armored Cables:</strong> Low-voltage 0.6/1kV and medium-voltage 33kV XLPE steel wire armored (SWA) cables.</li>\n  <li><strong>Transformers & Substations:</strong> Cast resin dry-type transformers up to 35kV and oil-immersed step-down distribution transformers.</li>\n  <li><strong>Electric Motors & Drives:</strong> High-efficiency IE3 and IE4 3-phase induction motors from 0.75kW up to 315kW and heavy-duty VFDs.</li>\n  <li><strong>Switchgear & Busbars:</strong> Air circuit breakers (ACB), molded case breakers (MCCB), motor control centers (MCC), and solid ETP copper busbars.</li>\n</ul>",
    "status": "published",
    "publishedAt": "2026-01-15T10:00:00Z"
  },
  {
    "id": "page-services",
    "title": "Engineering & Technical Services",
    "slug": "services",
    "metaTitle": "Electrical Engineering Services & Custom Winding | Time Engineering PLC",
    "metaDescription": "Custom motor winding consultation, transformer oil testing, and turnkey cable cutting schedules by Time Engineering PLC.",
    "content": "<h2>Specialized Electrical Engineering Support</h2>\n<p>Beyond our standard catalog, Time Engineering PLC provides specialized technical services to assist electrical contractors, maintenance departments, and utility engineers.</p>\n<h3>1. Custom Stator Coil Winding & Prototyping</h3>\n<p>We wind custom stator coils and transformer windings for specialized prototypes, industrial induction motors, and municipal water pumping stations.</p>\n<h3>2. Cable Cutting, Pulling Eye Fitting & Drum Schedules</h3>\n<p>We cut LV/MV cables to your exact pull schedule, fit factory-sealed pulling eyes, and deliver sequentially numbered drums directly to your trench site.</p>\n<h3>3. High-Voltage Diagnostic Insulation Testing</h3>\n<p>Our field engineering team provides on-site Partial Discharge (PD), Tan Delta (dielectric loss angle), and 5kV/10kV insulation resistance testing for installed assets in Addis Ababa and nationwide industrial corridors.</p>",
    "status": "published",
    "publishedAt": "2026-01-20T10:00:00Z"
  },
  {
    "id": "page-projects",
    "title": "Featured Projects & Case Studies",
    "slug": "projects",
    "metaTitle": "Projects & Case Studies | Time Engineering PLC (VoltPulse Series)",
    "metaDescription": "Explore our recent electrical supply projects across municipal water pumping, Ethiopian utilities, and heavy manufacturing plants.",
    "content": "<h2>Proven Performance in Mission-Critical Facilities</h2>\n<p>Time Engineering PLC products and VoltPulse™ series hardware are deployed in demanding industrial applications across Ethiopia and East Africa.</p>\n<div class=\"grid grid-cols-1 md:grid-cols-2 gap-6 my-8\">\n  <div class=\"border p-4 rounded-lg bg-white shadow-sm\">\n    <h4 class=\"font-bold text-lg text-primary\">Rift Valley Deep-Well Irrigation Pumping Project</h4>\n    <p class=\"text-sm text-gray-600\">Supplied 120,000 meters of double-insulated polypropylene submersible pump winding wire for 45 deep-well agricultural pumps operating continuously at depths up to 380 meters.</p>\n  </div>\n  <div class=\"border p-4 rounded-lg bg-white shadow-sm\">\n    <h4 class=\"font-bold text-lg text-primary\">Regional Industrial Substation Feeder Upgrade</h4>\n    <p class=\"text-sm text-gray-600\">Manufactured and delivered sixteen (16) 2500 kVA cast resin dry-type transformers and 18,000 meters of 4x185mm² XLPE armored cable with zero-defect commissioning.</p>\n  </div>\n</div>",
    "status": "published",
    "publishedAt": "2026-02-01T10:00:00Z"
  },
  {
    "id": "page-faq",
    "title": "Frequently Asked Questions (FAQ)",
    "slug": "faq",
    "metaTitle": "Frequently Asked Questions | Time Engineering PLC",
    "metaDescription": "Answers to common questions regarding magnet wire gauges, minimum orders, ETB pricing, delivery, and IEC certifications.",
    "content": "<h2>Frequently Asked Questions</h2>\n<h3>What is the relationship between Time Engineering PLC and VoltPulse?</h3>\n<p>Time Engineering PLC (Time Engineering and Trading PLC) is the parent enterprise and official importer/distributor. VoltPulse™ is our certified industrial product line engineered to meet strict IEC and NEMA standards.</p>\n\n<h3>What is the difference between Class H and Class 200 enameled wire?</h3>\n<p>Class H wire is rated for 180°C continuous operation and is standard for industrial AC induction motors and general dry transformers. Class 200 (PAI overcoated) is rated for 200°C continuous duty and is selected for high-heat hermetic refrigeration compressors, traction motors, and high-frequency coils.</p>\n\n<h3>Do you cut power cables to custom lengths?</h3>\n<p>Yes. Any order over 50 meters can be custom cut and reeled onto wooden or steel-reinforced drums according to your site pulling schedule.</p>\n\n<h3>How quickly can you provide an RFQ quotation?</h3>\n<p>For standard wire spools, cables, and motors, our engineering sales team issues formal PDF quotes within 2 business hours. For custom 11kV/33kV transformers and substation packages, quotes are provided within 24 hours.</p>\n\n<h3>What test certificates accompany shipments?</h3>\n<p>All consignments include our Mill Test Certificate (MTC) detailing copper purity (≥ 99.99%), diameter tolerance, elongation, and dielectric breakdown voltage. Third-party type test reports (IEC / KEMA) are available upon request.</p>",
    "status": "published",
    "publishedAt": "2026-02-10T10:00:00Z"
  },
  {
    "id": "page-privacy",
    "title": "Privacy Policy & Confidentiality",
    "slug": "privacy-policy",
    "metaTitle": "Privacy Policy | Time Engineering PLC",
    "metaDescription": "Our commitment to corporate customer privacy, quote confidentiality, and proprietary bill-of-materials data handling.",
    "content": "<h2>Privacy & Client Confidentiality Policy</h2>\n<p>Time Engineering PLC respects the confidentiality of all corporate client information, project schematics, bills of materials (BOM), tender schedules, and commercial proposals submitted through this portal.</p>\n<p>We do not sell, rent, or distribute client contact details. Technical specifications and project inquiries are used strictly to provide quotations, verify engineering tolerances, and execute orders.</p>",
    "status": "published",
    "publishedAt": "2026-01-01T10:00:00Z"
  },
  {
    "id": "page-terms",
    "title": "Terms of Sale & Industrial Warranty",
    "slug": "terms",
    "metaTitle": "Terms of Sale & Warranty | Time Engineering PLC",
    "metaDescription": "Commercial terms, delivery conditions in Ethiopia, copper price indexation clauses, and 24-month product warranties.",
    "content": "<h2>Terms of Sale & Warranty</h2>\n<p>All electrical equipment and machinery distributed by Time Engineering PLC is covered by our standard 24-month industrial replacement warranty against manufacturing defects in copper metallurgy, enamel adherence, or dielectric insulation breakdown under rated operating parameters.</p>\n<p>Payment terms, commercial invoicing in Ethiopian Birr (ETB), and delivery logistics to customer workshops or site warehouses are confirmed upon formal RFQ acceptance.</p>",
    "status": "published",
    "publishedAt": "2026-01-01T10:00:00Z"
  },
  {
    "id": "page-mobile-app",
    "title": "Digital Line Card & Mobile RFQ Portal",
    "slug": "mobile-app",
    "metaTitle": "Digital Line Card & Mobile RFQ Portal | Time Engineering PLC",
    "metaDescription": "Access Time Engineering PLC's complete industrial catalog, submit instant RFQs, and calculate wire gauges directly from any smartphone or tablet.",
    "content": "<h2>Time Engineering PLC Mobile & Digital Portal</h2>\n<p>Access our complete catalog of industrial magnet wire, power cables, transformers, motors, and switchgear directly from your smartphone, tablet, or workshop computer without needing a separate app store installation.</p>\n<div class=\"grid grid-cols-1 md:grid-cols-3 gap-6 my-8\">\n  <div class=\"border p-5 rounded-2xl bg-white shadow-sm border-gray-100\">\n    <h4 class=\"font-bold text-lg text-primary mb-2\">📱 Progressive Web Portal</h4>\n    <p class=\"text-sm text-gray-600\">Install the Time Engineering portal directly to your home screen from your browser for instant offline specification reference and rapid re-orders.</p>\n  </div>\n  <div class=\"border p-5 rounded-2xl bg-white shadow-sm border-gray-100\">\n    <h4 class=\"font-bold text-lg text-primary mb-2\">📋 Mobile RFQ Schedule</h4>\n    <p class=\"text-sm text-gray-600\">Assemble your project bill of materials on the go and submit directly to our quotation desk with guaranteed 2-hour turnaround.</p>\n  </div>\n  <div class=\"border p-5 rounded-2xl bg-white shadow-sm border-gray-100\">\n    <h4 class=\"font-bold text-lg text-primary mb-2\">💬 Direct WhatsApp Desk</h4>\n    <p class=\"text-sm text-gray-600\">Connect immediately with a senior electrical engineer at +251 911 424570 for urgent breakdowns, price reservations, or custom spools.</p>\n  </div>\n</div>\n<div class=\"flex flex-wrap gap-4 pt-4\">\n  <a href=\"/products\" class=\"inline-flex items-center px-6 py-3 rounded-xl bg-[#FA8D00] text-white font-bold text-sm shadow hover:bg-[#DD6800] transition-colors\">Browse Product Catalog</a>\n  <a href=\"/rfq\" class=\"inline-flex items-center px-6 py-3 rounded-xl bg-slate-900 text-white font-bold text-sm hover:bg-slate-800 transition-colors\">Request Custom Quote</a>\n</div>",
    "status": "published",
    "publishedAt": "2026-11-20T10:00:00Z"
  }
];



export const initialBlogPosts: BlogPost[] = [
  {
    "id": "post-factory-expansion",
    "title": "Time Engineering Expands Addis Ababa Heavy Equipment Maintenance Workshop & Diagnostics Facility",
    "slug": "time-engineering-expands-addis-ababa-workshop-facility",
    "excerpt": "Commissioning new computerized dynamic balancing rigs for multi-megawatt motor stators and automated transformer dielectric oil breakdown testing at Gofa Industrial Zone.",
    "content": "<p>Time Engineering PLC is proud to announce the major commissioning and expansion of our central heavy machinery maintenance and electrical testing facility located in the Gofa Industrial Zone, Addis Ababa.</p><h3>Key Upgraded Capabilities:</h3><ul><li><strong>High-Capacity Stator Rewinding:</strong> Advanced coil insertion and vacuum pressure impregnation (VPI) for low and medium voltage AC induction motors up to 500 kW.</li><li><strong>Dielectric Transformer Oil Testing:</strong> Automated dielectric breakdown voltage (BDV) measurement up to 80kV, moisture content titration, and dissolved gas analysis (DGA).</li><li><strong>Computerized Dynamic Rotor Balancing:</strong> Multi-plane balancing equipment to eliminate vibration and bearing wear on high-speed industrial shafts.</li><li><strong>Direct Spooling & Cut-to-Length:</strong> Continuous automated spooling for Class H magnet wire and armored cable cutting to exact customer BOM schedules.</li></ul><p>Industrial clients, manufacturing plants, and utility contractors are invited to visit our facility or submit custom repair work orders through our engineering desk.</p>",
    "coverImage": "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80",
    "author": "Engineering Operations Desk",
    "category": "Corporate Announcements",
    "tags": [
      "Facility Expansion",
      "Motor Rewind",
      "Transformer Maintenance",
      "Addis Ababa"
    ],
    "publishedAt": "2026-03-01T08:00:00Z",
    "readTime": "4 min read",
    "isAnnouncement": true,
    "isPinned": true
  },
  {
    "id": "post-iec-standards",
    "title": "Achieving Full IEC 60317 & NEMA MW 35-C Compliance for Industrial Winding Wire Supply",
    "slug": "achieving-iec-60317-nema-compliance-winding-wire",
    "excerpt": "Time Engineering secures third-party ISO and IEC conformity certifications for its virgin 99.99% ETP electrolytic copper magnet wire and high-voltage power cable inventory.",
    "content": "<p>Guaranteeing electrical integrity under extreme operating temperatures is essential for avoiding catastrophic stator burnout. Time Engineering PLC has completed comprehensive dielectric and metallurgical verification audits for our complete stock of magnet wires.</p><h3>Tested Conformance Parameters:</h3><ul><li><strong>Conductor Metallurgy:</strong> Virgin electrolytic tough pitch copper (Cu-ETP) with 100% IACS minimum electrical conductivity.</li><li><strong>Thermal Endurance:</strong> Class H (180°C) and Class 200 dual-coated polyurethane and polyamide-imide (PAI) enamel coats.</li><li><strong>Dielectric Breakdown Voltage:</strong> Exceeding 5,500V in room temperature spark tests and pinhole detection immersion assays.</li><li><strong>Flexibility & Adherence:</strong> Zero micro-cracking during mandrel wrapping at 1D and high-speed CNC automated insertion.</li></ul><p>Full Mill Test Certificates (MTC) and conformity documentation accompany all commercial consignments.</p>",
    "coverImage": "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1000&q=80",
    "author": "Quality Assurance Department",
    "category": "Quality & Standards",
    "tags": [
      "IEC 60317",
      "NEMA MW 35",
      "Quality Assurance",
      "Magnet Wire"
    ],
    "publishedAt": "2026-02-20T10:30:00Z",
    "readTime": "5 min read",
    "isAnnouncement": true,
    "isPinned": false
  },
  {
    "id": "post-utility-transformer-delivery",
    "title": "Time Engineering Delivers Custom 33kV/400V Step-Down Distribution Transformers",
    "slug": "time-engineering-industrial-substation-transformer-delivery",
    "excerpt": "Supplying heavy-duty oil-immersed distribution transformers and armored copper cabling for industrial manufacturing clusters across Oromia and Addis Ababa economic zones.",
    "content": "<p>Time Engineering PLC has successfully delivered a batch of custom step-down distribution transformers and medium-voltage copper feeders to major manufacturing facilities in the central industrial corridors.</p><p>Equipped with corrugated cooling fins, high-grade silicon steel laminations, and multi-tap off-circuit tap changers, these transformers deliver 99.1% operating efficiency and minimal load losses.</p><h3>Package Scope:</h3><ul><li>Five (5) 1600 kVA 33kV/400V ONAN oil-immersed distribution transformers.</li><li>Over 8,000 meters of 4-core 185mm² XLPE armored copper feeder cables.</li><li>Full commissioning assistance, dielectric insulation resistance logging, and oil filtration on site.</li></ul>",
    "coverImage": "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=1000&q=80",
    "author": "Commercial Projects Team",
    "category": "Project Milestones",
    "tags": [
      "Transformers",
      "Power Distribution",
      "Industrial Supply",
      "Ethiopia"
    ],
    "publishedAt": "2026-02-10T12:00:00Z",
    "readTime": "4 min read",
    "isAnnouncement": true,
    "isPinned": false
  },
  {
    "id": "post-awg-guide",
    "title": "Comprehensive AWG vs Metric (mm) Wire Gauge Guide for Motor Rewinding",
    "slug": "comprehensive-awg-vs-metric-wire-gauge-guide-motor-rewinding",
    "excerpt": "Detailed comparison charts, cross-sectional area calculations, and ampacity guidelines when switching between American Wire Gauge and Metric enameled magnet wire.",
    "content": "<p>Selecting the precise cross-sectional conductor area is the single most critical factor when rewinding three-phase induction stators or building high-frequency transformers.</p><h3>Why Gauge Accuracy Matters</h3><p>Even a 5% reduction in conductor area increases winding resistance proportionally, triggering exponential $I^2R$ copper losses and localized hot spots that degrade the enamel coating prematurely.</p><h3>Conversion Formulas:</h3><p>To convert AWG gauge $n$ to diameter in millimeters:</p><pre><code>d = 0.127 mm × 92^((36 - n) / 39)</code></pre><p>Refer to our downloadable charts in the technical resources section for pre-calculated values from 10 AWG down to 40 AWG.</p>",
    "coverImage": "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1000&q=80",
    "author": "Dr. Alistair Ross, Chief Metallurgist",
    "category": "Technical Standards",
    "tags": [
      "wire gauge",
      "AWG",
      "motor rewinding",
      "copper wire",
      "IEC standards"
    ],
    "publishedAt": "2026-02-15T09:00:00Z",
    "readTime": "6 min read",
    "isAnnouncement": false,
    "isPinned": false
  },
  {
    "id": "post-class-h-insulation",
    "title": "Understanding IEC 60317-13 Class H (180°C) vs Class 200 Dual-Coated Enamels",
    "slug": "understanding-iec-60317-13-class-h-vs-class-200-dual-coated-enamels",
    "excerpt": "Why modern high-efficiency electric vehicle and industrial inverter-driven motors require polyamide-imide dual-layer overcoats to combat high-frequency PWM voltage spikes.",
    "content": "<p>With the widespread adoption of Variable Frequency Drives (VFDs) utilizing high-speed IGBT and SiC switching, motor winding insulation is exposed to steep dV/dt voltage transients and partial discharge phenomenon.</p><h3>The Advantage of Dual Coating</h3><p>A dual-coated wire combines a thick base of THEIC polyester with a thin, tough outer skin of Polyamide-imide (PAI). The PAI top coat provides exceptional mechanical toughness during automated coil insertion while maintaining chemical resistance to varnishes and refrigerants.</p>",
    "coverImage": "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1000&q=80",
    "author": "Elena Rostova, Insulation Specialist",
    "category": "Insulation Science",
    "tags": [
      "insulation",
      "Class H",
      "IEC 60317-13",
      "VFD motors"
    ],
    "publishedAt": "2026-02-28T14:30:00Z",
    "readTime": "8 min read",
    "isAnnouncement": false,
    "isPinned": false
  },
  {
    "id": "post-submersible-wire-selection",
    "title": "Deep-Well Submersible Pump Wire: Polypropylene vs PA Double-Insulation Selection Guide",
    "slug": "deep-well-submersible-pump-wire-selection-guide",
    "excerpt": "Engineering criteria for preventing hydrostatic dielectric breakdown and chemical erosion in agricultural and municipal groundwater pumping systems.",
    "content": "<p>Submersible borehole pump motors operate in harsh environments where windings are constantly surrounded by water under pressures exceeding 30 to 50 bar. Standard enameled magnet wire will fail within minutes due to water absorption.</p><h3>Critical Selection Requirements:</h3><ul><li><strong>Water Absorption Rate:</strong> Modified polypropylene (PP) insulation exhibits virtually zero water uptake (< 0.01% after 1,000 hours continuous immersion).</li><li><strong>Dielectric Withstand:</strong> Tested to 3,000V AC immersion test in saline electrolyte.</li><li><strong>Abrasion Overcoat:</strong> Polyamide (Nylon) jacketing prevents mechanical nicking during dense automatic stator slot filling.</li></ul><p>Time Engineering stocks full sizes from 0.8mm to 3.0mm solid and stranded submersible winding wires with guaranteed continuous operation up to 90°C.</p>",
    "coverImage": "https://images.unsplash.com/photo-1544724569-5f546fd6f2b5?auto=format&fit=crop&w=1000&q=80",
    "author": "Technical Services Desk",
    "category": "Technical Resources",
    "tags": [
      "submersible wire",
      "water pumps",
      "insulation",
      "borehole motors"
    ],
    "publishedAt": "2026-03-05T11:00:00Z",
    "readTime": "5 min read",
    "isAnnouncement": false,
    "isPinned": false
  }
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
    "id": "usr-super-admin",
    "name": "Alexander Wright",
    "email": "admin@timeengineeringplc.com",
    "role": "super_admin",
    "avatar": "/images/avatars/admin.jpg",
    "salt": "9f4145216a8edaa755871b65d447de23",
    "passwordHash": "e7d6ad946975f38acbbfd8eb6bc39a5999d2340ce6aaa3bce91a5182c968e90c4e7324f507defd4b6d35029cc9a3158ce3c7d4a15a3544c249060d6f670beb98",
    "status": "active",
    "createdAt": "2026-01-01T00:00:00Z",
    "lastLogin": "2026-11-20T14:38:58.134Z"
  },
  {
    "id": "usr-prod-admin",
    "name": "Sarah Jenkins",
    "email": "manager@timeengineeringplc.com",
    "role": "product_admin",
    "avatar": "/images/avatars/sarah.jpg",
    "salt": "1b490ac1d097289f04d66dccc784ee0c",
    "passwordHash": "2b5da26e3b3370305a38421359f3030b791a5f7d556e60d34c95c4da3cdb3fde6b902756cf37c53a5d5c09b254b88dae945b944bf442347e53a0da779cf211bb",
    "status": "active",
    "createdAt": "2026-01-05T00:00:00Z"
  },
  {
    "id": "usr-content-admin",
    "name": "David Chen",
    "email": "editor@timeengineeringplc.com",
    "role": "content_admin",
    "avatar": "/images/avatars/david.jpg",
    "salt": "e75183828ce485c01590dac4c7ee8d76",
    "passwordHash": "00ec235a96e04bcdc32ee2bab4c275099630fb5de3dc09fde06ae18d287190b593ac21e1f062104586d1d64557e16f75350a106efbebbe6cc8dfd8fbb095cad5",
    "status": "active",
    "createdAt": "2026-01-10T00:00:00Z"
  },
  {
    "id": "usr-sales-rep",
    "name": "Michael Vance",
    "email": "sales@timeengineeringplc.com",
    "role": "sales_viewer",
    "avatar": "/images/avatars/michael.jpg",
    "salt": "2b35f2f52e2f2c41234a039b4a250f4a",
    "passwordHash": "00cf5e75c397f3f942d43dcd5adb814dd46a8f19ccfa2d1039020aa4562096ae16d53f8610f007b9e8ec4a6d5a94638b1b9ab4fc9c09a8d6db34a85d75470960",
    "status": "active",
    "createdAt": "2026-01-15T00:00:00Z"
  }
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
    "id": "team-ceo-gyteom",
    "name": "Gyteom Tesfay",
    "role": "CEO",
    "isTopLeader": true,
    "image": "/images/team/ceo.jpg",
    "quote": "At Time Engineering PLC, our unwavering commitment is powering Ethiopia's industrial transformation. We supply the highest grade conductors, heavy machinery, and power equipment to ensure zero downtime for our manufacturing, infrastructure, and utility partners across East Africa.",
    "bio": "Over 25 years leading industrial machinery importation, high-voltage electrical engineering, and manufacturing supply chains across East Africa.",
    "order": 1,
    "email": "ceo@timeengineeringplc.com",
    "phone": "+251 114 424570",
    "website": "https://timeengineeringplc.com",
    "linkedin": "https://linkedin.com/company/time-engineering-trading"
  },
  {
    "id": "team-ermias",
    "name": "Ermias Tsigabu",
    "role": "COO & CO-FOUNDER",
    "isTopLeader": false,
    "image": "/images/team/ermias.jpg",
    "bio": "Overseeing nationwide logistics, heavy machinery inventory distribution, and central warehouse operations across Addis Ababa and regional industrial zones.",
    "order": 2,
    "email": "ermias@timeengineeringplc.com",
    "phone": "+251 911 424570",
    "website": "https://timeengineeringplc.com",
    "linkedin": "https://linkedin.com"
  },
  {
    "id": "team-birhane",
    "name": "Birhane Araya",
    "role": "CTO & CO-FOUNDER",
    "isTopLeader": false,
    "image": "/images/team/birhane.jpg",
    "bio": "Leading electrical technical QA, dielectric standards compliance (IEC 60317 & NEMA MW 35-C), and motor winding diagnostics.",
    "order": 3,
    "email": "birhane@timeengineeringplc.com",
    "phone": "+251 911 424571",
    "website": "https://timeengineeringplc.com",
    "linkedin": "https://linkedin.com"
  },
  {
    "id": "team-efrem",
    "name": "Efrem Guesh",
    "role": "VP OF COMMERCIAL TRADING",
    "isTopLeader": false,
    "image": "/images/team/efrem.jpg",
    "bio": "Directing major utility tenders, heavy machinery procurement, and B2B corporate partnerships with manufacturing industries.",
    "order": 4,
    "email": "efrem@timeengineeringplc.com",
    "phone": "+251 911 424572",
    "website": "https://timeengineeringplc.com",
    "linkedin": "https://linkedin.com"
  }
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
