export const BRAND = {
  name: "MONSTRA LAB",
  tagline: "Unleash The Monster",
  taglineJP: "モンスターを解き放て",
  description: "A creative laboratory for bold minds. We believe everyone has a monster inside — a unique voice, an untamed creativity. Monstra Lab exists to break the rules and unleash individuality.",
  keywords: ["Bold", "Experimental", "Rebellious", "Creative", "Unconventional"],
  colors: {
    red: "#CC0000",
    deepRed: "#8B0000",
    black: "#0A0A0A",
    silver: "#C0C0C0",
    white: "#F5F5F5",
  },
  socials: {
    instagram: "https://instagram.com/monstralab",
    tiktok: "https://tiktok.com/@monstralab",
  },
};

export const NAV_ITEMS = [
  { key: "home", href: "/", label: "Home" },
  { key: "about", href: "/about", label: "About" },
  { key: "collections", href: "/collections", label: "Collections" },
  { key: "lookbook", href: "/lookbook", label: "Lookbook" },
  { key: "campaigns", href: "/campaigns", label: "Campaigns" },
  { key: "stores", href: "/stores", label: "Stores" },
  { key: "events", href: "/events", label: "Events" },
  { key: "contact", href: "/contact", label: "Contact" },
] as const;

export const PRODUCTS = [
  {
    id: "unleash-tee-01",
    name: "Unleash Tee 01",
    price: "¥8,800",
    category: "T-Shirts",
    images: ["/assets/tshirts/ML_Tshirt Design-01.jpg", "/assets/tshirts/ML_Tshirt Design-02.jpg"],
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: "monster-graphic-01",
    name: "Monster Graphic Tee",
    price: "¥9,800",
    category: "T-Shirts",
    images: ["/assets/tshirts/ML_Tshirt Design-03.jpg", "/assets/tshirts/ML_Tshirt Design-04.jpg"],
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: "lab-series-01",
    name: "Lab Series 01",
    price: "¥10,800",
    category: "T-Shirts",
    images: ["/assets/tshirts/ML_Tshirt Design-05.jpg", "/assets/tshirts/ML_Tshirt Design-06.jpg"],
    sizes: ["S", "M", "L", "XL", "XXL"],
  },
  {
    id: "unleash-tee-02",
    name: "Unleash Tee 02",
    price: "¥8,800",
    category: "T-Shirts",
    images: ["/assets/tshirts/ML_Tshirt Design-08.jpg", "/assets/tshirts/ML_Tshirt Design-11.png"],
    sizes: ["S", "M", "L", "XL"],
  },
];
