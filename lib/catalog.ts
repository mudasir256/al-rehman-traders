/**
 * Rate list, shop products, and packages.
 * Prices are in Pakistani rupees. "pack" = the quantity written in the item
 * name (for example 1,000 cards); "piece" = one item.
 */

export type Unit = "pack" | "piece";

export type RateItem = {
  name: string;
  price: number;
  unit: Unit;
};

export type RateCategory = {
  id: string;
  title: string;
  short: string;
  image: string;
  alt: string;
  note: string;
  items: RateItem[];
};

export const URGENT_FEE = 500;

export function formatPrice(value: number) {
  return `Rs. ${String(value).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;
}

export function unitLabel(unit: Unit) {
  return unit === "pack" ? "per pack" : "per piece";
}

const pack = (name: string, price: number): RateItem => ({ name, price, unit: "pack" });
const piece = (name: string, price: number): RateItem => ({ name, price, unit: "piece" });

export const rateCategories: RateCategory[] = [
  {
    id: "visiting-cards",
    title: "Visiting Cards",
    short: "1,000 pcs and same-day",
    image: "/products/cards.jpg",
    alt: "A stack of blank white visiting cards",
    note: "Matt, round-corner, spot UV, pasting and foil. Urgent same-day runs in Lahore.",
    items: [
      pack("1000pcs Matt Card Single Sided", 2750),
      pack("1000pcs Matt Card Double Sided", 3300),
      pack("1000pcs Matt Card Round Corners", 3300),
      pack("1000pcs Matt Card Spot UV Single", 4400),
      pack("1000pcs Matt Card Spot UV Double", 5500),
      pack("1000pcs Pasting UV Card Double", 7700),
      pack("1000pcs Pasting Golden/Silver Foil Card", 16500),
      pack("Urgent Same Day Cards (100pcs)", 6000),
      pack("Urgent Same Day Cards (500pcs)", 20000),
      pack("Urgent Same Day Cards (1000pcs)", 30000),
    ],
  },
  {
    id: "flyers",
    title: "Flyers, Envelopes & Cash Memos",
    short: "A5 flyers, DL and A4 envelopes",
    image: "/photos/offset.jpg",
    alt: "Paper running through an offset printing press",
    note: "Newsprint to premium art paper. Envelopes in one colour or full colour.",
    items: [
      pack("1000pcs A5 Flyers (68g News Paper)", 3300),
      pack("1000pcs A5 Flyers (80g Art Paper)", 5500),
      pack("1000pcs A5 Flyers (90g Art Paper)", 6050),
      pack("1000pcs A5 Flyers (113g Premium Art Paper)", 7700),
      pack("1000pcs DL Envelopes (80g 1 Color)", 8250),
      pack("1000pcs DL Envelopes (80g Full Color)", 10450),
      pack("1000pcs A4 Envelopes (80g 1 Color)", 14300),
      pack("1000pcs A4 Envelopes (80g Full Color)", 17600),
      pack("10 Cash Memo Books (68g 1 Color - 1000pgs)", 7700),
      pack("10 Cash Memo Books (80g Full Color - 1000pgs)", 11550),
    ],
  },
  {
    id: "apparel",
    title: "Hoodies, Shirts & Jackets",
    short: "DTF, sublimation, safety jackets",
    image: "/photos/shirts.jpg",
    alt: "Folded t-shirts in white, navy and red on a wooden floor",
    note: "Rates are per piece. Safety jacket rates apply to runs of 50 to 100.",
    items: [
      piece("Winter Hoodie / Zipper with Custom Print", 2500),
      piece("Winter Hoodie / Zipper without Print", 1500),
      piece("White Polyester Shirt (Single Side Sublimation)", 750),
      piece("White Polyester Shirt (Double Side Sublimation)", 1000),
      piece("Cotton Shirt (DTF Printing Single Side)", 1200),
      piece("Cotton Shirt (DTF Printing Double Side)", 1500),
      piece("Polo Shirt (DTF Printing Single Side)", 1500),
      piece("Polo Shirt (DTF Printing Double Side)", 1800),
      piece("Green Jacket Jali 60g with Print (50-100pcs)", 750),
      piece("Green Jacket Jali 80g with Print (50-100pcs)", 900),
      piece("Green Jacket Jali 100g with Print (50-100pcs)", 1200),
    ],
  },
  {
    id: "acrylic",
    title: "Acrylic Boards, Signage & Neon",
    short: "Name plates, 3D logos, neon",
    image: "/shop/awards.jpg",
    alt: "Acrylic shields and an engraved plaque on a glass shelf",
    note: "UV print, vinyl or raised 3D faces on acrylic. Neon boards by size.",
    items: [
      piece("Acrylic White Name/Office Plate (12x6 in UV Print)", 650),
      piece("Round/Square Logo Plate (2x2 ft Acrylic with Vinyl)", 2600),
      piece("Round/Square Logo Plate (2x2 ft Acrylic UV Print)", 3000),
      piece("Round/Square 3D Logo Plate (2x2 ft Acrylic Front 3D)", 9000),
      piece("Round/Square Logo 3D Board (2x2 ft)", 22000),
      piece("Neon Lights Board (1x1 feet)", 3500),
      piece("Neon Lights Board (1x1.5 feet)", 4500),
      piece("Neon Lights Board (1.5x2 feet)", 6000),
      piece("Transparent Acrylic QR Code Stand (4x6 in)", 1500),
      piece("Transparent Acrylic QR Code Stand (5x7 in)", 2000),
    ],
  },
  {
    id: "stickers",
    title: "Stickers, UV Sheets & DTF",
    short: "Paper, vinyl, UV and DTF rolls",
    image: "/shop/sample-wall.jpg",
    alt: "A board of printed labels, stickers and carrier bags",
    note: "Paper and waterproof vinyl by the thousand. UV and DTF by the sheet.",
    items: [
      pack("1000pcs Paper Stickers (3.5x2 in)", 2750),
      pack("1000pcs Paper Stickers (3.5x4 in)", 4400),
      pack("1000pcs Paper Stickers (5x7 in)", 8250),
      pack("1000pcs Waterproof Vinyl Stickers (7x10 in)", 14850),
      piece("UV Sticker Sheet (23x100 inches)", 18400),
      piece("UV Sticker Sheet (23x50 inches)", 11500),
      piece("UV Sticker Sheet (23x25 inches)", 6900),
      piece("DTF Sheet Print (22x100 inches)", 8800),
      piece("DTF Sheet Print (22x50 inches)", 5500),
      piece("DTF Sheet Print (22x25 inches)", 3300),
    ],
  },
  {
    id: "office",
    title: "Office Stationery & Stamps",
    short: "Letter pads, folders, stamps",
    image: "/products/notebook.jpg",
    alt: "A stack of notebooks on a white desk",
    note: "Letter pads in sets of ten. Flash and automatic stamps in three sizes.",
    items: [
      pack("10 A4 Letter Pads (80g 1 Color - 1000pgs)", 7700),
      pack("10 A4 Letter Pads (80g Full Color - 1000pgs)", 11550),
      pack("10 A4 Letter Pads (100g Full Color - 1000pgs)", 13750),
      pack("500pcs Presentation File Folders (250g Art Card)", 50000),
      pack("1000pcs Presentation File Folders (250g Art Card)", 60000),
      piece("Flash Computerized Stamp (Small)", 700),
      piece("Flash Computerized Stamp (Medium)", 900),
      piece("Flash Computerized Stamp (Large)", 1200),
      piece("Machine Automatic Stamp (Small)", 1200),
      piece("Machine Automatic Stamp (Medium)", 1500),
      piece("Machine Automatic Stamp (Large)", 1800),
    ],
  },
  {
    id: "flags",
    title: "Flags, Banners & Calendars",
    short: "Silk and matt flags, pole banners",
    image: "/photos/flags.jpg",
    alt: "Tall printed flags on poles against the sky",
    note: "Screen-printed banner rates are per piece for runs of 100 to 200.",
    items: [
      piece("Silk Flag (4x6 ft Single Side Print)", 3950),
      piece("Silk Flag (4x6 ft Double Side Print)", 7000),
      piece("Matt Flag (4x6 ft Single Side Print)", 4500),
      piece("Matt Flag (4x6 ft Double Side Print)", 8500),
      piece("Silk Flag (2x3 ft Single Side Print)", 3000),
      piece("Silk Flag (2x3 ft Double Side Print)", 5500),
      piece("Screen Printed Banner 3x5 Pole Banner (100-200pcs)", 270),
      piece("Screen Printed Banner 12x3 Large Banner (100-200pcs)", 560),
      pack("Ramzan Calendar 2026 Bleach Card (100pcs)", 3500),
      pack("Ramzan Calendar 2026 Bleach Card (500pcs)", 11000),
      pack("Ramzan Calendar 2026 Bleach Card (1000pcs)", 18000),
    ],
  },
  {
    id: "gifts",
    title: "Gifts, Keychains, Pens & Shields",
    short: "Laser engraving and giveaways",
    image: "/shop/bags-lanyards.jpg",
    alt: "Lanyards, printed carrier bags and labels pinned to a board",
    note: "The rate per piece falls as the quantity rises. Shields are quoted for 600.",
    items: [
      piece("Laser Engraved Metal Ballpoint Pen (1-10pcs)", 300),
      piece("Laser Engraved Metal Ballpoint Pen (100-200pcs)", 150),
      piece("Laser Engraved Metal Ballpoint Pen (500-1000pcs)", 80),
      piece("Laser Engraved Keychains Dual Side (1-10pcs)", 300),
      piece("Laser Engraved Keychains Dual Side (100-200pcs)", 150),
      piece("Laser Engraved Keychains Dual Side (500-1000pcs)", 100),
      piece("UV Shield Diamond Shape (Small - Qty 600)", 220),
      piece("UV Shield Diamond Shape (Medium - Qty 600)", 250),
      piece("UV Shield Diamond Shape (Large - Qty 600)", 280),
      piece("Shield with Sticker (Small - Qty 600)", 190),
      piece("Shield with Sticker (Large - Qty 600)", 250),
      pack("1000pcs Woven Bags 1 Color Print (8x12 in)", 24000),
      pack("1000pcs Woven Bags 1 Color Print (14x17 in)", 35000),
    ],
  },
];

/** The quick-look rates shown on the home page. */
export const headlineRates = [
  { group: "Visiting Cards (1,000 pcs)", rows: [["Matt single side", 2750], ["Matt double side", 3300]] },
  { group: "A5 Flyers (1,000 pcs)", rows: [["68g newsprint", 3300], ["80g art paper", 5500]] },
  { group: "Acrylic Boards", rows: [["12x6 name plate", 650], ["2x2 ft UV logo plate", 3000]] },
  { group: "Apparel", rows: [["Winter hoodie, printed", 2500], ["Cotton DTF shirt", 1200]] },
] as const;

export type Product = {
  slug: string;
  name: string;
  category: string;
  price: number | null;
  regularPrice?: number;
  image: string;
  alt: string;
  summary: string;
  specs: [string, string][];
};

export const products: Product[] = [
  {
    slug: "business-visiting-cards",
    name: "Business Visiting Cards",
    category: "Business Cards",
    price: 2500,
    regularPrice: 3000,
    image: "/products/cards.jpg",
    alt: "A stack of blank white visiting cards",
    summary:
      "Matt cards with a soft, non-glare surface. Sharp type, solid colour, square or round corners.",
    specs: [
      ["Paper", "Premium matte card stock"],
      ["Weight", "300–350 GSM"],
      ["Finish", "Smooth matte (non-gloss)"],
      ["Printing", "High-resolution digital / offset"],
      ["Sides", "Single or double"],
      ["Size", "3.5 × 2 in (standard)"],
      ["Corners", "Square or round"],
      ["For", "Corporate, networking, personal branding"],
    ],
  },
  {
    slug: "brochure-printing-a4",
    name: "Brochure Printing — A4",
    category: "Flyers, Brochures & Catalogues",
    price: 5000,
    image: "/photos/offset.jpg",
    alt: "Printed sheets running through an offset press",
    summary:
      "A4 brochures, flyers and catalogues for a product range, a menu or a company profile.",
    specs: [
      ["Type", "Brochures / flyers / catalogues"],
      ["Paper", "Glossy or matte"],
      ["Printing", "Full colour, digital / offset"],
      ["Size", "A4 or custom"],
      ["Folds", "Single, bi-fold, tri-fold"],
      ["Finish", "Gloss or matte lamination"],
      ["Quantity", "Small or bulk runs"],
    ],
  },
  {
    slug: "brochure-printing-a5",
    name: "Brochure Printing — A5",
    category: "Flyers, Brochures & Catalogues",
    price: 5000,
    image: "/products/brochure.jpg",
    alt: "A spiral-bound printed catalogue on a wooden table",
    summary:
      "The smaller A5 format, for handouts, counter leaflets and event packs.",
    specs: [
      ["Type", "Brochures / flyers / catalogues"],
      ["Paper", "Glossy or matte"],
      ["Printing", "Full colour, digital / offset"],
      ["Size", "A5 or custom"],
      ["Folds", "Single, bi-fold, tri-fold"],
      ["Finish", "Gloss or matte lamination"],
      ["Quantity", "Small or bulk runs"],
    ],
  },
  {
    slug: "serum-bottle-stickers",
    name: "Serum Bottle Stickers",
    category: "Stickers & Labels",
    price: 4000,
    regularPrice: 4500,
    image: "/shop/tumblers.jpg",
    alt: "Printed bottles and tumblers lined up on a glass shelf",
    summary:
      "Small, water-resistant labels for skincare and cosmetic bottles, in glass or plastic.",
    specs: [
      ["Material", "Premium adhesive sticker"],
      ["Printing", "High resolution"],
      ["Surface", "Water-resistant"],
      ["Shape", "Custom shapes and sizes"],
      ["Adhesive", "Strong, for glass or plastic"],
      ["For", "Skincare, cosmetic, beauty products"],
    ],
  },
  {
    slug: "flex-standee-banner",
    name: "Flex Standee Banner",
    category: "Flex, Banners & Signage",
    price: 1500,
    regularPrice: 1800,
    image: "/photos/flex.jpg",
    alt: "A printed vinyl banner hanging on a white wall",
    summary:
      "A 2 × 5 ft printed flex on a light metal stand. Folds away and goes up again for the next event.",
    specs: [
      ["Size", "2 × 5 ft standard"],
      ["Material", "High-quality flex"],
      ["Printing", "High-resolution digital"],
      ["Stand", "Lightweight metal frame, reusable"],
      ["Use", "Indoor advertising and promotions"],
      ["For", "Shops, events, exhibitions, offices"],
    ],
  },
  {
    slug: "custom-bill-book",
    name: "Custom Bill Book / Receipt Book",
    category: "Office Stationery",
    price: 2500,
    image: "/products/notebook.jpg",
    alt: "A stack of bound books on a white desk",
    summary:
      "Invoice and receipt books with your logo, address and tax details printed on every leaf.",
    specs: [
      ["Printing", "Your logo and business details"],
      ["Copies", "Duplicate or triplicate"],
      ["Size", "A5, A4, 5×7, 8×10 or custom"],
      ["Paper", "NCR or bond"],
      ["Binding", "Hard or soft cover"],
      ["For", "Shops, offices, restaurants"],
    ],
  },
  {
    slug: "9x4-envelope-printing",
    name: "9×4 Envelope Printing",
    category: "Office Stationery",
    price: null,
    image: "/shop/gift-boxes.jpg",
    alt: "Printed boxes and envelopes on a glass shelf",
    summary:
      "The standard office envelope, printed with your logo and address in one colour or full colour.",
    specs: [
      ["Size", "9 × 4 in standard"],
      ["Paper", "High-quality paper"],
      ["Printing", "Offset / digital"],
      ["Colours", "Single or full colour"],
      ["Use", "Letters, invoices, documents"],
    ],
  },
  {
    slug: "laser-engraved-ball-point-pen",
    name: "Ball Point Pen (Laser Engraved)",
    category: "Promotional Items",
    price: 300,
    regularPrice: 350,
    image: "/products/pens.jpg",
    alt: "A metal pen resting on an open notebook",
    summary:
      "A metal ball point with your logo or name engraved, so it does not rub off.",
    specs: [
      ["Method", "Precision laser engraving"],
      ["Type", "Ball point promotional pen"],
      ["Marking", "Permanent, scratch-resistant"],
      ["Custom", "Company logo or name"],
      ["For", "Offices, giveaways, events"],
    ],
  },
  {
    slug: "pin-button-badges",
    name: "Pin Button Badges",
    category: "Promotional Items",
    price: 300,
    regularPrice: 350,
    image: "/products/keychain.jpg",
    alt: "A small branded accessory on a wooden table",
    summary:
      "Round, square or custom-shape badges with a pin, clip or magnet back.",
    specs: [
      ["Material", "Plastic, metal or acrylic"],
      ["Design", "Your logo, text and artwork"],
      ["Printing", "Fade-resistant, high resolution"],
      ["Shape", "Round, square or custom"],
      ["Back", "Pin, clip or magnet"],
      ["For", "Events, conferences, schools"],
    ],
  },
  {
    slug: "custom-wall-clock",
    name: "Custom Wall Clock",
    category: "Customized Gifts",
    price: 3000,
    regularPrice: 3500,
    image: "/shop/mugs.jpg",
    alt: "Printed mugs and an engraved plaque on a glass shelf",
    summary:
      "A wall clock with a photo, a logo or a message printed on the dial. Ready to hang.",
    specs: [
      ["Type", "Customised wall clock"],
      ["Printing", "Full-colour photo or logo"],
      ["Dial", "Printed, in a durable frame"],
      ["Mounting", "Ready to hang"],
      ["For", "Gifts, offices, events"],
    ],
  },
];

export type Bundle = {
  id: string;
  name: string;
  tag: string;
  price: string;
  summary: string;
  includes: string[];
  idealFor: string;
  featured?: boolean;
};

export const startupPackage: Bundle = {
  id: "startup-branding",
  name: "Startup Business Branding Package",
  tag: "Top offer",
  price: formatPrice(18500),
  summary: "A complete offline marketing kit for a new shop or a small business.",
  includes: [
    "1,000 Visiting Cards (Matt Card, Double Sided)",
    "1,000 Promotional Handouts / Flyers (A5)",
    "1,000 Product Packaging Envelopes (9x4)",
    "1 Custom Self-Inking Office Stamp",
  ],
  idealFor: "New shops, startups and small business owners.",
};

export const bundles: Bundle[] = [
  {
    id: "launch",
    name: "Business Launch Kit",
    tag: "For startups",
    price: formatPrice(8500),
    summary: "The essential stationery a new business needs on day one.",
    includes: [
      "100 Matt Finish Business Cards",
      "100 Custom Letterheads (A4)",
      "50 Official Envelopes (9×4)",
      "100 Custom Logo Stickers",
      "1 Self-Inking Office Stamp",
    ],
    idealFor: "Startups, freelancers, consultants, home businesses and small offices.",
  },
  {
    id: "product-brand",
    name: "Product Brand Starter Kit",
    tag: "For product businesses",
    price: `${formatPrice(12500)} – ${formatPrice(15000)}`,
    summary: "Labels, packaging and inserts that make a product look finished.",
    includes: [
      "250 Custom Product Labels",
      "100 Custom Logo Stickers",
      "100 Thank You Cards",
      "50 Custom Packaging Bags",
      "1 Custom QR Code Design",
    ],
    idealFor: "Clothing, cosmetics and food brands, boutiques and online sellers.",
  },
  {
    id: "growth",
    name: "Business Growth Kit",
    tag: "Most popular",
    price: `${formatPrice(18500)} – ${formatPrice(22500)}`,
    summary: "Matching stationery and marketing print for a business that is growing.",
    includes: [
      "500 Double-Sided Business Cards",
      "250 Custom Letterheads (A4)",
      "250 Official Envelopes (9×4)",
      "5 Custom Cash Memo Bill Books",
      "100 Full Colour Promotional Flyers",
      "1 Machine Rubber Stamp",
    ],
    idealFor: "Clinics, schools, real estate, restaurants and distributors.",
    featured: true,
  },
  {
    id: "corporate",
    name: "Corporate Branding Bundle",
    tag: "For established businesses",
    price: `${formatPrice(30000)} – ${formatPrice(50000)}`,
    summary: "Bulk stationery and documents for a company that prints a lot.",
    includes: [
      "1,000 Double-Sided Business Cards",
      "500 Custom Letterheads (A4)",
      "500 Official Envelopes (9×4)",
      "10 Custom Cash Memo Bill Books",
      "250 Custom Product Stickers",
      "100 Company Profiles / Brochures",
      "1 Machine Rubber Stamp",
    ],
    idealFor: "Corporate offices, manufacturers, institutions and large businesses.",
  },
  {
    id: "event",
    name: "Retail & Event Visibility Kit",
    tag: "For events and retail",
    price: formatPrice(24900),
    summary: "Display pieces and giveaways for a stall, an opening or a trade show.",
    includes: [
      "1 Acrylic 3D Name Board (2×2 ft)",
      "2 Custom Silk Flags (4×6 ft, Double-Sided)",
      "100 Custom Laser Engraved Keychains",
      "2 Transparent Acrylic QR Code Stands",
    ],
    idealFor: "Exhibition stalls, retail outlets, corporate events and shop openings.",
  },
];

/** Photos from the Al-Rehman Traders counter. */
export const counterPhotos = [
  { src: "/shop/mugs-wide.jpg", alt: "A row of printed mugs for local businesses on a glass shelf", caption: "Printed mugs", w: 1600, h: 607 },
  { src: "/shop/gift-boxes.jpg", alt: "Printed perfume and gift boxes with gold foil on a shelf", caption: "Foil gift boxes", w: 1600, h: 624 },
  { src: "/shop/tumblers.jpg", alt: "Branded steel bottles, tumblers and cups", caption: "Bottles & tumblers", w: 1600, h: 1032 },
  { src: "/shop/rigid-boxes.jpg", alt: "Pink and black rigid boxes with gold lettering", caption: "Rigid boxes", w: 1600, h: 536 },
  { src: "/shop/awards.jpg", alt: "Glass shields and an engraved plaque", caption: "Shields & plaques", w: 1600, h: 1155 },
  { src: "/shop/bags-lanyards.jpg", alt: "Lanyards, card holders, carrier bags and labels", caption: "Lanyards & bags", w: 1494, h: 1367 },
  { src: "/shop/boxes-shelf.jpg", alt: "Conference and product boxes on a glass shelf", caption: "Conference boxes", w: 1600, h: 848 },
  { src: "/shop/sample-wall.jpg", alt: "A wall of printed bags, menus, stickers and certificates", caption: "The sample wall", w: 1600, h: 1148 },
  { src: "/shop/shelves.jpg", alt: "Glass shelves of boxes, bottles, mugs and acrylic letters", caption: "The counter", w: 1600, h: 1013 },
];
