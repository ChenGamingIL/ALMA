import { LAUNCH_SALE_UNTIL } from "./config";

export type Color = { name: string; hex: string };
export type Style = "basics" | "street" | "tailored" | "knit" | "outer";
/** filter chips on the home page, in this order */
export const STYLES: { id: Style; label: string }[] = [
  { id: "basics", label: "בייסיק" },
  { id: "street", label: "סטריט" },
  { id: "tailored", label: "מחויט" },
  { id: "knit", label: "סריגים" },
  { id: "outer", label: "ז'קטים" },
];
export type Product = {
  id: string;
  name: string;
  short: string;
  description: string;
  price: number;
  compareAt?: number;
  /** regular price and launch price; price/compareAt are derived from these */
  regular: number;
  launch: number;
  image: string;
  hover?: string;
  gallery: string[];
  /** photos per colour name; the page switches to them when that colour is picked */
  colorGallery?: Record<string, string[]>;
  /** the colour that `image` and `gallery` show */
  photoColor: string;
  badge?: string;
  colors: Color[];
  sizes: string[];
  specs: string[];
  style: Style;
  /** kept in the code but not shown on the site */
  hidden?: boolean;
  /** show images whole (wide studio shots) instead of cropping to the card */
  fit?: "contain";
};

const BLACK = { name: "שחור", hex: "#111111" };
const CREAM = { name: "קרם", hex: "#EFE6D6" };
const WHITE = { name: "לבן", hex: "#F7F7F5" };
const GREY = { name: "אפור", hex: "#8a8a88" };

