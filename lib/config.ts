export const WHATSAPP = (process.env.NEXT_PUBLIC_WHATSAPP || "").replace(/\D/g, "");
export const LAUNCH_DATE = process.env.NEXT_PUBLIC_LAUNCH_DATE || "2026-12-24";
/** last day of launch prices (YYYY-MM-DD) */
export const LAUNCH_SALE_UNTIL = process.env.NEXT_PUBLIC_LAUNCH_SALE_UNTIL || "2027-01-07";
export const FREE_SHIPPING_FROM = 299;
export const SHIPPING_PRICE = 29;

export function waLink(text: string) {
  const base = WHATSAPP ? `https://wa.me/${WHATSAPP}` : "https://wa.me/";
  return `${base}?text=${encodeURIComponent(text)}`;
}
