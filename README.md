# VoltPulse Electrical Industries - Dynamic E-Commerce & Company Portal

A modern, production-ready, fully dynamic and admin-driven website built for industrial electrical equipment manufacturers and distributors (enameled copper magnet wire, submersible motor winding wire, heavy XLPE armored power cables, cast resin dry-type distribution transformers, IE4 three-phase induction motors, industrial switchgear, air circuit breakers, and high-voltage testing instruments).

Built strictly in accordance with the **Dynamic Electrical Equipment E-Commerce / Company Website Requirements Specification**.

---

## 🌟 Key System Capabilities

### 1. 100% Dynamic & Configurable (Zero Hard-Coded Values)
- **Real-Time Dynamic Theming**: Every color (Primary, Hover, Secondary Navy, Accent Amber, Surface, Background, Text) is managed from the Admin Panel and injected dynamically via CSS custom variables (`:root`) without needing any code changes or redeployment.
- **Dynamic Homepage Modular Block Builder**: Reorder, enable/disable, and configure home sections (Hero banner slider, Trust metrics, Featured categories, Featured products, Why choose us, Interactive category showcase, Promotional countdown banner, Testimonials, Engineering blog, Call-to-action strip, Newsletter).
- **Navigation & Menu Management**: Multi-level navigation builder for Header, Footer (Mega, Classic, Minimal), and Mobile drawer.
- **CMS Pages & Content Blocks**: Dynamic page builder for About Us, Engineering Services, Case Studies, Terms of Sale, Privacy Policy, and FAQs.

### 2. Deep Industrial Catalog & Engineering Parameters
- **Multi-Mode Catalog Display**:
  - **Detailed Technical Cards**: Full specifications preview, gauge options, tier pricing, MOQ, stock status.
  - **Classic Grid**: 3 & 4 column visual display with badges.
  - **Table / List View**: High-density engineering format showing Conductor Metallurgy, Wire Gauge, Voltage Rating, and Inventory.
  - **Compact Mode**: Minimal footprint list.
- **Specification Engine**: Dynamic key-value attributes (Conductor material, Insulation grade, Thermal class 180°C / 200°C, Dielectric breakdown voltage, Standards IEC 60317 / NEMA MW 35-C, Ingress protection IP55, etc.).
- **Multi-Gauge & Dimension Variants**: Configure multiple gauges (e.g., 18 AWG, 20 AWG, 22 AWG, 24 AWG or 4x25mm², 4x50mm², 4x185mm²) with unique SKUs, stock levels, and price tags per product.
- **Tiered Volume Pricing**: Direct B2B quantity breaks (e.g., 1-5 spools, 6-20 spools, 21+ spools) with unit labels (`/spool`, `/meter`, `/unit`).
- **Interactive Comparison Matrix**: Compare up to 4 electrical products side-by-side on all electrical parameters.
- **Downloadable Technical PDF Datasheets**: Attach verified mill test certificates (MTC), dimensional drawings, and AWG to metric conversion charts.

### 3. Commercial B2B Quotation (RFQ) System
- **Request for Quote (RFQ) Schedule**: Industrial buyers can add spools, cables, and motors to a quotation schedule with custom cutting lengths, spool weights, and delivery tolerances.
- **Direct Lead Pipeline**: Formal RFQ submissions with automated reference ID tracking (`inq-xxx`), customer company, destination port, and required delivery urgency (e.g., Urgent plant breakdown vs scheduled project).
- **Admin Workflow Management**: Sales engineers can review bills of materials, change status (`new` → `reviewed` → `quoted` → `converted` → `closed`), assign engineers, and record internal notes.

### 4. Internationalization & Compliance
- **Multi-Language Architecture**: English, German (Deutsch), Spanish (Español), and Arabic (العربية with native RTL support).
- **Role-Based Access Control (RBAC)**: Super Admin, Product Admin, Content Admin, and Sales Order Viewer.
- **Immutable Audit Trail**: Full activity logging for all administrative modifications.
- **CSV Catalog Export**: One-click download of the complete products catalog for ERP or spreadsheet sync.
- **SEO & Structured Data**: Built-in Schema.org `Product` JSON-LD microdata, Open Graph tags, canonical URLs, and dynamic metadata.

---

## 🏗️ Architecture & Technology Stack

