import { Link, useParams } from "react-router-dom";
import { useSite } from "../SiteContext";

const bodies = {
  "20-years-of-trust": [
    "Meenatchi Cine Costumes and Makeovers opened in 2006 as a walk-in costume house in Chennai. For twenty years the work has been fittings, last-minute school orders, arangetrams and college culturals — not a catalogue on a screen.",
    "From 2026 the same Kolathur shop is offline and digital. You can still come to Door no 50, Plot no 10, Anjugam Nagar 1st Street, TNHB Colony. You can also browse collections, send a WhatsApp enquiry and read this journal before you arrive.",
    "The brand is owned by Uma Rajeshkanna. The number that has always answered is still +91 94445 08128.",
  ],
  "fancy-dress-annual-day": [
    "Every annual-day season, parents walk in asking for a king, a peacock, a freedom fighter or a profession — and they need it in the child’s size, this week.",
    "Bring the school theme, the child’s height and a photo if you have one. We hire character costumes for children and adults, and we alter when the rack size is close but not exact.",
    "WhatsApp the date first if you are coming from across the city. Kolathur fittings are Monday to Saturday, until 7:30 PM.",
  ],
  "hire-bharatanatyam-costume": [
    "A Bharatanatyam hire is more than the dress. Fan pleats, temple jewellery, flowers and ghungroo have to sit together, and they have to survive a rehearsal plus the stage.",
    "Bring a measurement or the dancer. Tell us the date of the arangetram or the cultural. We fit at the shop, pack the set, and take it back after the performance. Cleaning stays with us.",
    "Troupe colour matching is possible when you book early. Custom stitch is the route when hire cannot cover a specific colour or size.",
  ],
  "culturals-and-mythology": [
    "College culturals and temple festivals need a character that reads from the last row: Krishna, a deity, a period look, a cine-dance set.",
    "We keep mythological and themed costumes with accessories so the photograph holds under lights. Share a reference on WhatsApp if the brief is specific — we hire when we have it, and stitch when we do not.",
  ],
};

export default function JournalPost() {
  const { slug } = useParams();
  const { site } = useSite();
  const brand = site?.brand;
  const post = (site?.journal || []).find((p) => p.slug === slug);

  if (!post) {
    return (
      <section className="section">
        <div className="container section-head">
          <h2>Story not found</h2>
          <Link className="btn btn-gold" to="/journal">Back to journal</Link>
        </div>
      </section>
    );
  }

  const paras = bodies[slug] || [post.excerpt];

  return (
    <article className="section">
      <div className="container article">
        <p className="crumb-bar" style={{ padding: 0 }}>
          <Link to="/">Home</Link> / <Link to="/journal">Journal</Link> / <strong>{post.title}</strong>
        </p>
        <p className="kicker">{post.date}</p>
        <h1>{post.title}</h1>
        <img className="article-hero" src={post.image} alt="" />
        {paras.map((p) => (
          <p key={p}>{p}</p>
        ))}
        {brand && (
          <p>
            Read more on the magazine blog:{" "}
            <a href={brand.blog} target="_blank" rel="noreferrer">meenatchicostumes.blogspot.com</a>
          </p>
        )}
        <Link className="btn btn-outline" to="/journal">All journal posts</Link>
      </div>
    </article>
  );
}
