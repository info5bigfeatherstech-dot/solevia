import type { KeyFact, WhyWorkItem, OrderStep, FabricOption, CustomizationService, ExportMarket, FaqItem } from '../types';

export const companyDetails = {
  legalName: 'Solevia Exports',
  tradeName: 'Solevia Exports – B2B Export',
  tagline: "Women's Dresses, Made for Export",
  subTagline: 'Wholesale manufacturing, private label OEM/ODM, and worldwide container & air shipping for retailers, boutiques, and apparel importers.',
  establishedYear: 2006,
  headquarters: 'Apparel Export Industrial Zone, Unit 14-B, Garment Park',
  cityCountry: 'Export Zone, India / Direct Shipping Ports: Nhava Sheva & Mumbai Air Cargo',
  phone: '+91 (22) 8492-3001',
  whatsapp: '+91 98200 45192',
  email: 'inquiries@soleviaexports.com',
  salesEmail: 'export-sales@soleviaexports.com',
  workingHours: 'Monday – Saturday: 08:30 – 19:30 (IST / UTC+5:30)',
  iecCode: 'IEC: 0308049182',
  portOfLoading: 'Nhava Sheva (JNPT) / Mundra / BOM Air Cargo',
};

export const keyFacts: KeyFact[] = [
  {
    label: 'Years in Garment Export',
    value: '18+',
    subtext: 'Established in 2006 supplying international markets',
  },
  {
    label: 'Monthly Production Capacity',
    value: '120,000',
    subtext: 'Pieces across 4 dedicated dress production lines',
  },
  {
    label: 'Global Export Markets',
    value: '38',
    subtext: 'Regular shipments to EU, US, UK, GCC & AU',
  },
  {
    label: 'Minimum Order Quantity',
    value: '100 pcs',
    subtext: 'Per style / colorway with custom size breakdowns',
  },
];

export const whyWorkPoints: WhyWorkItem[] = [
  {
    id: 'oem-odm',
    title: 'OEM/ODM & Private Label Production',
    description: 'We turn your sketches, tech packs, or reference samples into production-ready garments with your custom branding, neck labels, care tags, and packaging.',
    bulletPoints: [
      'Full custom pattern grading & digitizing',
      'Woven labels, printed tags & barcodes',
      'Strict brand confidentiality & design protection',
    ],
  },
  {
    id: 'low-moq',
    title: 'Realistic Low Minimums (100 Pcs)',
    description: 'Flexible order quantities allow boutique owners and multi-door chains to test new collections without over-committing working capital.',
    bulletPoints: [
      '100 pcs per style / colorway baseline',
      'Assorted size ratios (XS through 3XL)',
      'Tiered volume pricing for 500+ / 1,000+ unit orders',
    ],
  },
  {
    id: 'quality-control',
    title: 'AQL 2.5 In-House Quality Inspection',
    description: 'Every production lot undergoes rigorous 4-point fabric inspection, inline stitching checks, and 100% final needle detection before packing.',
    bulletPoints: [
      'Inline quality checkpoints at every line',
      'Color fastness, seam slippage & shrinkage lab tests',
      'Detailed pre-shipment inspection report with high-res photos',
    ],
  },
  {
    id: 'on-time-shipping',
    title: 'Guaranteed On-Time Dispatch',
    description: 'Clear milestone schedules from fabric sourcing to vessel departure. We maintain a 98.4% on-schedule dispatch rate for scheduled seasonal drop dates.',
    bulletPoints: [
      'Real-time production status updates',
      'Direct contracts with Maersk, MSC, and DHL/FedEx',
      'Complete export customs documentation clearance',
    ],
  },
  {
    id: 'custom-sizing',
    title: 'Accurate US, UK & EU Fit Standards',
    description: 'We grade using validated international sizing charts to eliminate fit issues that cause returns in destination consumer markets.',
    bulletPoints: [
      'Graded for US Missy/Contemporary, UK High Street, or EU standards',
      'Dedicated plus-size blocks developed on live fit models',
      'Tolerance maintained within +/- 0.5 cm',
    ],
  },
  {
    id: 'sample-service',
    title: 'Rapid Prototyping & Sample Service',
    description: 'Receive physical fit and pre-production samples within 7–10 working days using exact fabric swatches and accurate trims.',
    bulletPoints: [
      '7-day counter sample turnaround on receipt of tech pack',
      'Curated digital swatch books sent by courier',
      'Sample fee 100% deductible against subsequent bulk order',
    ],
  },
];

