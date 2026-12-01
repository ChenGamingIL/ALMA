import { LAUNCH_SALE_UNTIL } from "./config";

export type Color = { name: string; hex: string };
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
  badge?: string;
  colors: Color[];
  sizes: string[];
  specs: string[];
  /** show the interactive 3D model on the product page */
  model3d?: boolean;
};

const BLACK = { name: "שחור", hex: "#111111" };
const CREAM = { name: "קרם", hex: "#EFE6D6" };

export const products: Product[] = [
  {
    id: "tee",
    name: "טישרט אוברסייז",
    short: "100% כותנה 240 גרם · רקמה בחזה",
    description:
      "הטישרט שתלבשו הכי הרבה. כותנה כבדה ורכה, גזרה אוברסייז עם כתפיים נמוכות, ורקמת //♥ קטנה בצד שמאל של החזה.",
    price: 0,
    regular: 99,
    launch: 79,
    image: "/img/tee.jpg",
    hover: "/img/tee-model.jpg",
    gallery: ["/img/tee-model.jpg", "/img/tee.jpg", "/img/d-embroidery.jpg", "/img/tee-back.jpg", "/img/d-label.jpg"],
    badge: "חדש",
    colors: [BLACK, CREAM],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    specs: ["100% כותנה, 240 גרם", "גזרה אוברסייז", "רקמה, לא הדפס", "תווית צוואר רקומה"],
  },
  {
    id: "hoodie",
    name: "הודי אוברסייז",
    short: "100% כותנה 400 גרם · פנים מוברש",
    description:
      "הודי כבד עם פנים מוברש ורך. רקמת //♥ בחזה ו-ALMA קטן על השרוול. נשאר בצורה גם אחרי הרבה כביסות.",
    price: 0,
    regular: 219,
    launch: 179,
    image: "/img/hoodie.jpg",
    hover: "/img/hoodie-model.jpg",
    gallery: ["/img/hoodie-model.jpg", "/img/hoodie.jpg", "/img/d-string.jpg", "/img/hoodie-back.jpg"],
    badge: "הכי נמכר",
    colors: [CREAM, BLACK],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    specs: ["100% כותנה, 400 גרם", "פנים מוברש", "כיס קנגורו", "רקמה בחזה ובשרוול"],
  },
  {
    id: "cap",
    name: "כובע מצחייה",
    short: "100% כותנה · רקמה מלפנים",
    description: "כובע Dad cap רך עם רקמת //♥ מלפנים ואבזם מתכוונן מאחור.",
    price: 0,
    regular: 79,
    launch: 59,
    image: "/img/cap.jpg",
    hover: "/img/cap-studio.jpg",
    gallery: ["/img/cap-studio.jpg", "/img/cap.jpg"],
    badge: "חדש",
    colors: [BLACK, CREAM],
    sizes: ["מידה אחת"],
    specs: ["100% כותנה", "אבזם מתכוונן", "רקמה מלפנים"],
  },
  {
    id: "raw-tee",
    name: "RAW TEE",
    short: "צווארון V · קצוות קרועים · כתובת על הגב",
    description:
      "החולצה של הדרופ השני: צווארון וי, קצוות גולמיים בשרוולים, בצווארון ובתחתית, וצביעה אחרי תפירה למראה דהוי. סמל קטן בחזה, והמשפט שלנו בגדול על הגב. סובבו את המודל וראו אותה מכל זווית.",
    price: 0,
    regular: 129,
    launch: 109,
    image: "/img/raw-tee.png",
    hover: "/img/raw-tee-back.png",
    gallery: ["/img/raw-tee.png", "/img/raw-tee-back.png"],
    badge: "DROP 02 · 3D",
    colors: [{ name: "שחור דהוי", hex: "#3a3b3e" }, { name: "קרם", hex: "#E6DCCA" }],
    sizes: ["S", "M", "L", "XL", "XXL"],
    specs: ["100% כותנה, 220–240 גרם", "צביעה אחרי תפירה (Washed)", "קצוות גולמיים בשרוול, בצוואר ובתחתית", "רקמה בחזה + כתובת על הגב", "פרי־אורדר · משלוח בעוד 4–6 שבועות"],
    model3d: true,
  },
  {
    id: "couple-set",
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
    sizes: ["S+S", "M+M", "L+L", "S+M", "M+L", "L+XL"],
    specs: ["2 טישרטים 240 גרם", "אריזת מתנה", "כרטיס Two lines. One heart."],
  },
];

export const LAUNCH_ACTIVE = Date.now() < new Date(`${LAUNCH_SALE_UNTIL}T23:59:59+02:00`).getTime();
for (const p of products) {
  p.price = LAUNCH_ACTIVE ? p.launch : p.regular;
  p.compareAt = LAUNCH_ACTIVE ? p.regular : p.id === "couple-set" ? 198 : undefined;
}

export const getProduct = (id: string) => products.find((p) => p.id === id);
