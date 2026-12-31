import Hero from "@/components/Hero";
import Pour from "@/components/ghee-pour";
import { Gallery, Worlds } from "@/components/Counter";
import { Signatures, Voices, Visit, seo } from "@/components/Sections";
import { GiftFeature } from "@/components/Gift";
export const metadata = seo(
  "Ghanghor Sweets · Adampur, Bhagalpur",
  "Pure desi ghee mithai, fresh chhena, live chaat and dosa in Adampur, Bhagalpur. Explore the sweets or compose a four-row gift box.",
  "/",
);
export default function Home() {
  return (
    <>
      <Hero />
      <Pour />
      <Signatures />
      <Worlds />
      <GiftFeature />
      <Voices />
      <Gallery />
      <Visit />
    </>
  );
}
