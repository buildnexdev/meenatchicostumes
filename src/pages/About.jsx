import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import { useSite } from "../SiteContext";

export default function About() {
  const { site } = useSite();
  const { brand, timeline = [] } = site || {};

  return (
    <>
      <PageHero
        image="/images/about-heritage.jpg"
        kicker="About us"
        title="20 years of offline experience"
      >
        <p className="lead" style={{ color: "#f4e4b3", fontFamily: "var(--font-serif)", fontSize: "1.4rem" }}>
          2006–2026: a trusted name in South Indian costumes.
        </p>
      </PageHero>

      <section className="section">
        <div className="container detail-grid">
          <div className="media-frame">
            <img src="/images/cat-rentals.jpg" alt="Costume racks at Meenatchi Cine Costumes and Makeovers" />
          </div>
          <div>
            <p className="kicker">The house</p>
            <h2>South Indian costume specialists, still in Kolathur</h2>
            <p>
              Meenatchi Cine Costumes and Makeovers began as a walk-in costume house — the kind of shop parents, dance teachers and college teams already knew by phone number. For twenty years the work has been the same: find the right look, make it fit, send people on stage with confidence.
            </p>
            <p>
              From 2026 the house is both offline and digital. You can still come to Anjugam Nagar, TNHB Colony. You can also browse collections, send a WhatsApp enquiry and plan a rental or a custom stitch before you arrive.
            </p>
            {brand && (
              <p>
                The brand is owned by <strong>{brand.owner}</strong>. The number that has always answered is still the number: <a href={`tel:${brand.phoneTel}`}>{brand.phone}</a>.
              </p>
            )}
            <Link className="btn btn-gold" to="/contact">Enquiries &amp; orders</Link>
          </div>
        </div>
      </section>

      <section className="section legacy">
        <div className="container split-grid">
          <div>
            <p className="kicker">Our legacy</p>
            <h2>2006–2026: 20 years of trust</h2>
            <ul className="timeline">
              {timeline.map((t) => (
                <li key={t.year}>
                  <strong>{t.year}</strong>
                  {t.title} — {t.text}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="kicker">What we stand for</p>
            <ul className="checklist">
              <li>Costumes kept clean, sized and ready to leave the shop</li>
              <li>Help with last-minute school and festival orders</li>
              <li>Classical dance looks that hold under stage lights</li>
              <li>Custom stitching when hire is not enough</li>
              <li>A Kolathur address you can actually visit</li>
            </ul>
            <div className="media-frame" style={{ minHeight: 280 }}>
              <img src="/images/cat-custom.jpg" alt="Custom costume stitching" style={{ minHeight: 280 }} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
