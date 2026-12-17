export type FlavorId = "mocha" | "caramel" | "vanilla" | "hazelnut" | "coffee";

export type FlavorStyle = {
  id: FlavorId;
  bands: [string, string, string, string, string];
  drizzle: string;
  surface: string;
};

export const FLAVORS: Record<FlavorId, FlavorStyle> = {
  mocha: {
    id: "mocha",
    bands: ["#1a0c08", "#5a3018", "#f2dcc4", "#2c160e", "#8a4e2a"],
    drizzle: "#3b2415",
    surface: "#c9a27a",
  },
  caramel: {
    id: "caramel",
    bands: ["#4a2810", "#d08a3a", "#f3ddb8", "#6a3a16", "#e0b060"],
    drizzle: "#c47a28",
    surface: "#e7c48a",
  },
  vanilla: {
    id: "vanilla",
    bands: ["#8a6a42", "#f6ecdc", "#fff8ee", "#c4a574", "#a78455"],
    drizzle: "#d4b483",
    surface: "#f0e2cc",
  },
  hazelnut: {
    id: "hazelnut",
    bands: ["#3d2414", "#a86b3c", "#f0d7b4", "#5a3218", "#c4894e"],
    drizzle: "#8a4e22",
    surface: "#e0b88a",
  },
  coffee: {
    id: "coffee",
    bands: ["#1a0e0a", "#4a2c1c", "#d9cbb8", "#2b1810", "#6d4a32"],
    drizzle: "#2a1a12",
    surface: "#b89a78",
  },
};

export type CategoryId = "drinks" | "food" | "athome" | "merch";

export type VisualKind =
  | "cup"
  | "croissant"
  | "bread"
  | "cake"
  | "cookie"
  | "bag"
  | "tin"
  | "bottle"
  | "tumbler"
  | "mug"
  | "tote";

export type Product = {
  id: string;
  name: string;
  price: number;
  category: CategoryId;
  flavor?: FlavorId;
  visual: VisualKind;
};

export type HeroDrink = {
  id: string;
  flavor: FlavorId;
  name: string;
  kicker: string;
  description: string;
  price: number;
};

export const HERO_DRINKS: HeroDrink[] = [
  {
    id: "frappuccino-delight",
    flavor: "mocha",
    name: "Frappuccino Coffee Delight",
    kicker: "FRAPPUCCINO COFFEE DELIGHT",
    description:
      "Indulge in the perfect blend of coffee and ice – the Frappuccino in your cool coffee escape. Elevate your coffee moment with a creamy, icy Frappuccino delight.",
    price: 395,
  },
  {
    id: "caramel-ribbon",
    flavor: "caramel",
    name: "Caramel Ribbon Frappuccino",
    kicker: "CARAMEL RIBBON FRAPPUCCINO",
    description:
      "Buttery caramel, blended ice and a shot of espresso, finished with a ribbon of sauce and a cloud of whipped cream. A slow, golden sip.",
    price: 365,
  },
  {
    id: "vanilla-bean-cream",
    flavor: "vanilla",
    name: "Vanilla Bean Cream",
    kicker: "VANILLA BEAN CREAM",
    description:
      "Madagascar vanilla folded through a silky iced cream, bright and plush, with a soft espresso undertone and a cold green straw.",
    price: 345,
  },
];

export const PRODUCTS: Product[] = [
  { id: "caramel-latte", name: "Caramel Latte", price: 345, category: "drinks", flavor: "caramel", visual: "cup" },
  { id: "mocha-frapp", name: "Mocha Frapp", price: 395, category: "drinks", flavor: "mocha", visual: "cup" },
  { id: "vanilla-bean", name: "Vanilla Bean", price: 325, category: "drinks", flavor: "vanilla", visual: "cup" },
  { id: "hazelnut-brew", name: "Hazelnut Brew", price: 355, category: "drinks", flavor: "hazelnut", visual: "cup" },
  { id: "java-chip", name: "Java Chip", price: 375, category: "drinks", flavor: "coffee", visual: "cup" },
  { id: "cold-brew", name: "Cold Brew", price: 315, category: "drinks", flavor: "coffee", visual: "cup" },

  { id: "croissant", name: "Butter Croissant", price: 245, category: "food", visual: "croissant" },
  { id: "banana-bread", name: "Banana Bread", price: 225, category: "food", visual: "bread" },
  { id: "cake-pop", name: "Chocolate Cake Pop", price: 165, category: "food", visual: "cake" },
  { id: "cookie", name: "Double Choco Cookie", price: 195, category: "food", visual: "cookie" },

  { id: "veranda", name: "Veranda Blend", price: 950, category: "athome", visual: "bag" },
  { id: "pike", name: "Pike Place Roast", price: 1100, category: "athome", visual: "tin" },
  { id: "via", name: "VIA Instant", price: 550, category: "athome", visual: "tin" },
  { id: "concentrate", name: "Cold Brew Concentrate", price: 890, category: "athome", visual: "bottle" },

  { id: "tumbler", name: "Siren Tumbler", price: 1850, category: "merch", visual: "tumbler" },
  { id: "mug", name: "Ceramic Mug", price: 1450, category: "merch", visual: "mug" },
  { id: "tote", name: "Canvas Tote", price: 1250, category: "merch", visual: "tote" },
  { id: "house-beans", name: "House Blend 250g", price: 990, category: "merch", visual: "bag" },
];

