/* ==========================================================================
   SOLÈNE — PRODUCT CATALOG, COLLECTIONS & EDITORIAL DATA
   Edit ONLY this file to replace products, prices, materials, FAQs, and
   collection summaries. All image paths point to /public/images/.
   ========================================================================== */

export type ProductCategory = "rings" | "necklaces" | "earrings" | "bracelets";

export type ProductMaterial =
  | "18K Gold Vermeil"
  | "Gold-Plated"
  | "Sterling Silver";

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  material: ProductMaterial;
  price: number; // Stored as numeric EGP amount
  shortDescription: string;
  description: string;
  dimensions: string;
  weight: string;
  finish: string;
  sizes: string[];
  images: string[];
  imagePosition?: string; // Optional CSS object-position focal crop for visual variety
  careNotes: string[];
  inStock: boolean;
  isBestseller?: boolean;
  isNew?: boolean;
  collectionSlug: string;
}

export interface Collection {
  slug: string;
  title: string;
  index: string;
  subtitle: string;
  description: string;
  category?: ProductCategory;
  image: string;
}

export interface FAQItem {
  category: string;
  question: string;
  answer: string;
}

export const CATEGORIES: { value: ProductCategory | "all"; label: string }[] = [
  { value: "all", label: "All Pieces" },
  { value: "rings", label: "Rings" },
  { value: "necklaces", label: "Necklaces" },
  { value: "earrings", label: "Earrings" },
  { value: "bracelets", label: "Bracelets" },
];

export const MATERIALS: ProductMaterial[] = [
  "18K Gold Vermeil",
  "Gold-Plated",
  "Sterling Silver",
];

export const COLLECTIONS: Collection[] = [
  {
    slug: "rings",
    title: "Sculptural Rings",
    index: "01",
    subtitle: "Signets, domes & stacked silhouettes",
    description:
      "Weighted bands shaped by hand to curve softly across the finger, finished in warm brushed gold and mirror silver.",
    category: "rings",
    image: "/images/ring-wave.jpg",
  },
  {
    slug: "necklaces",
    title: "Fluid Necklaces",
    index: "02",
    subtitle: "Liquid chains & collar drapes",
    description:
      "Flat herringbone ribbons and fine links calibrated to lie flush along the collarbone and catch warm evening light.",
    category: "necklaces",
    image: "/images/necklace-herringbone.jpg",
  },
  {
    slug: "earrings",
    title: "Molten Earrings",
    index: "03",
    subtitle: "Hollow-form hoops & curved drops",
    description:
      "Substantial in presence yet feather-light to wear from midday errands through dinner.",
    category: "earrings",
    image: "/images/earrings-hoops.jpg",
  },
  {
    slug: "bracelets",
    title: "Quiet Bracelets",
    index: "04",
    subtitle: "Hinged cuffs & delicate stations",
    description:
      "Refined everyday accents designed to stand alone at the wrist or layer against a classic timepiece.",
    category: "bracelets",
    image: "/images/bracelet-beaded.jpg",
  },
];

