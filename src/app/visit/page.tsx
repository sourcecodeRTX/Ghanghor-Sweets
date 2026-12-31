import { Visit, seo } from "@/components/Sections";
import { Gallery } from "@/components/Counter";
export const metadata = seo(
  "Visit the Adampur shop",
  "Directions, daily opening hours, phone and takeaway guidance for Ghanghor Sweets in Adampur, Bhagalpur, Bihar.",
  "/visit/",
);
export default function Page() {
  return (
    <div className="inner">
      <Visit page />
      <Gallery />
    </div>
  );
}