export const orderSteps: OrderStep[] = [
  {
    step: 1,
    title: 'Inquiry & Tech Pack Submission',
    leadTime: 'Within 24 Hours',
    description: 'Send us your designs, CAD sketches, reference photos, or select from our catalogue styles. Provide target order quantities and required fabrics.',
    buyerAction: 'Buyer sends tech pack or selected item codes + quantity targets.',
  },
  {
    step: 2,
    title: 'Quotation & Counter Sample',
    leadTime: '5 – 7 Working Days',
    description: 'We issue an itemized FOB/CIF quotation along with fabric options. Upon quotation sign-off, our sampling room constructs your fitting sample.',
    buyerAction: 'Buyer reviews sample photos or receives physical sample via courier.',
  },
  {
    step: 3,
    title: 'Fit Approval & Order Deposit',
    leadTime: '3 – 5 Days',
    description: 'You review fit, measurements, and fabric hand-feel. Once the Pre-Production Sample (PPS) is formally approved, the sales contract is signed.',
    buyerAction: 'Buyer approves PPS and remits commercial deposit (T/T or L/C).',
  },
  {
    step: 4,
    title: 'Bulk Production & Inline QC',
    leadTime: '20 – 30 Days',
    description: 'Fabric cutting, sewing, embroidery/printing, and buttoning proceed under continuous AQL 2.5 quality surveillance. Weekly progress photos provided.',
    buyerAction: 'Buyer receives interim inline progress report and packaging mockups.',
  },
  {
    step: 5,
    title: 'Final QC, Dispatch & Customs Docs',
    leadTime: '3 – 5 Days to Port',
    description: 'Final needle detector screening, master carton packing, and shipping handover. We issue Bill of Lading, Certificate of Origin, Packing List, and Invoice.',
    buyerAction: 'Buyer conducts 3rd-party inspection if desired, pays balance, receives B/L.',
  },
];

export const fabricTypes: FabricOption[] = [
  {
    category: 'Natural Cottons & Linens',
    materials: ['100% Combed Cotton Poplin', 'French Linen Blends (55/45)', 'Cotton Cambric', 'Broderie Anglaise Eyelet'],
    features: 'Pre-shrunk, yarn-dyed or solid reactive dyed, breathable hand-feel, ideal for resort & daywear.',
  },
  {
    category: 'Rayons & Sustainable Viscose',
    materials: ['Lenzing EcoVero Crepe', 'Rayon Slub Challis', 'Modal Jersey', 'Viscose Dobby Weave'],
    features: 'High drape fluidity, silky hand-feel, vibrant disperse print reproduction, excellent recovery.',
  },
  {
    category: 'Chiffons, Georgettes & Satins',
    materials: ['Micro-denier Poly Georgette', 'Satin Charmeuse', 'Accordion Pleated Chiffon', 'Silk-Touch Crepe'],
    features: 'Wrinkle-resistant, rich lustre, non-static treatment, durable seam-slip strength Grade 4.',
  },
  {
    category: 'Structured Suitings & Knits',
    materials: ['Heavy Poly-Spandex Crepe', 'Ponte di Roma 280 GSM', 'Suiting Twill', 'Stretch Velvet'],
    features: 'Form-retaining, 2-way & 4-way stretch stability, opaque weight for office & eveningwear.',
  },
];

export const customizationOptions: CustomizationService[] = [
  {
    title: 'Custom Brand Trims & Labels',
    description: 'Woven damask main neck labels, printed satin care labels with multiple language translations, branded heat transfers, and paper hang tags.',
    capabilities: ['Recycled polyester yarn labels', 'Barcoded price stickers with SKU mapping', 'Custom metal charms & engraved buttons'],
  },
  {
    title: 'Printing & Surface Embellishment',
    description: 'Modern rotary screen printing, high-precision digital sublimation, discharge printing on dark grounds, computer embroidery, and smocking.',
    capabilities: ['Pantone color matching (PMS standard)', 'All-over repeat prints and engineered panel placements', 'Delicate eyelet and multi-color embroidery'],
  },
  {
    title: 'Retail-Ready Custom Packaging',
    description: 'Garments packed to your exact distribution warehouse guidelines, ready for direct fulfillment or retail rack display.',
    capabilities: ['Self-adhesive biodegradable polybags', 'Hanger pack shipments with custom branded hangers', '7-ply heavy corrugated cartons with humidity barrier'],
  },
];