export const PRODUCTS: Product[] = [
  // ---- RINGS (4) ----
  {
    id: "sln-r01",
    slug: "duna-wave-signet",
    name: "Duna Wave Signet",
    category: "rings",
    material: "18K Gold Vermeil",
    price: 3850,
    shortDescription: "Sculptural crest signet with a soft concave curve.",
    description:
      "Cast in solid sterling silver and finished in a thick 2.5-micron layer of 18K gold vermeil. The asymmetric face sweeps gently around the finger like wind-shaped dune sand, creating shifting reflections with every gesture.",
    dimensions: "Face width 11 mm, tapered band 3.5 mm",
    weight: "6.4 g",
    finish: "High-polish mirror sheen",
    sizes: ["5", "6", "7", "8", "9"],
    images: ["/images/ring-wave.jpg", "/images/ring-stack.jpg"],
    careNotes: [
      "Wipe gently with a dry microfiber cloth after wearing.",
      "Remove before handwashing, swimming, or applying lotion.",
      "Store separately in its linen pouch to preserve the mirror polish.",
    ],
    inStock: true,
    isBestseller: true,
    collectionSlug: "rings",
  },
  {
    id: "sln-r02",
    slug: "solstice-stacking-trio",
    name: "Solstice Stacking Trio",
    category: "rings",
    material: "18K Gold Vermeil",
    price: 4950,
    shortDescription: "Set of three interlocking brushed gold and silver bands.",
    description:
      "Two warm satin-brushed 18K gold vermeil bands paired with one slender sterling silver ring. Designed to nest seamlessly on one finger or distribute effortlessly across both hands for quiet contrast.",
    dimensions: "2.2 mm width per band",
    weight: "7.8 g (set of 3)",
    finish: "Soft satin brush",
    sizes: ["5", "6", "7", "8"],
    images: ["/images/ring-stack.jpg", "/images/ring-wave.jpg"],
    careNotes: [
      "Keep dry and avoid abrasive soaps that dull the brushed grain.",
      "Store nested flat inside the travel box to prevent hairline marks.",
    ],
    inStock: true,
    isBestseller: true,
    collectionSlug: "rings",
  },
  {
    id: "sln-r03",
    slug: "qamar-dome-ring",
    name: "Qamar Dome Ring",
    category: "rings",
    material: "Sterling Silver",
    price: 2450,
    shortDescription: "Architectural high-polish dome in solid 925 silver.",
    description:
      "Hollowed thoughtfully on the underside for all-day lightness while keeping a bold sculptural volume. Its uninterrupted curve reflects ambient light softly like polished water.",
    dimensions: "Top height 6 mm, band width 4 mm",
    weight: "5.9 g",
    finish: "High-polish rhodium-free silver",
    sizes: ["5", "6", "7", "8", "9"],
    images: ["/images/ring-dome.jpg", "/images/ring-stack.jpg"],
    careNotes: [
      "Polish lightly with a silver cloth if natural patina develops.",
      "Keep sealed in an airtight pouch when stored between seasons.",
    ],
    inStock: true,
    isNew: true,
    collectionSlug: "rings",
  },
  {
    id: "sln-r04",
    slug: "vela-sculpted-band",
    name: "Vela Sculpted Band",
    category: "rings",
    material: "Gold-Plated",
    price: 1290,
    shortDescription: "Everyday slender gold-plated contour band.",
    description:
      "A fluid everyday ring crafted in recycled brass plated with 18K gold and sealed with a protective clear lacquer. Subtle enough to wear solo, sculpted enough to anchor a ring stack.",
    dimensions: "Band width 3 mm at peak, 1.8 mm at base",
    weight: "2.8 g",
    finish: "Warm luminous polish",
    sizes: ["5", "6", "7", "8"],
    images: ["/images/ring-wave.jpg", "/images/ring-dome.jpg"],
    imagePosition: "52% 42%",
    careNotes: [
      "Apply fragrance and skincare before slipping on the ring.",
      "Keep away from chlorinated pools and harsh household cleaners.",
    ],
    inStock: true,
    collectionSlug: "rings",
  },

  // ---- NECKLACES (4) ----
  {
    id: "sln-n01",
    slug: "serein-herringbone-chain",
    name: "Serein Herringbone Chain",
    category: "necklaces",
    material: "Gold-Plated",
    price: 2650,
    shortDescription: "Fluid 4 mm flat liquid-gold collarbone ribbon.",
    description:
      "Woven from interlocking flat links that drape smoothly against the skin without twisting. Its unbroken metallic surface catches soft light like poured honey along the neckline.",
    dimensions: "Length 42 cm + 5 cm extender, width 4 mm",
    weight: "11.2 g",
    finish: "Mirror flat-link sheen",
    sizes: ["42 cm", "45 cm"],
    images: ["/images/necklace-herringbone.jpg", "/images/hero.jpg"],
    careNotes: [
      "Always store flat in its box—never fold or bend a herringbone chain.",
      "Remove before sleep so links keep their fluid drape.",
    ],
    inStock: true,
    isBestseller: true,
    collectionSlug: "necklaces",
  },
  {
    id: "sln-n02",
    slug: "aurele-collar-ribbon",
    name: "Aurèle Collar Ribbon",
    category: "necklaces",
    material: "18K Gold Vermeil",
    price: 6800,
    shortDescription: "Wider 6 mm vermeil herringbone statement necklace.",
    description:
      "Our flagship necklace rendered in 18K gold vermeil over solid sterling silver. Engineered with a wider beveled edge that softens against the collarbone and gleams warmly in low candlelight.",
    dimensions: "Length 40 cm + 5 cm extender, width 6 mm",
    weight: "16.5 g",
    finish: "Liquid mirror vermeil",
    sizes: ["40 cm", "45 cm"],
    images: ["/images/necklace-herringbone.jpg", "/images/bracelet-beaded.jpg"],
    imagePosition: "45% 58%",
    careNotes: [
      "Lay flat in its padded presentation tray after each wear.",
      "Buff gently along the length of the links with a lint-free cloth.",
    ],
    inStock: true,
    isNew: true,
    collectionSlug: "necklaces",
  },
  {
    id: "sln-n03",
    slug: "noor-draped-snake-chain",
    name: "Noor Draped Snake Chain",
    category: "necklaces",
    material: "Sterling Silver",
    price: 3400,
    shortDescription: "Supple solid sterling silver layering chain.",
    description:
      "A sleek tubular-flat profile in solid 925 sterling silver that pairs effortlessly with pendants or shines softly on its own inside an open shirt collar.",
    dimensions: "Length 45 cm + 5 cm extender, width 3 mm",
    weight: "9.4 g",
    finish: "Cool satin-mirror polish",
    sizes: ["42 cm", "45 cm", "50 cm"],
    images: ["/images/necklace-herringbone.jpg", "/images/ring-dome.jpg"],
    imagePosition: "60% 45%",
    careNotes: [
      "Store flat and avoid spraying perfume directly onto the chain.",
      "Use a soft silver cloth to restore luster over time.",
    ],
    inStock: true,
    collectionSlug: "necklaces",
  },
  {
    id: "sln-n04",
    slug: "maia-layered-duo",
    name: "Maia Layered Chain Duo",
    category: "necklaces",
    material: "Gold-Plated",
    price: 1950,
    shortDescription: "Paired fine ribbon and delicate choker silhouette.",
    description:
      "Two complementary gold-plated profiles proportioned so the upper strand frames the hollow of the throat while the lower catches light below. Wear joined or clasp separately.",
    dimensions: "38 cm inner strand / 44 cm outer strand + 5 cm extender",
    weight: "8.1 g",
    finish: "Warm satin gold",
    sizes: ["One Size"],
    images: ["/images/necklace-herringbone.jpg", "/images/earrings-hoops.jpg"],
    imagePosition: "35% 50%",
    careNotes: [
      "Clasp chains individually before storing to prevent tangles.",
      "Wipe lightly after humid days to protect the gold plating.",
    ],
    inStock: true,
    collectionSlug: "necklaces",
  },

  // ---- EARRINGS (4) ----
  {
    id: "sln-e01",
    slug: "mare-teardrop-hoops",
    name: "Maré Teardrop Hoops",
    category: "earrings",
    material: "18K Gold Vermeil",
    price: 3950,
    shortDescription: "Hollow-form sculptural molten teardrop hoops.",
    description:
      "Inspired by the quiet weight of a falling droplet, each hoop tapers smoothly from a slender sterling post into a generous curved bell. Hollow construction keeps them remarkably light from morning to midnight.",
    dimensions: "Height 26 mm, widest profile 13 mm",
    weight: "3.9 g per earring",
    finish: "High-polish molten gold",
    sizes: ["26 mm"],
    images: ["/images/earrings-hoops.jpg", "/images/hero.jpg"],
    careNotes: [
      "Sanitize posts gently with a damp soft cloth before storing.",
      "Keep inside individual compartments to prevent surface scuffs.",
    ],
    inStock: true,
    isBestseller: true,
    collectionSlug: "earrings",
  },
  {
    id: "sln-e02",
    slug: "luma-petite-drops",
    name: "Luma Petite Drops",
    category: "earrings",
    material: "Gold-Plated",
    price: 1450,
    shortDescription: "Compact everyday curved gold-plated huggies.",
    description:
      "A scaled-down interpretation of our signature teardrop silhouette designed for effortless daily rotation and second-piercing stacks.",
    dimensions: "Height 16 mm, widest profile 8 mm",
    weight: "1.9 g per earring",
    finish: "Mirror warm gold",
    sizes: ["16 mm"],
    images: ["/images/earrings-hoops.jpg", "/images/ring-wave.jpg"],
    imagePosition: "48% 58%",
    careNotes: [
      "Remove before showering or exercising to prolong plating warmth.",
      "Click hinge gently to keep the post tension secure.",
    ],
    inStock: true,
    isNew: true,
    collectionSlug: "earrings",
  },
  {
    id: "sln-e03",
    slug: "tala-sculpted-hoops",
    name: "Tala Sculpted Hoops",
    category: "earrings",
    material: "Sterling Silver",
    price: 2750,
    shortDescription: "Organic swollen-silhouette 925 sterling hoops.",
    description:
      "Cast with the same undulating contour as our vermeil hoops, rendered in solid sterling silver for a serene, modern luster that complements monochrome wardrobes.",
    dimensions: "Height 24 mm, widest profile 11 mm",
    weight: "3.4 g per earring",
    finish: "Hand-buffed mirror silver",
    sizes: ["24 mm"],
    images: ["/images/earrings-hoops.jpg", "/images/ring-dome.jpg"],
    imagePosition: "62% 46%",
    careNotes: [
      "Buff gently with a dry silver cloth to clear fingerprints.",
      "Store sealed to minimize natural oxidation.",
    ],
    inStock: true,
    collectionSlug: "earrings",
  },
  {
    id: "sln-e04",
    slug: "vesper-evening-hoops",
    name: "Vesper Evening Hoops",
    category: "earrings",
    material: "18K Gold Vermeil",
    price: 5400,
    shortDescription: "Oversized gallery-scale sculpted vermeil hoops.",
    description:
      "Designed for bare shoulders and swept-back hair, these statement hoops curve generously forward to frame the jawline with warm, uninterrupted gold reflection.",
    dimensions: "Height 36 mm, widest profile 17 mm",
    weight: "5.2 g per earring",
    finish: "Liquid mirror vermeil",
    sizes: ["36 mm"],
    images: ["/images/earrings-hoops.jpg", "/images/ring-stack.jpg"],
    imagePosition: "38% 42%",
    careNotes: [
      "Store flat in a lined jewelry tray to protect the outer curve.",
      "Wipe with a soft dry cloth after evening wear.",
    ],
    inStock: true,
    collectionSlug: "earrings",
  },

  // ---- BRACELETS (4) ----
  {
    id: "sln-b01",
    slug: "nile-fold-cuff",
    name: "Nile Fold Cuff",
    category: "bracelets",
    material: "18K Gold Vermeil",
    price: 9450,
    shortDescription: "Our signature sculptural folded-ribbon gold cuff.",
    description:
      "The centerpiece of Chapter 01. Formed around a hand-carved wax mold to mimic folded gold leaf caught mid-ripple, finished in rich 18K gold vermeil over solid recycled silver with smooth chamfered inner edges.",
    dimensions: "Inner diameter 60 mm, cuff height 34 mm",
    weight: "28.6 g",
    finish: "Softly hammered mirror gold",
    sizes: ["S/M", "M/L"],
    images: ["/images/hero.jpg", "/images/bracelet-beaded.jpg"],
    imagePosition: "74% 50%",
    careNotes: [
      "Slide onto the wrist from the narrow side rather than flexing open.",
      "Buff after wear with the included cotton polishing cloth.",
    ],
    inStock: true,
    isBestseller: true,
    isNew: true,
    collectionSlug: "bracelets",
  },
  {
    id: "sln-b02",
    slug: "celine-beaded-chain",
    name: "Céline Beaded Chain",
    category: "bracelets",
    material: "Gold-Plated",
    price: 1650,
    shortDescription: "Fine-link bracelet punctuated with polished gold spheres.",
    description:
      "An understated everyday essential strung with tiny evenly spaced spheres that catch flickering glints as your wrist moves. Closes with a custom slim lobster clasp and sizing extender.",
    dimensions: "Length 16 cm + 3 cm extender, bead diameter 2.5 mm",
    weight: "3.1 g",
    finish: "High-polish gold plate",
    sizes: ["16 cm", "18 cm"],
    images: ["/images/bracelet-beaded.jpg", "/images/necklace-herringbone.jpg"],
    careNotes: [
      "Avoid direct contact with perfumes and hand creams.",
      "Fasten clasp before tucking into your pouch.",
    ],
    inStock: true,
    collectionSlug: "bracelets",
  },
  {
    id: "sln-b03",
    slug: "sahar-station-bracelet",
    name: "Sahar Station Bracelet",
    category: "bracelets",
    material: "18K Gold Vermeil",
    price: 3650,
    shortDescription: "Delicate vermeil satellite chain built for layering.",
    description:
      "Elevated in thick 18K gold vermeil over sterling silver for longevity across seasons. Balanced evenly along the wrist with mirror-finished stations.",
    dimensions: "Length 16.5 cm + 3 cm extender, bead diameter 3 mm",
    weight: "4.5 g",
    finish: "Mirror vermeil glow",
    sizes: ["16.5 cm", "18.5 cm"],
    images: ["/images/bracelet-beaded.jpg", "/images/ring-stack.jpg"],
    imagePosition: "48% 58%",
    careNotes: [
      "Store separately so fine chain links stay untangled.",
      "Rinse with lukewarm water only if exposed to salt air; dry immediately.",
    ],
    inStock: true,
    collectionSlug: "bracelets",
  },
  {
    id: "sln-b04",
    slug: "lyra-silver-link-bracelet",
    name: "Lyra Silver Link Bracelet",
    category: "bracelets",
    material: "Sterling Silver",
    price: 2150,
    shortDescription: "Fine beaded accent chain in solid 925 sterling silver.",
    description:
      "Feather-light sterling silver links punctuated with delicate polished spheres. Designed to sit quietly beside a leather watch strap or anchor a mixed-metal wrist stack.",
    dimensions: "Length 16 cm + 3 cm extender, bead diameter 2.5 mm",
    weight: "3.4 g",
    finish: "Bright mirror silver",
    sizes: ["16 cm", "18 cm"],
    images: ["/images/bracelet-beaded.jpg", "/images/ring-dome.jpg"],
    imagePosition: "56% 42%",
    careNotes: [
      "Polish lightly with a silver cloth to remove natural tarnish.",
      "Keep dry and sealed in its pouch when not worn.",
    ],
    inStock: true,
    collectionSlug: "bracelets",
  },
];