| Layer | Technology |
|---|---|
| **Framework** | Next.js 14 (App Router) |
| **Language** | TypeScript (Strict Mode) |
| **Styling** | Tailwind CSS + CSS Custom Properties Engine |
| **Icons** | Lucide React |
| **Storage Engine** | Atomic File-Based JSON Storage Engine (`lib/db.ts`) with zero-configuration embedded persistence |
| **State Management** | React Context (`RFQProvider`, `CompareProvider`, `LanguageProvider`) |

---

## 📂 Project Structure

```
├── app/
│   ├── layout.tsx                   # Global Root Layout & dynamic CSS variable injector
│   ├── page.tsx                     # Dynamic modular Homepage renderer
│   ├── globals.css                  # Tailwind styles and custom scrollbars
│   ├── products/
│   │   ├── page.tsx                 # Public Catalog page with filters & search
│   │   ├── product-listing-client.tsx
│   │   └── [slug]/
│   │       ├── page.tsx             # Comprehensive Product Detail page
│   │       └── product-detail-client.tsx
│   ├── categories/page.tsx          # Dynamic category tree
│   ├── compare/page.tsx             # Side-by-side electrical parameters comparison
│   ├── rfq/page.tsx                 # Formal Request for Quote (RFQ) submission
│   ├── about/page.tsx               # About Us page
│   ├── services/page.tsx            # Engineering Services & Custom Winding
│   ├── projects/page.tsx            # Case Studies & Installations Gallery
│   ├── blog/
│   │   ├── page.tsx                 # Technical Resources & Bulletins listing
│   │   └── [slug]/page.tsx          # Technical Whitepaper reader
│   ├── contact/page.tsx             # Contact Us with Form & Maps
│   ├── faq/page.tsx                 # Engineering FAQ
│   ├── pages/[slug]/page.tsx        # Dynamic CMS Pages (Terms, Privacy, etc.)
│   ├── admin/
│   │   ├── layout.tsx               # Admin Sidebar & Control Panel shell
│   │   ├── page.tsx                 # Executive Dashboard & KPIs
│   │   ├── products/
│   │   │   ├── page.tsx             # Products Table & CSV Export
│   │   │   ├── new/page.tsx         # Add Product & Gauge Variants
│   │   │   └── [id]/page.tsx        # Edit Product
│   │   ├── categories/page.tsx      # Category Tree Manager
│   │   ├── inquiries/page.tsx       # RFQ & Lead Pipeline Workflow
│   │   ├── homepage/page.tsx        # Homepage Modular Section Builder
│   │   ├── settings/page.tsx        # Live Branding & Theme Customizer
│   │   ├── pages/page.tsx           # CMS Pages Manager
│   │   ├── menus/page.tsx           # Multi-Level Navigation Menu Manager
│   │   ├── media/page.tsx           # Media Library
│   │   ├── users/page.tsx           # Role-Based Access Control (RBAC)
│   │   └── activity/page.tsx        # Audit Trail & System Log
│   └── api/
│       ├── settings/route.ts        # GET, PUT Branding Settings
│       ├── products/route.ts        # GET, POST Products
│       ├── products/[id]/route.ts   # GET, PUT, DELETE Product
│       ├── categories/route.ts      # GET, POST Categories
│       ├── categories/[id]/route.ts # GET, PUT, DELETE Category
│       ├── inquiries/route.ts       # GET, POST RFQ/Contact Leads
│       ├── inquiries/[id]/route.ts  # PUT Inquiry Status & Notes
│       ├── homepage/sections/route.ts # GET, PUT Homepage Blocks
│       ├── pages/route.ts           # GET, POST CMS Pages
│       ├── menus/route.ts           # GET, PUT Menus
│       ├── users/route.ts           # GET, POST, PUT, DELETE Users
│       ├── activity/route.ts        # GET Audit Logs
│       └── export/products/route.ts # GET CSV Catalog Export
├── components/
│   ├── header.tsx                   # Top bar, Navbar, Autocomplete Search, Cart Badges
│   ├── footer.tsx                   # Mega 5-column footer
│   ├── product-card.tsx             # 4-mode product card (Detailed, Classic, Compact, Table)
│   ├── rfq-drawer.tsx               # Slide-over quotation schedule drawer
│   ├── homepage-sections.tsx        # 11 dynamic section renderers
│   └── admin/
│       └── product-form.tsx         # Comprehensive Product & Variant editor
├── context/
│   ├── rfq-context.tsx              # RFQ schedule cart state with localStorage
│   ├── compare-context.tsx          # Comparison list state
│   └── language-context.tsx         # Multi-language dictionary
├── lib/
│   ├── types.ts                     # Strict TypeScript interfaces
│   ├── seed-data.ts                 # Realistic electrical seed inventory
│   ├── db.ts                        # Atomic JSON persistence database engine
│   ├── theme-provider.tsx           # Real-time CSS custom property injector
│   └── utils.ts                     # Currency & string formatters
└── data/                            # Persistent JSON database records
```