const allProducts: Product[] = [
  {
    id: "tee",
    style: "basics",
    name: "טישרט אוברסייז",
    short: "100% כותנה 240 גרם · רקמה בחזה",
    description:
      "הטישרט שתלבשו הכי הרבה. כותנה כבדה ורכה, גזרה אוברסייז עם כתפיים נמוכות, ורקמת //♥ קטנה בצד שמאל של החזה.",
    price: 0,
    regular: 99,
    launch: 79,
    image: "/img/tee-model.jpg",
    gallery: ["/img/tee-model.jpg", "/img/tee.jpg", "/img/d-embroidery.jpg", "/img/d-label.jpg"],
    colorGallery: {
      "אפור": ["/img/tee-grey-m-front.jpg", "/img/tee-grey-m-side.jpg", "/img/tee-grey-m-back.jpg", "/img/tee-grey-w-front.jpg", "/img/tee-grey-w-side.jpg", "/img/tee-grey-w-back.jpg"],
      "לבן": ["/img/tee-white-m-front.jpg", "/img/tee-white-m-side.jpg", "/img/tee-white-m-back.jpg", "/img/tee-white-w-front.jpg", "/img/tee-white-w-side.jpg", "/img/tee-white-w-back.jpg"],
      "קרם": ["/img/tee-cream-m-front.jpg", "/img/tee-cream-m-side.jpg", "/img/tee-cream-m-back.jpg", "/img/tee-cream-w-front.jpg", "/img/tee-cream-w-side.jpg", "/img/tee-cream-w-back.jpg"],
    },
    badge: "חדש",
    colors: [BLACK, GREY, WHITE, CREAM],
    photoColor: BLACK.name,
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    specs: ["100% כותנה, 240 גרם", "גזרה אוברסייז", "רקמה, לא הדפס", "תווית צוואר רקומה"],
  },
  {
    id: "hoodie",
    style: "basics",
    name: "הודי אוברסייז",
    short: "100% כותנה 400 גרם · פנים מוברש",
    description:
      "הודי כבד עם פנים מוברש ורך. רקמת //♥ בחזה ו-ALMA קטן על השרוול. נשאר בצורה גם אחרי הרבה כביסות.",
    price: 0,
    regular: 219,
    launch: 179,
    image: "/img/hoodie-model.jpg",
    gallery: ["/img/hoodie-model.jpg", "/img/hoodie.jpg", "/img/d-string.jpg"],
    colorGallery: {
      "שחור": ["/img/hoodie-black-m-front.jpg", "/img/hoodie-black-m-side.jpg", "/img/hoodie-black-m-back.jpg", "/img/hoodie-black-w-front.jpg", "/img/hoodie-black-w-side.jpg", "/img/hoodie-black-w-back.jpg"],
      "לבן": ["/img/hoodie-white-m-front.jpg", "/img/hoodie-white-m-side.jpg", "/img/hoodie-white-m-back.jpg", "/img/hoodie-white-w-front.jpg", "/img/hoodie-white-w-side.jpg", "/img/hoodie-white-w-back.jpg"],
    },
    badge: "הכי נמכר",
    colors: [CREAM, BLACK, WHITE],
    photoColor: CREAM.name,
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    specs: ["100% כותנה, 400 גרם", "פנים מוברש", "כיס קנגורו", "רקמה בחזה ובשרוול"],
  },
  {
    id: "cap",
    style: "basics",
    name: "כובע מצחייה",
    short: "100% כותנה · רקמה מלפנים",
    description: "כובע Dad cap רך עם רקמת //♥ מלפנים ואבזם מתכוונן מאחור.",
    price: 0,
    regular: 79,
    launch: 59,
    image: "/img/cap-studio.jpg",
    gallery: ["/img/cap-studio.jpg", "/img/cap.jpg"],
    badge: "חדש",
    colors: [BLACK, CREAM],
    photoColor: BLACK.name,
    sizes: ["מידה אחת"],
    specs: ["100% כותנה", "אבזם מתכוונן", "רקמה מלפנים"],
  },
  {
    id: "slash-tee",
    style: "street",
    name: "SLASH TEE",
    short: "בוקסי כבד · סמל גדול על הגב",
    description:
      "חולצה בוקסית כבדה עם קווים שחוצים את הבד, כמו שני הקווים של הסמל. הסמל שלנו קטן בחזה, וגדול על הגב. שלושה צבעים: לבן, אפור דהוי ושחור.",
    price: 0,
    regular: 129,
    launch: 109,
    image: "/img/slash-grey-model-front.jpg",
    hover: "/img/slash-grey-model-back.jpg",
    gallery: ["/img/slash-grey-model-front.jpg", "/img/slash-grey-model-side.jpg", "/img/slash-grey-model-back.jpg", "/img/slash-collection.jpg"],
    colorGallery: {
      "אפור דהוי": ["/img/slash-grey-model-front.jpg", "/img/slash-grey-model-side.jpg", "/img/slash-grey-model-back.jpg", "/img/slash-collection.jpg"],
      "לבן": ["/img/slash-white-model-front.jpg", "/img/slash-white-model-side.jpg", "/img/slash-white-model-back.jpg", "/img/slash-collection.jpg"],
      "שחור": ["/img/slash-black-model-front.jpg", "/img/slash-black-model-side.jpg", "/img/slash-black-model-back.jpg", "/img/slash-collection.jpg"],
    },
    badge: "DROP 02",
    colors: [{ name: "אפור דהוי", hex: "#4a4a4a" }, { name: "לבן", hex: "#ECECEA" }, { name: "שחור", hex: "#111111" }],
    photoColor: "אפור דהוי",
    sizes: ["S", "M", "L", "XL", "XXL"],
    specs: ["100% כותנה, 240 גרם", "גזרה בוקסית עם כתף נמוכה", "הדפס קווים על כל הבד", "סמל קטן בחזה וגדול על הגב", "פרי־אורדר · משלוח בעוד 4–6 שבועות"],
  },
  {
    id: "raw-tee",
    style: "street",
    hidden: true, // taken off the site 1.12 at Chen's request
    name: "RAW TEE",
    short: "צווארון V · קצוות קרועים · כתובת על הגב",
    description:
      "החולצה של הדרופ השני: צווארון וי, קצוות גולמיים בשרוולים, בצווארון ובתחתית, וצביעה אחרי תפירה למראה דהוי. סמל קטן בחזה, והמשפט שלנו בגדול על הגב.",
    price: 0,
    regular: 129,
    launch: 109,
    image: "/img/raw-tee.jpg",
    hover: "/img/raw-tee-back.jpg",
    gallery: ["/img/raw-tee.jpg", "/img/raw-tee-back.jpg", "/img/d-embroidery.jpg", "/img/d-fabric.jpg"],
    badge: "DROP 02",
    colors: [{ name: "שחור דהוי", hex: "#3a3b3e" }, { name: "קרם", hex: "#E6DCCA" }],
    photoColor: "שחור דהוי",
    sizes: ["S", "M", "L", "XL", "XXL"],
    specs: ["100% כותנה, 220–240 גרם", "צביעה אחרי תפירה (Washed)", "קצוות גולמיים בשרוול, בצוואר ובתחתית", "רקמה בחזה + כתובת על הגב", "פרי־אורדר · משלוח בעוד 4–6 שבועות"],
  },
  {
    id: "couple-set",
    style: "basics",
    name: "הסט הזוגי",
    short: "2 טישרטים, שחור וקרם · אריזת מתנה",
    description:
      "שני טישרטים, אחד שחור ואחד קרם. אחד בשבילך ואחד בשביל הקו השני שלך. מגיע באריזת מתנה עם כרטיס אישי.",
    price: 0,
    regular: 179,
    launch: 139,
    image: "/img/collection.jpg",
    gallery: ["/img/tee-model.jpg", "/img/tee.jpg", "/img/d-tag.jpg", "/img/d-label.jpg"],
    badge: "מתנה",
    colors: [{ name: "שחור + קרם", hex: "linear-gradient(90deg,#111 50%,#EFE6D6 50%)" }],
    photoColor: "שחור + קרם",
    sizes: ["S+S", "M+M", "L+L", "S+M", "M+L", "L+XL"],
    specs: ["2 טישרטים 240 גרם", "אריזת מתנה", "כרטיס Two lines. One heart."],
  },
  // ---- DROP 03 (2.12): concept pieces. hidden until on-model photos arrive ----
  {
    id: "pleated-trousers",
    style: "tailored",
    name: "מכנסיים מחויטים רחבים",
    short: "קפלים בחזית · פסים בחגורה",
    description:
      "מכנסיים רחבים עם שני קפלים מקדימה וקו גיהוץ. שני פסים שחורים בחגורה, כמו שני הקווים של הסמל, ופיפינג שחור בכיסים האחוריים.",
    price: 0,
    regular: 279,
    launch: 239,
    image: "/img/trousers-cream-m-front.jpg",
    gallery: ["/img/trousers-cream-m-front.jpg", "/img/trousers-cream-m-side.jpg", "/img/trousers-cream-m-back.jpg"],
    badge: "DROP 03",
    colors: [CREAM],
    photoColor: CREAM.name,
    sizes: ["28", "30", "32", "34", "36"],
    specs: ["גזרה רחבה עם קפלים", "פסים בחגורה", "פיפינג בכיסים האחוריים", "רקמת //♥ ליד הכיס"],
  },
  {
    id: "wool-jacket",
    style: "outer",
    hidden: true, // waiting for model photos (see /mnt/project-files/alma/photos/drop03-prompts.md)
    name: "ז'קט צמר עם פיפינג",
    short: "צמר שחור · שני קווי פיפינג קרם",
    description: "ז'קט קצר מצמר עם רוכסן, ושני קווי פיפינג בצבע קרם לכל האורך. רקמת //♥ בחזה.",
    price: 0,
    regular: 499,
    launch: 429,
    image: "/img/wool-jacket-m-front.jpg",
    gallery: ["/img/wool-jacket-m-front.jpg", "/img/wool-jacket-m-side.jpg", "/img/wool-jacket-m-back.jpg", "/img/wool-jacket-w-front.jpg", "/img/wool-jacket-w-side.jpg", "/img/wool-jacket-w-back.jpg"],
    badge: "DROP 03",
    colors: [BLACK],
    photoColor: BLACK.name,
    sizes: ["S", "M", "L", "XL"],
    specs: ["צמר מעורב", "רוכסן מתכת", "פיפינג קרם", "רקמת //♥ בחזה"],
  },
  {
    id: "varsity-jacket",
    style: "outer",
    hidden: true,
    name: "ז'קט וארסיטי",
    short: "צמר ושרוולי עור · לב על הגב",
    description: "ז'קט וארסיטי שחור עם שרוולי עור, פיפינג קרם מקדימה, ושני קווים שיורדים לאורך הגב אל לב.",
    price: 0,
    regular: 649,
    launch: 559,
    image: "/img/varsity-m-front.jpg",
    gallery: ["/img/varsity-m-front.jpg", "/img/varsity-m-side.jpg", "/img/varsity-m-back.jpg", "/img/varsity-w-front.jpg", "/img/varsity-w-side.jpg", "/img/varsity-w-back.jpg"],
    badge: "DROP 03",
    colors: [BLACK],
    photoColor: BLACK.name,
    sizes: ["S", "M", "L", "XL"],
    specs: ["גוף צמר, שרוולי עור", "כפתורי לחיצה", "שני קווים ולב על הגב"],
  },
  {
    id: "track-pants",
    style: "street",
    hidden: true,
    name: "מכנסי פסים",
    short: "שחור · שני פסי קרם בצד",
    description: "מכנסיים ישרים עם קפל מקדימה ושני פסים בצבע קרם לאורך הצד. רקמת //♥ קטנה ליד הסיומת.",
    price: 0,
    regular: 249,
    launch: 219,
    image: "/img/track-pants-m-front.jpg",
    gallery: ["/img/track-pants-m-front.jpg", "/img/track-pants-m-side.jpg", "/img/track-pants-m-back.jpg", "/img/track-pants-w-front.jpg", "/img/track-pants-w-side.jpg", "/img/track-pants-w-back.jpg"],
    badge: "DROP 03",
    colors: [BLACK],
    photoColor: BLACK.name,
    sizes: ["S", "M", "L", "XL"],
    specs: ["גזרה ישרה", "שני פסים בצד", "רקמת //♥ בסיומת"],
  },
  {
    id: "knit-polo",
    style: "knit",
    hidden: true,
    name: "פולו סרוג",
    short: "שחור · צווארון קרם · פסים בשוליים",
    description: "סוודר פולו סרוג עם צווארון פתוח בצבע קרם, ושני פסים בשרוולים ובשוליים.",
    price: 0,
    regular: 279,
    launch: 239,
    image: "/img/knit-polo-m-front.jpg",
    gallery: ["/img/knit-polo-m-front.jpg", "/img/knit-polo-m-side.jpg", "/img/knit-polo-m-back.jpg", "/img/knit-polo-w-front.jpg", "/img/knit-polo-w-side.jpg", "/img/knit-polo-w-back.jpg"],
    badge: "DROP 03",
    colors: [BLACK],
    photoColor: BLACK.name,
    sizes: ["S", "M", "L", "XL"],
    specs: ["סריג כותנה", "צווארון פולו קרם", "פסים בשרוולים ובשוליים"],
  },
  {
    id: "stripe-crew",
    style: "basics",
    hidden: true,
    name: "סווטשירט פס",
    short: "קרם · פס שחור לאורך השרוול",
    description: "סווטשירט קרם כבד עם שני קווים שחורים לאורך השרוול, ורקמת //♥ בחזה.",
    price: 0,
    regular: 219,
    launch: 189,
    image: "/img/stripe-crew-m-front.jpg",
    gallery: ["/img/stripe-crew-m-front.jpg", "/img/stripe-crew-m-side.jpg", "/img/stripe-crew-m-back.jpg", "/img/stripe-crew-w-front.jpg", "/img/stripe-crew-w-side.jpg", "/img/stripe-crew-w-back.jpg"],
    badge: "DROP 03",
    colors: [CREAM],
    photoColor: CREAM.name,
    sizes: ["XS", "S", "M", "L", "XL"],
    specs: ["100% כותנה, 400 גרם", "פס לאורך השרוול", "רקמת //♥ בחזה"],
  },
];