export const POPULAR = [
  { id: "mocha-brew", name: "Mocha Brew", price: 395, flavor: "mocha" as const },
  { id: "vanilla-latte", name: "Vanilla Latte", price: 345, flavor: "vanilla" as const },
  { id: "caramel-brew", name: "Caramel Brew", price: 365, flavor: "caramel" as const },
];

export const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: "drinks", label: "DRINKS" },
  { id: "food", label: "FOOD" },
  { id: "athome", label: "AT HOME" },
  { id: "merch", label: "MERCHANDISE" },
];

export type OptionGroup = { key: string; label: string; choices: string[] };

export const OPTION_SETS: Record<CategoryId, OptionGroup[]> = {
  drinks: [
    { key: "milk", label: "MILK", choices: ["Whole milk", "Skim milk", "Oat milk", "Almond milk", "Soy milk"] },
    { key: "cream", label: "CREAM", choices: ["Whipped cream", "Light whip", "No cream"] },
    { key: "toppings", label: "TOPPINGS", choices: ["Mocha drizzle", "Caramel drizzle", "Chocolate chips", "No topping"] },
  ],
  food: [
    { key: "serve", label: "SERVE", choices: ["Warmed", "Room temp"] },
    { key: "side", label: "SIDE", choices: ["None", "Butter", "Jam"] },
    { key: "extra", label: "EXTRA", choices: ["None", "Extra portion"] },
  ],
  athome: [
    { key: "grind", label: "GRIND", choices: ["Whole bean", "Filter", "Espresso"] },
    { key: "size", label: "SIZE", choices: ["250g", "500g", "1kg"] },
    { key: "pack", label: "PACK", choices: ["Single", "Set of 2"] },
  ],
  merch: [
    { key: "size", label: "SIZE", choices: ["Short", "Tall", "Grande"] },
    { key: "color", label: "COLOR", choices: ["Siren green", "Cream", "Black"] },
    { key: "gift", label: "GIFT", choices: ["No wrap", "Gift wrap"] },
  ],
};

export type Branch = {
  id: string;
  city: string;
  address: string;
  query: string;
};

export const FEATURED_BRANCHES: Branch[] = [
  {
    id: "mumbai",
    city: "MUMBAI",
    address: "Horniman Circle, Fort, Mumbai",
    query: "Starbucks Horniman Circle Fort Mumbai",
  },
  {
    id: "delhi",
    city: "DELHI",
    address: "Connaught Place, New Delhi",
    query: "Starbucks Connaught Place New Delhi",
  },
  {
    id: "bengaluru",
    city: "BENGALURU",
    address: "Indiranagar, 100 Feet Rd, Bengaluru",
    query: "Starbucks Indiranagar 100 Feet Road Bengaluru",
  },
  {
    id: "chennai",
    city: "CHENNAI",
    address: "Phoenix Marketcity, Velachery, Chennai",
    query: "Starbucks Phoenix Marketcity Velachery Chennai",
  },
];

export const MORE_BRANCHES: Branch[] = [
  {
    id: "hyderabad",
    city: "HYDERABAD",
    address: "Jubilee Hills, Road No. 36, Hyderabad",
    query: "Starbucks Jubilee Hills Hyderabad",
  },
  {
    id: "pune",
    city: "PUNE",
    address: "Koregaon Park, North Main Road, Pune",
    query: "Starbucks Koregaon Park Pune",
  },
  {
    id: "kolkata",
    city: "KOLKATA",
    address: "Park Street, Kolkata",
    query: "Starbucks Park Street Kolkata",
  },
  {
    id: "kochi",
    city: "KOCHI",
    address: "Marine Drive, Ernakulam, Kochi",
    query: "Starbucks Marine Drive Kochi",
  },
];

export function inr(value: number) {
  return `₹${value.toLocaleString("en-IN")}`;
}

export function mapsHref(query: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}
