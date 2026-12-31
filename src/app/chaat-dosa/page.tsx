import { Ledger, Extras } from "@/components/Counter";
import { seo } from "@/components/Sections";
import { tip } from "@/data/reviews";
export const metadata = seo(
  "Live Chaat & Dosa",
  "See all eleven dishes at the Adampur counter, from masala dosa and idli to papdi chaat and rajkachori.",
  "/chaat-dosa/",
);
export default function Page() {
  return (
    <>
      <section className="inner band">
        <p className="kicker">Live counter · Adampur</p>
        <h1>Chaat &amp; Dosa</h1>
        <p>{tip}</p>
        <Ledger />
      </section>
      <Extras />
    </>
  );
}
