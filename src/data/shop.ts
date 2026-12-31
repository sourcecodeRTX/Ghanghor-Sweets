import { z } from "zod";
export const origin = z
  .url()
  .parse(
    process.env.NEXT_PUBLIC_SITE_URL || "https://ghanghor-sweets.vercel.app",
  );
const contact = z.string().regex(/^91[0-9]{10}$/);
const schema = z.object({
  name: z.string(),
  hindi: z.string(),
  address: z.string(),
  phone: contact,
  whatsappNumber: contact,
  open: z.number().int().min(0).max(23),
  close: z.number().int().max(24),
  lat: z.number(),
  lng: z.number(),
  rating: z.number(),
  reviews: z.number(),
  ownerVerified: z.boolean(),
  establishedYear: z.number().nullable(),
  fssaiNumber: z.string().nullable(),
  batchTimes: z.array(z.string()).nullable(),
  activeSeasonBanner: z
    .object({
      label: z.string(),
      subtitle: z.string(),
      ctaHref: z.string().regex(/^\/[^/]/),
    })
    .nullable(),
});
// OWNER_VERIFY — all public details below except the supplied brand, map pin and rating.
// Confirm recipes, allergen information, vegetarian status, prices, weights and stock before sale.
export const shop = schema.parse({
  name: "Ghanghor Sweets",
  hindi: "घनघोर स्वीट्स एवं घी उद्योग",
  lat: 25.2516445,
  lng: 86.9890318,
  rating: 4.2,
  reviews: 740,
  ownerVerified: false,
  address: "Near Hotel Chanakya Vihar, Adampur, Bhagalpur, Bihar 812001",
  phone: "919431297107",
  whatsappNumber: "919431297107",
  open: 8,
  close: 23,
  batchTimes: null,
  establishedYear: null,
  fssaiNumber: null,
  activeSeasonBanner: null,
});
export const map =
  "https://www.google.com/maps/place/Ghanghor+Sweets/@" +
  shop.lat +
  "," +
  shop.lng +
  ",17z";
export const directions =
  "https://www.google.com/maps/dir/?api=1&destination=" +
  shop.lat +
  "," +
  shop.lng;
export const tel = "tel:+" + shop.phone;
export const number =
  "+" +
  shop.phone.slice(0, 2) +
  " " +
  shop.phone.slice(2, 7) +
  " " +
  shop.phone.slice(7);
export const whatsapp = (
  text = "What is available at the Adampur counter today?",
) =>
  "https://wa.me/" +
  shop.whatsappNumber +
  "?text=" +
  encodeURIComponent("Namaste Ghanghor Sweets! " + text);
export const feedback = whatsapp(
  "I have feedback for the owner about my visit to Adampur. ",
);
export function hour(h: number) {
  return (h % 12 || 12) + (h >= 12 && h < 24 ? " PM" : " AM");
}
export const hours = hour(shop.open) + " – " + hour(shop.close);
export function statusAt(date: Date) {
  const h = Number(
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      hourCycle: "h23",
    }).format(date),
  );
  return h >= shop.open && h < shop.close
    ? "Open now · Closes at " + hour(shop.close)
    : "Closed · Opens at " + hour(shop.open);
}
export const pages = [
  ["Mithai", "/mithai/"],
  ["Chaat & Dosa", "/chaat-dosa/"],
  ["Ghee Craft", "/#craft"],
  ["Gifting", "/gifting/"],
  ["Our Story", "/story/"],
  ["Visit", "/visit/"],
];
