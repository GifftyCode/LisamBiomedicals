import type images from "@/content/images.json";

export type Product = {
  slug: string;
  name: string;
  category: string; // category slug from config/categories
  unit: string;
  summary: string;
  /** Price in naira. Null means the item is sold by quotation. */
  price: number | null;
  inStock: boolean;
  isNew?: boolean;
  featured?: boolean;
  image: keyof typeof images;
  imageAlt: string;
  sku: string;
  features: string[];
  specs: [label: string, value: string][];
};

// SAMPLE CATALOGUE: names, pack sizes and prices are placeholders for layout and testing.
// Replace with the client's real catalogue before launch.
export const products: Product[] = [
  {
    slug: "sequential-embryo-culture-media-kit",
    name: "Sequential Embryo Culture Media Kit",
    category: "culture-media",
    unit: "Kit, 3 x 30 mL",
    summary: "Cleavage and blastocyst media with matching wash solution for day 1 to day 6 culture.",
    price: 185000,
    inStock: true,
    isNew: true,
    featured: true,
    image: "prod-culture-media-kit",
    imageAlt: "Rack of sealed media vials with white caps",
    sku: "LB-CM-101",
    features: [
      "Separate cleavage and blastocyst formulations for day 1 to day 6",
      "Matching wash medium included for gamete and embryo rinsing",
      "Ready to use with no added protein preparation needed",
      "Lot-specific quality documentation supplied with each kit",
    ],
    specs: [
      ["Contents", "3 x 30 mL"],
      ["Storage", "2°C to 8°C, protected from light"],
      ["Use", "Embryo culture under oil in a CO2 incubator"],
      ["Shelf life", "Printed on each bottle"],
    ],
  },
  {
    slug: "gamete-handling-medium",
    name: "Gamete Handling Medium with HEPES",
    category: "culture-media",
    unit: "Bottle, 100 mL",
    summary: "Buffered medium for oocyte retrieval, washing and handling outside the incubator.",
    price: 54000,
    inStock: true,
    image: "prod-handling-medium",
    imageAlt: "Pipette drawing clear medium from a glass bottle",
    sku: "LB-CM-102",
    features: [
      "HEPES buffered to hold pH outside the incubator",
      "Suited to oocyte retrieval, washing and ICSI handling",
      "Ready to use straight from the bottle",
    ],
    specs: [
      ["Volume", "100 mL"],
      ["Storage", "2°C to 8°C"],
      ["Use", "Handling in room air at 37°C"],
    ],
  },
  {
    slug: "embryo-culture-oil",
    name: "Embryo Culture Oil",
    category: "culture-media",
    unit: "Bottle, 100 mL",
    summary: "Washed, sterile light mineral oil for overlaying culture drops and limiting evaporation.",
    price: 38500,
    inStock: true,
    image: "prod-culture-oil",
    imageAlt: "Glass bottle and beaker with a serological pipette",
    sku: "LB-CM-103",
    features: [
      "Washed light mineral oil for overlaying culture drops",
      "Reduces evaporation and keeps pH and temperature stable",
      "Sterile filtered and bottled for laboratory use",
    ],
    specs: [
      ["Volume", "100 mL"],
      ["Storage", "Room temperature, away from light"],
      ["Use", "Overlay for microdrop culture"],
    ],
  },
  {
    slug: "center-well-culture-dish",
    name: "Center-Well IVF Culture Dish",
    category: "consumables",
    unit: "Pack of 20",
    summary: "Sterile organ-style dishes with a central well for insemination and embryo culture.",
    price: 27000,
    inStock: true,
    image: "prod-culture-dish",
    imageAlt: "Clear culture dish and glass tubes on a white bench",
    sku: "LB-CS-201",
    features: [
      "Central well with outer moat for humidity and handling",
      "Clear optics for inspection under the stereo microscope",
      "Individually wrapped and sterile",
    ],
    specs: [
      ["Pack size", "20 dishes"],
      ["Material", "Optically clear polystyrene"],
      ["Sterility", "Sterile, single use"],
    ],
  },
  {
    slug: "oocyte-retrieval-needles",
    name: "Oocyte Retrieval Needles",
    category: "consumables",
    unit: "Box of 10",
    summary: "Single and double lumen aspiration needles with an echogenic tip for clear ultrasound guidance.",
    price: 96000,
    inStock: true,
    image: "prod-opu-needles",
    imageAlt: "Gloved hands working with tubes in a laboratory rack",
    sku: "LB-CS-202",
    features: [
      "Echogenic tip for clear placement under ultrasound",
      "Single and double lumen options available",
      "Smooth bevel for gentle follicle entry",
    ],
    specs: [
      ["Pack size", "10 needles"],
      ["Gauge", "16G or 17G on request"],
      ["Sterility", "Sterile, single use"],
    ],
  },
  {
    slug: "embryo-transfer-catheter",
    name: "Embryo Transfer Catheter",
    category: "consumables",
    unit: "Box of 10",
    summary: "Soft, flexible catheters with a smooth rounded tip for gentle, accurate transfers.",
    price: 74000,
    inStock: false,
    image: "prod-transfer-catheter",
    imageAlt: "Row of pipette tips above sample tubes",
    sku: "LB-CS-203",
    features: [
      "Soft, flexible outer sheath for atraumatic placement",
      "Rounded tip and graduated markings for accurate depth",
      "Low dead volume for precise loading",
    ],
    specs: [
      ["Pack size", "10 catheters"],
      ["Length", "Standard and long options"],
      ["Sterility", "Sterile, single use"],
    ],
  },
  {
    slug: "stereo-microscope-heated-stage",
    name: "Stereo Microscope with Heated Stage",
    category: "equipment",
    unit: "Complete unit",
    summary: "Zoom stereo microscope with a warm stage held at 37°C for oocyte retrieval and handling.",
    price: null,
    inStock: true,
    isNew: true,
    featured: true,
    image: "prod-stereo-microscope",
    imageAlt: "Row of laboratory stereo microscopes on a bench",
    sku: "LB-EQ-301",
    features: [
      "Smooth zoom optics for oocyte search and handling",
      "Integrated heated stage held at 37°C",
      "LED illumination with brightfield and darkfield options",
      "Installation and user training included",
    ],
    specs: [
      ["Configuration", "Microscope with heated stage"],
      ["Stage temperature", "Adjustable, held at 37°C"],
      ["Power", "220 to 240 V"],
      ["Warranty", "Confirmed with each quotation"],
    ],
  },
  {
    slug: "ivf-laminar-flow-workstation",
    name: "IVF Laminar Flow Workstation",
    category: "equipment",
    unit: "Complete unit",
    summary: "Clean air workstation with integrated heated surface and space for a stereo microscope.",
    price: null,
    inStock: true,
    image: "prod-workstation",
    imageAlt: "Bright laboratory with shelving and glassware",
    sku: "LB-EQ-302",
    features: [
      "Vertical laminar airflow over a clean working area",
      "Heated work surface with space for a stereo microscope",
      "Quiet operation for long sessions at the bench",
      "Delivered, installed and validated by our engineers",
    ],
    specs: [
      ["Configuration", "Workstation with heated surface"],
      ["Airflow", "Vertical laminar, filtered"],
      ["Power", "220 to 240 V"],
      ["Warranty", "Confirmed with each quotation"],
    ],
  },
  {
    slug: "icsi-injection-micropipettes",
    name: "ICSI Injection Micropipettes",
    category: "micromanipulation",
    unit: "Box of 10",
    summary: "Bevelled, spiked glass pipettes with consistent inner diameter for smooth injection.",
    price: 68000,
    inStock: true,
    isNew: true,
    featured: true,
    image: "prod-icsi-pipettes",
    imageAlt: "Fine glass pipette tip releasing a single drop",
    sku: "LB-MM-401",
    features: [
      "Bevelled and spiked tip for clean oolemma penetration",
      "Consistent inner diameter from pipette to pipette",
      "Angled for common micromanipulator setups",
    ],
    specs: [
      ["Pack size", "10 pipettes"],
      ["Angle", "30 or 35 degrees"],
      ["Sterility", "Sterile, single use"],
    ],
  },
  {
    slug: "holding-micropipettes",
    name: "Holding Micropipettes",
    category: "micromanipulation",
    unit: "Box of 10",
    summary: "Fire-polished holding pipettes that keep the oocyte steady without damage during ICSI.",
    price: 62000,
    inStock: true,
    image: "prod-holding-pipettes",
    imageAlt: "Gloved hands using a pipette at a laboratory bench",
    sku: "LB-MM-402",
    features: [
      "Fire-polished opening that holds the oocyte without damage",
      "Matched to our injection pipettes for stable ICSI",
      "Angled for common micromanipulator setups",
    ],
    specs: [
      ["Pack size", "10 pipettes"],
      ["Angle", "30 or 35 degrees"],
      ["Sterility", "Sterile, single use"],
    ],
  },
  {
    slug: "inverted-icsi-microscope-system",
    name: "Inverted ICSI Microscope System",
    category: "micromanipulation",
    unit: "Complete system",
    summary: "Inverted microscope with micromanipulators and heated stage, configured for ICSI.",
    price: null,
    inStock: false,
    image: "prod-icsi-microscope",
    imageAlt: "Close view of a microscope objective lens",
    sku: "LB-MM-403",
    features: [
      "Inverted microscope with Hoffman style contrast for ICSI",
      "Paired micromanipulators and injectors",
      "Heated stage and anti-vibration setup",
      "Installation, calibration and training included",
    ],
    specs: [
      ["Configuration", "Microscope, manipulators and injectors"],
      ["Stage", "Heated, 37°C"],
      ["Power", "220 to 240 V"],
      ["Warranty", "Confirmed with each quotation"],
    ],
  },
  {
    slug: "vitrification-kit",
    name: "Oocyte and Embryo Vitrification Kit",
    category: "cryopreservation",
    unit: "Kit, 4 vials",
    summary: "Equilibration and vitrification solutions for fast, reliable cryopreservation.",
    price: 142000,
    inStock: true,
    isNew: true,
    featured: true,
    image: "prod-vitrification-kit",
    imageAlt: "Dropper adding blue solution to a small glass vial",
    sku: "LB-CR-501",
    features: [
      "Equilibration and vitrification solutions in one kit",
      "Suited to oocytes and embryos at all stages",
      "Clear step timings printed on the protocol card",
    ],
    specs: [
      ["Contents", "4 vials"],
      ["Storage", "2°C to 8°C"],
      ["Use", "With open or closed cryo devices"],
    ],
  },
  {
    slug: "cryo-storage-devices",
    name: "Cryo Storage Devices",
    category: "cryopreservation",
    unit: "Pack of 50",
    summary: "Colour-coded open and closed carrier devices for storing vitrified oocytes and embryos.",
    price: 88000,
    inStock: true,
    image: "prod-cryo-devices",
    imageAlt: "Gloved hands sorting colour-coded vials in a cold container",
    sku: "LB-CR-502",
    features: [
      "Colour-coded carriers for quick identification in the dewar",
      "Open and closed device options",
      "Writable labels for patient and date details",
    ],
    specs: [
      ["Pack size", "50 devices"],
      ["Colours", "Assorted"],
      ["Storage", "Liquid nitrogen"],
    ],
  },
  {
    slug: "sperm-density-gradient-kit",
    name: "Sperm Density Gradient Kit",
    category: "andrology",
    unit: "Kit, 2 x 100 mL",
    summary: "Two-layer gradient for separating motile sperm before IUI, IVF or ICSI.",
    price: 71000,
    inStock: true,
    image: "prod-sperm-gradient",
    imageAlt: "Rack of small sample tubes in a laboratory",
    sku: "LB-AN-601",
    features: [
      "Two-layer gradient to select motile sperm",
      "Suitable for IUI, IVF and ICSI preparation",
      "Ready to use with clear layering guide",
    ],
    specs: [
      ["Contents", "2 x 100 mL"],
      ["Storage", "2°C to 8°C"],
      ["Use", "Centrifugation at room temperature"],
    ],
  },
  {
    slug: "semen-collection-containers",
    name: "Sterile Semen Collection Containers",
    category: "andrology",
    unit: "Pack of 100",
    summary: "Non-toxic, individually wrapped containers tested for sperm compatibility.",
    price: 32000,
    inStock: true,
    image: "prod-collection-containers",
    imageAlt: "Blue sample rack with small tubes",
    sku: "LB-AN-602",
    features: [
      "Tested for sperm compatibility",
      "Wide opening with a secure screw cap",
      "Individually wrapped and sterile",
    ],
    specs: [
      ["Pack size", "100 containers"],
      ["Volume", "Up to 100 mL"],
      ["Sterility", "Sterile, single use"],
    ],
  },
];

export const featuredProducts = products.filter((p) => p.featured);

export function productsInCategory(slug: string) {
  return products.filter((p) => p.category === slug);
}

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

const naira = new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 });
export const formatPrice = (value: number) => naira.format(value);
