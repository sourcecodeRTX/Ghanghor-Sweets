import Link from "next/link";
export default function NotFound() {
  return (
    <section className="inner band">
      <p className="kicker">404 · Ghanghor Sweets</p>
      <h1>We couldn’t find that page.</h1>
      <Link className="btn" href="/">
        Back to Adampur
      </Link>
    </section>
  );
}
