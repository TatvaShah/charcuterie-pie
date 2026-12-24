import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "Charcuterie Pie",
  shortName: "Charcuterie Pie",
  tagline: "Caribbean home kitchen in Oshawa for weekly meal prep, charcuterie boxes and grazing tables, delivered across the GTA.",
  category: "Caribbean meal prep and charcuterie",
  schemaType: "FoodEstablishment",
  area: "Oshawa, ON",
  siteUrl: "https://charcuterie-pie-ca.vercel.app",

  theme: {
    tone: "sand",
    preset: "warm-food",
    colors: { accent: "#e0a020" },
    wordmark: "display",
  },
  logo: "/images/logo.jpg",
  showNameWithLogo: true,

  hero: {
    eyebrow: "Caribbean meal prep and charcuterie in Oshawa",
    headline: "Plant based, but make it flavourful",
    subhead: "Charcuterie Pie is a Caribbean home kitchen in Oshawa serving weekly meal prep, with meat and plant based menus, plus charcuterie boxes, grazing tables and sweet treats. Pickup in Oshawa or delivery across the GTA. DM us for menu and pricing.",
    primaryCta: { label: "DM to order", href: "https://ig.me/m/charcuterie_pie" },
    images: [
      { src: "/images/post-6.jpg", alt: "Meal prep container with yellow rice and a creamy side", width: 1086, height: 1448 },
      { src: "/images/post-5.jpg", alt: "Plate of curry with rice and fresh herbs", width: 2048, height: 1536 },
      { src: "/images/post-7.jpg", alt: "Green pasta topped with cheese", width: 1086, height: 1448 },
    ],
    secondaryCta: { label: "See the food", href: "#gallery" },
  },

  highlights: [
    "Weekly meal prep",
    "Plant based menus",
    "Charcuterie boxes",
    "Grazing tables",
    "GTA delivery",
  ],

  about: {
    title: "Real Caribbean cooking, hearty and homemade",
    body: [
      "Charcuterie Pie serves the GTA with charcuterie boxes, grazing tables, sweet treats and more, and a new meal prep menu every week with meat and plant based options.",
      "Plant based favourites include curry channa, ital stew, daal and lentils, and custom vegan orders are welcome. Pickup is in Oshawa, or we deliver to you across the GTA.",
    ],
    image: { src: "/images/post-8.jpg", alt: "Meal prep container with rice, vegetables and curry", width: 1536, height: 2048 },
  },

  menu: {
    label: "Menu",
    title: "Meal prep and charcuterie",
    variant: "list",
    showPrices: false,
    priceNote: "DM us for the weekly menu and pricing.",
    groups: [
      {
        title: "Weekly meal prep",
        items: [
          { name: "Meal prep meals", description: "A new menu every week, with meat and plant based options.", price: "From $12 a meal" },
          { name: "Family dinners for 4", description: "Family dinners to share." },
        ],
      },
      {
        title: "Plant based",
        items: [
          { name: "Curry channa", description: "Flavourful Caribbean curry channa." },
          { name: "Ital stew", description: "Hearty homemade ital stew." },
          { name: "Daal and lentils", description: "Comforting daal and lentils." },
          { name: "Custom vegan orders", description: "Custom vegan orders available." },
        ],
      },
      {
        title: "Boards and tables",
        items: [
          { name: "Charcuterie boxes", description: "Charcuterie boxes for sharing." },
          { name: "Grazing tables", description: "Grazing tables for your gathering." },
          { name: "Sweet treats", description: "Sweet treats and more." },
        ],
      },
    ],
    footnote: "Pickup in Oshawa or delivery across the GTA. DM us to order.",
  },

  gallery: {
    title: "From our kitchen",
    items: [
      { src: "/images/post-5.jpg", width: 2048, height: 1536, alt: "Curry with rice and herbs", caption: "Caribbean curry", href: "https://www.instagram.com/p/DhEK_vJiTaJ/" },
      { src: "/images/post-6.jpg", width: 1086, height: 1448, alt: "Meal prep with yellow rice", caption: "Weekly meal prep", href: "https://www.instagram.com/p/DhEK_vJiTaJ/" },
      { src: "/images/post-7.jpg", width: 1086, height: 1448, alt: "Green pasta with cheese", caption: "Green pasta", href: "https://www.instagram.com/p/DhEK_vJiTaJ/" },
      { src: "/images/post-8.jpg", width: 1536, height: 2048, alt: "Meal prep with rice and vegetables", caption: "Meal prep plate", href: "https://www.instagram.com/p/DhEK_vJiTaJ/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "charcuterie_pie",
    embeds: ["https://www.instagram.com/p/DhEK_vJiTaJ/", "https://www.instagram.com/p/DhEK_vJiTaJ/"],
  },

  order: {
    label: "Order",
    title: "Order your meals",
    intro: "DM us for the weekly menu and pricing, or order on our online shop. Pickup in Oshawa or delivery across the GTA.",
    headerCtaLabel: "Order",
    dmMessage: "Hi Charcuterie Pie! I would like to place an order.\nItems:\nMeat or plant based:\nDate:\nPickup or delivery:",
    links: [
      { label: "DM to order", href: "https://ig.me/m/charcuterie_pie" },
      { label: "Order online", href: "https://charcuteriepie.square.site" },
    ],
    note: "Oshawa, Durham Region, ON.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I order?", a: "DM us for the weekly menu and pricing, or DM us to order." },
    { q: "Do you offer plant based meals?", a: "Yes. There are meat and plant based menus, including curry channa, ital stew, daal and lentils, and custom vegan orders." },
    { q: "Do you deliver?", a: "Yes. Pickup is in Oshawa, or we deliver across the GTA." },
    { q: "How often does the menu change?", a: "There is a new menu every week." },
  ],

  contact: {
    title: "Contact",
    area: "Oshawa and Durham Region, ON (GTA delivery)",
    socials: [
      { label: "Online shop", href: "https://charcuteriepie.square.site" },
    ],
  },

  seo: {
    title: "Charcuterie Pie | Caribbean meal prep and charcuterie in Oshawa",
    description: "Caribbean home kitchen in Oshawa with weekly meal prep, meat and plant based menus, charcuterie boxes and grazing tables. Pickup in Oshawa or delivery across the GTA. DM us to order.",
    keywords: ["meal prep Oshawa", "Caribbean meal prep Durham", "charcuterie boxes GTA", "Charcuterie Pie"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
