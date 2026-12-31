import { Suspense } from "react";
import { Catalog, Cards } from "@/components/Catalog";
import { sweets } from "@/data/catalog";
import { seo } from "@/components/Sections";
export const metadata = seo(
  "Mithai & Kulhad in Bhagalpur",
  "Find kaju katli, warm gulab jamun, chhena sweets and kulhad rabri in Adampur. Ask for fresh batches by weight.",
  "/mithai/",
);
export default function Page() {
  return (
    <div className="inner band">
      <p className="kicker" lang="hi">
        मिठाई और कुल्हड़
      </p>
      <h1>Mithai &amp; Kulhad</h1>
      <Suspense fallback={<Cards list={sweets} />}>
        <Catalog />
      </Suspense>
    </div>
  );
}
