import { Bulk, Composer } from "@/components/Gift";
import { seo } from "@/components/Sections";
export const metadata = seo(
  "Royal Mithai Gift Boxes",
  "Choose four rows of sweets for Chhath, wedding and corporate gift boxes from Bhagalpur.",
  "/gifting/",
);
export default function Page() {
  return (
    <>
      <section className="inner band">
        <p className="kicker">Festive gifting · Adampur</p>
        <h1>The 4-Row Royal Box</h1>
        <p>
          Choose a sweet for each row, then confirm the size and price with our
          counter.
        </p>
        <Composer />
      </section>
      <Bulk />
    </>
  );
}