export const SIZE_GUIDE = {
  rings: [
    { size: "5", diameterMm: "15.7 mm", circumferenceMm: "49.3 mm" },
    { size: "6", diameterMm: "16.5 mm", circumferenceMm: "51.9 mm" },
    { size: "7", diameterMm: "17.3 mm", circumferenceMm: "54.4 mm" },
    { size: "8", diameterMm: "18.1 mm", circumferenceMm: "57.0 mm" },
    { size: "9", diameterMm: "18.9 mm", circumferenceMm: "59.5 mm" },
  ],
  necklaces: [
    { length: "38–40 cm", placement: "Choker — sits neatly at the base of the throat" },
    { length: "42 cm", placement: "Collarbone — frames open shirts and scoop necklines" },
    { length: "45 cm", placement: "Princess — classic everyday layering drop" },
    { length: "50 cm", placement: "Matinee — drapes softly over fine knitwear" },
  ],
  bracelets: [
    { size: "S/M (16 cm)", wrist: "14.5 – 16 cm circumference" },
    { size: "M/L (18 cm)", wrist: "16.5 – 18.5 cm circumference" },
  ],
};

export const FAQS: FAQItem[] = [
  {
    category: "Orders & Demo",
    question: "Is this storefront accepting real payments?",
    answer:
      "No. This is a presentation storefront designed to showcase the Solène brand experience. No real orders are submitted and no payment details are collected.",
  },
  {
    category: "Shipping",
    question: "Which governorates do you deliver to?",
    answer:
      "We deliver across all 27 Egyptian governorates, from Greater Cairo and Alexandria through the Delta, Canal cities, Coast, and Upper Egypt. Delivery fees and estimated arrival windows update automatically when you select your governorate at checkout.",
  },
  {
    category: "Shipping",
    question: "Do you offer complimentary shipping?",
    answer:
      "Orders over EGP 4,500 qualify for complimentary standard delivery anywhere in Egypt.",
  },
  {
    category: "Materials & Care",
    question: "What is the difference between 18K gold vermeil and gold-plated?",
    answer:
      "18K gold vermeil uses a thick layer (minimum 2.5 microns) of 18-karat gold bonded over solid 925 sterling silver, making it durable and suitable for sensitive skin. Our gold-plated pieces use recycled brass plated with 18K gold for lighter everyday silhouettes.",
  },
  {
    category: "Materials & Care",
    question: "Can I wear my pieces in water?",
    answer:
      "To preserve the warmth and sheen of gold finishes, remove rings, bracelets, and necklaces before swimming, showering, or applying perfumes and lotions. Solid sterling silver can be worn more freely and refreshed with a polishing cloth.",
  },
  {
    category: "Returns & Exchanges",
    question: "How do exchanges or size adjustments work?",
    answer:
      "Unworn pieces in their original linen pouch and box may be exchanged for another size or returned within 14 days of delivery. Contact our atelier team with your order reference to arrange a courier pickup.",
  },
  {
    category: "Gifting",
    question: "How are orders packaged?",
    answer:
      "Every piece arrives inside a deep-brown keepsake box lined with champagne suede, accompanied by an unbleached linen travel pouch and care card. Handwritten gift notes and ribbon wrapping can be added at checkout.",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getRelatedProducts(product: Product, count = 4): Product[] {
  const sameCategory = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  );
  const others = PRODUCTS.filter(
    (p) => p.category !== product.category && p.id !== product.id
  );
  return [...sameCategory, ...others].slice(0, count);
}