export const products = allProducts.filter((p) => !p.hidden);

export const LAUNCH_ACTIVE = Date.now() < new Date(`${LAUNCH_SALE_UNTIL}T23:59:59+02:00`).getTime();
for (const p of products) {
  p.price = LAUNCH_ACTIVE ? p.launch : p.regular;
  p.compareAt = LAUNCH_ACTIVE ? p.regular : p.id === "couple-set" ? 198 : undefined;
}

/** Photos of a product in one colour, or null when that colour has no photos yet. */
export function photosFor(p: Product, color: string): string[] | null {
  return p.colorGallery?.[color] ?? (color === p.photoColor ? p.gallery : null);
}
/** Card image for a colour (falls back to the main image). */
export function imageFor(p: Product, color: string): string {
  return color === p.photoColor ? p.image : p.colorGallery?.[color]?.[0] ?? p.image;
}
export const hasPhotos = (p: Product, color: string) => !!photosFor(p, color);
/** The colour a product opens with: the first one that has photos. */
export const firstColor = (p: Product) => (p.colors.find((c) => hasPhotos(p, c.name)) ?? p.colors[0]).name;

// Only offer colours we can show: a colour appears once it has photos
// (add them to colorGallery), so the picked swatch always matches the photo.
// Waiting for photos: cap cream.
for (const p of products) p.colors = p.colors.filter((c) => hasPhotos(p, c.name));

export const getProduct = (id: string) => products.find((p) => p.id === id);
