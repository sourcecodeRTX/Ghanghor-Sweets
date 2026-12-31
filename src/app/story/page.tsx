import { Photo } from "@/components/common";
import { Gallery } from "@/components/Counter";
import { Voices, seo } from "@/components/Sections";
import { shop } from "@/data/shop";
import { Droplets, Flame, Sparkles, Utensils, Truck } from "lucide-react";

export const metadata = seo(
  "Our Adampur story",
  "Learn how milk, desi ghee and the shape of Bhagalpur’s Jardalu mango inspire the sweets at Ghanghor.",
  "/story/",
);

export default function Page() {
  return (
    <>
      <section className="inner band columns storyTop">
        <div>
          <p className="kicker" lang="hi">
            {shop.hindi}
          </p>
          <h1>Our Adampur story</h1>
          <p>
            At Ghanghor, milk takes many forms. We turn it into soft chhena for
            malai cups, let it thicken into kulhad rabri, and clarify butter
            slowly for the golden desi ghee in our mithai.
          </p>
          <div className="storyMiniCards">
            <div className="storyMiniCard">
              <Utensils size={18} />
              <div>
                <strong>Spacious Dine-In</strong>
                <span>Plenty of comfortable tables to sit and enjoy fresh dishes calmly.</span>
              </div>
            </div>
            <div className="storyMiniCard">
              <Truck size={18} />
              <div>
                <strong>Home Delivery</strong>
                <span>Order mithai, samosa, kachori &amp; gift boxes straight to your door.</span>
              </div>
            </div>
          </div>
          <h3>A little piece of Bhagalpur</h3>
          <p>
            Look closely at the mango sandesh. Its curved tip, tiny leaf and red
            blush borrow their shape and colour from the Jardalu mango that
            marks summer here.
          </p>
          <h3>By evening</h3>
          <p>
            The sound at the counter changes. Dosa batter hits the hot tawa,
            crispy samosa and kachori come out golden, papdi crackles under a
            spoon, and families gather around the tables for chaat and sweets.
          </p>
        </div>
        <Photo id="mango-sandesh" />
      </section>

      <section className="columns band silk storyGhee">
        <Photo id="ghee-jar-story" />
        <div className="storyGheeCopy">
          <p className="kicker">Ghee craft</p>
          <h2>From milk to ghee</h2>
          <p>
            As fresh butter warms slowly, the water cooks away and the milk
            solids turn toasted golden. What remains after careful straining is
            clear, aromatic desi ghee — pure milk fat with the warm nutty aroma
            you taste in our gond laddu, motichoor laddu and barfis.
          </p>
          <div className="storySteps">
            <div className="storyStepRow">
              <span className="storyStepIcon">
                <Droplets size={18} />
              </span>
              <div>
                <strong>1. Slow clarification</strong>
                <p>Gentle, steady heat separates clear golden ghee without rushing or scorching.</p>
              </div>
            </div>
            <div className="storyStepRow">
              <span className="storyStepIcon">
                <Flame size={18} />
              </span>
              <div>
                <strong>2. Cooked fresh in small batches</strong>
                <p>Iron kadhais keep warmth even so sweets stay crisp outside and tender inside.</p>
              </div>
            </div>
            <div className="storyStepRow">
              <span className="storyStepIcon">
                <Sparkles size={18} />
              </span>
              <div>
                <strong>3. Hand-garnished daily</strong>
                <p>Finished cleanly with pistachio, saffron cream, pomegranate or thin silver leaf.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Voices />
      <Gallery />
    </>
  );
}