---

## ⚡ Realistic Seed Catalog Included

The website comes pre-seeded with realistic, high-grade electrical equipment:
1. **Class H 180°C Dual-Coat Enameled Copper Magnet Wire**: 18 AWG to 24 AWG, IEC 60317-13, NEMA MW 35-C compliant.
2. **Submersible Motor Polypropylene Winding Wire**: Dual-layer extruded PP & Nylon water-proof wire for deep-well wet stator pumps.
3. **0.6/1kV 4-Core XLPE SWA Armored Industrial Power Cable**: Multi-strand plain annealed copper, BS 5467 / IEC 60502-1.
4. **1000 kVA 11kV/415V Cast Resin Dry-Type Distribution Transformer**: EcoDesign Tier 2, Dyn11, PT100 temperature monitoring.
5. **IE4 Super Premium Efficiency 55kW (75HP) Three-Phase Induction Motor**: 4-pole, 1480 RPM, IP55 cast iron frame.
6. **3200A 4-Pole 65kA Air Circuit Breaker (ACB)**: Microprocessor trip unit, Modbus RTU telemetry, drawout cradle.
7. **Electrolytic Tough Pitch (ETP) Copper Busbars (99.9% Cu)**: Bare and tin-plated flat bars conforming to ASTM B187.
8. **5kV Industrial Digital Megohmmeter & Insulation Resistance Tester**: Automated PI/DAR diagnostics with USB export.
9. **CNC 4-Spindle Automatic Stator Coil Winding Machine**: Programmable servo tensioners for transformer and motor repair.

---

## 🚀 Running the Project

### Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the public website.
Open [http://localhost:3000/admin](http://localhost:3000/admin) to access the Admin Panel.

### Production Build
```bash
npm run build
npm start
```

---

## 📖 Admin Guide: Managing Your Portal

### 1. Changing Brand Colors & Theme
1. Navigate to **Admin Panel** (`/admin`) → **Branding & Theme** (`/admin/settings`).
2. Click **Theme & Colors**.
3. Use the interactive color pickers for **Primary Brand Color**, **Primary Hover**, **Secondary Navy**, **Accent Amber**, and **Background Tone**.
4. Adjust the **Border Radius** slider (from sharp 0px to rounded 24px) or choose heading fonts (Inter, Roboto, Montserrat, Oswald).
5. Click **Save Settings** — your frontend updates immediately!

### 2. Adding or Editing Products & Wire Gauges
1. Go to **Products & Wires** (`/admin/products`) and click **Add New Product**.
2. Enter the Product Name, SKU, Category, and Short Summary.
3. In **Electrical Parameters**, add custom key-value specifications (e.g. *Thermal Class: Class H*, *Breakdown Voltage: > 8.5 kV*).
4. In **Gauge Variants**, define multiple wire gauges (e.g. *18 AWG*, *20 AWG*) with individual prices and inventory counts.
5. Set the preferred card style (*Detailed Specs*, *Classic*, *Table*, or *Compact*).
6. Click **Publish Product**.

### 3. Customizing the Homepage Sections
1. Go to **Homepage Builder** (`/admin/homepage`).
2. Use the **Up/Down arrows** to change the order of sections (e.g. move *Featured Categories* above *Trust Bar*).
3. Click the eye icon to enable or disable any section.
4. Click **Configure** on any block to change display titles and engineering subtitles.
5. Click **Save Block Layout**.

### 4. Handling RFQs and Inquiries
1. Go to **Orders & RFQs** (`/admin/inquiries`).
2. Select any incoming inquiry from the list to view the customer coordinates and their requested bill of materials.
3. Update the status workflow (*New* → *Reviewed* → *Quoted* → *Converted*).
4. Assign a sales engineer and record internal notes.