export const exportMarkets: ExportMarket[] = [
  {
    region: 'North America (United States & Canada)',
    ports: 'Direct ocean freight to Los Angeles (26 days), New York (22 days); Air to JFK / ORD / LAX (4-5 days)',
    terms: ['FOB Nhava Sheva', 'CIF New York / Los Angeles', 'DDP by request'],
    transitTimeEstimate: 'Ocean: 22–28 days | Air: 4–6 business days',
  },
  {
    region: 'Western & Northern Europe',
    ports: 'Direct container to Rotterdam, Hamburg, Felixstowe, Le Havre, Barcelona; Air to FRA / LHR / CDG',
    terms: ['FOB Nhava Sheva', 'CIF Rotterdam / Felixstowe', 'EXW Factory'],
    transitTimeEstimate: 'Ocean: 18–24 days | Air: 3–5 business days',
  },
  {
    region: 'GCC & Middle East (UAE, Saudi Arabia, Kuwait)',
    ports: 'Direct feeder vessels to Jebel Ali (Dubai - 4 days), Dammam, Jeddah; Daily air cargo connections',
    terms: ['FOB', 'CIF Jebel Ali / Dammam', 'Air Freight DDU'],
    transitTimeEstimate: 'Ocean: 4–8 days | Air: 2–3 business days',
  },
  {
    region: 'Australia & New Zealand',
    ports: 'Direct services to Melbourne, Sydney, Brisbane, Auckland',
    terms: ['FOB', 'CIF Sydney / Melbourne'],
    transitTimeEstimate: 'Ocean: 16–22 days | Air: 4–6 business days',
  },
];

export const certifications = [
  {
    code: 'ISO 9001:2015',
    title: 'Quality Management System',
    description: 'Certified standard operating procedures for garment pattern drafting, cutting, sewing, and final release.',
  },
  {
    code: 'BSCI Social Audit',
    title: 'Business Social Compliance Initiative',
    description: 'Audited ethical working conditions, fair wages, zero child labor, and workplace health & safety standards.',
  },
  {
    code: 'OEKO-TEX Standard 100',
    title: 'Harmful Substances Tested',
    description: 'All fabrics, sewing threads, linings, and buttons are certified free of toxic chemicals, heavy metals, and AZO dyes.',
  },
  {
    code: 'Sedex SMETA 4-Pillar',
    title: 'Sedex Members Ethical Trade Audit',
    description: 'Independent third-party verification of labor standards, health and safety, business integrity, and environment.',
  },
];

export const faqList: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'What is your Minimum Order Quantity (MOQ)?',
    answer: 'Our standard baseline MOQ is 100 pieces per style/colorway. Within that 100-piece threshold, you can distribute sizes according to your requirements (e.g. S:20, M:35, L:30, XL:15). For complex evening dresses or bespoke embroideries, minimums start from 80 pieces.',
  },
  {
    id: 'faq-2',
    question: 'How long does sample development take and how much does it cost?',
    answer: 'Standard proto and counter samples require 5–7 working days upon receipt of tech pack specifications and fabric confirmation. Fit sample fees range from $35 to $65 depending on garment complexity. All initial sample fees are 100% credited against your final commercial bulk order invoice.',
  },
  {
    id: 'faq-3',
    question: 'What are your standard bulk production lead times?',
    answer: 'For repeat catalogue styles using in-stock yarns/fabrics, lead time is 20–25 days from Pre-Production Sample (PPS) sign-off. For custom-dyed or bespoke rotary-printed fabrics, production requires 30–35 days. Air cargo orders can be prioritized on dedicated rush lines upon request.',
  },
  {
    id: 'faq-4',
    question: 'What payment terms do you accept for export orders?',
    answer: 'For new buyers, our standard terms are 30% advance deposit upon Sales Contract signing with 70% balance payable against copy of original Bill of Lading (B/L) and inspection report. For established long-term partners and volume orders exceeding $50,000, we accept Irrevocable Letter of Credit at Sight (L/C at sight) opened with a first-class international bank.',
  },
  {
    id: 'faq-5',
    question: 'Can you produce private label garments with our custom branding?',
    answer: 'Yes, 100% of our production is dedicated to OEM/ODM and private label export. We manufacture custom woven main labels, satin wash care labels with country-specific compliance texts, barcoded hang tags, branded buttons/zippers, and branded polybag packaging according to your artwork files.',
  },
  {
    id: 'faq-6',
    question: 'Which shipping terms (Incoterms) do you work with?',
    answer: 'We routinely quote under FOB (Free On Board) Nhava Sheva / Mumbai port, CIF (Cost, Insurance & Freight) to your designated destination seaport or airport, and EXW (Ex-Works) factory if you prefer to arrange logistics via your own forwarder. We prepare all commercial invoices, packing lists, and Certificates of Origin for customs clearance.',
  },
];
