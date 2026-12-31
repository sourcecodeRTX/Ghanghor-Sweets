import { Photo } from "@/components/common";
import { Gallery } from "@/components/Counter";
import { Voices, seo } from "@/components/Sections";
import { shop } from "@/data/shop";
export const metadata = seo(
  "Our Adampur story",
  "Learn how milk, desi ghee and the shape of Bhagalpur’s Jardalu mango inspire the sweets at Ghanghor.",
  "/story/",
);
export default function Page() {
  return (
    <>
      <section className="inner band columns">
        <div>
          <p className="kicker" lang="hi">
            {shop.hindi}
          </p>
          <h1>Our Adampur story</h1>
          <p>
            At Ghanghor, milk takes many forms. We turn it into soft chhena for
            malai cups, let it thicken into rabri, and clarify butter slowly for
            the golden ghee in our mithai.
          </p>
          <h3>A little piece of Bhagalpur</h3>
          <p>
            Look closely at the mango sandesh. Its curved tip, tiny leaf and red
            blush borrow their shape and colour from the Jardalu mango that
            marks summer here.
          </p>
          <h3>By evening</h3>
          <p>
            The sound at the counter changes. Dosa batter hits the hot tawa,
            papdi crackles under a spoon, and families stop for chaat on the way
            home.
          </p>
        </div>
        <Photo id="mango-sandesh" />
      </section>
      <section className="columns band silk">
        <Photo id="ghee-jar-story" />
        <div>
          <p className="kicker">Ghee craft</p>
          <h2>From milk to ghee</h2>
          <p>
            As butter warms, the water cooks away and the milk solids turn
            golden. What remains after straining is clear desi ghee, with the
            nutty aroma you taste in a gond laddu.
          </p>
        </div>
      </section>
      <Voices />
      <Gallery />
    </>
  );
}
