import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { mapEmbed, waLink } from "../api";
import EnquiryForm from "../components/EnquiryForm";
import { useSite } from "../SiteContext";

export default function Home() {
  const { site } = useSite();
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const {
    brand,
    collections = [],
    gallery = [],
    testimonials = [],
    steps = [],
    journal = [],
    occasions = [],
  } = site || {};
  const shopLooks = gallery.slice(0, 8);

  function onSearch(e) {
    e.preventDefault();
    const query = q.trim().toLowerCase();
    const match = collections.find(
      (c) =>
        c.title.toLowerCase().includes(query) ||
        c.kicker.toLowerCase().includes(query) ||
        c.desc.toLowerCase().includes(query)
    );
    if (match) navigate(`/collections/${match.slug}`);
    else navigate("/contact");
  }

  return (
    <>
      <section className="hero hero-rich">
        <div className="hero-media">
          <img src="/images/hero-full.jpg" alt="Full Bharatanatyam costume from Meenatchi Cine Costumes and Makeovers" />
        </div>
        <div className="container hero-content">
          <p className="kicker">Kolathur, Chennai · Since 2006</p>
          <h1>What are you dressing for?</h1>
          <div className="ornament" />
          <p className="lead">
            Dance, fancy dress, cultural and themed costumes — hired, fitted and stitched in one house. 20 years of trust, now online.
          </p>
          <form className="hero-search" onSubmit={onSearch}>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Try Bharatanatyam, annual day, Krishna, custom stitch…"
            />
            <button className="btn btn-gold" type="submit">Search</button>
          </form>
          <div className="chips">
            {(occasions.length ? occasions : []).map((o) => (
              <Link key={o.label} to={o.to}>{o.label}</Link>
            ))}
          </div>
          <div className="hero-actions">
            <Link className="btn btn-gold" to="/collections">Shop the collections</Link>
            {brand && (
              <a className="btn btn-ghost" href={waLink(brand.whatsapp)} target="_blank" rel="noreferrer">
                WhatsApp the shop
              </a>
            )}
          </div>
        </div>
      </section>

      <div className="trust-strip">
        <div className="container">
          <div><strong>{brand?.rating || 4.9} ★</strong><span>{(brand?.reviews || 1902).toLocaleString("en-IN")} Google reviews</span></div>
          <div><strong>2006–2026</strong><span>20 years of trust</span></div>
          <div><strong>Closes 7:30 PM</strong><span>Mon–Sat · Kolathur</span></div>
          <div><strong>@{brand?.instagramHandle || "meenatchicinecostumes"}</strong><span>Follow on Instagram</span></div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="kicker">Shop the collections</p>
            <h2>Six houses of costume, one address</h2>
            <div className="gold-rule" />
            <p>Full costumes you can hire, fit and take to stage — not cropped jewellery shots.</p>
          </div>
          <div className="arch-grid">
            {collections.map((c) => (
              <Link key={c.slug} className="arch-card" to={`/collections/${c.slug}`}>
                <div className="arch">
                  <img src={c.image} alt={c.title} />
                </div>
                <h3>{c.title}</h3>
                <p>{c.kicker}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section shop-mosaic">
        <div className="container">
          <div className="section-head">
            <p className="kicker">From the Kolathur shop</p>
            <h2>Looks customers already wear</h2>
            <div className="gold-rule" />
            <p>
              The same house you will find on Google as Meenatchi Cine Costumes and Makeovers — 4.9 stars from {brand?.reviews?.toLocaleString("en-IN") || "1,902"} reviews.
            </p>
          </div>
          <div className="looks-grid">
            {shopLooks.map((g, i) => (
              <Link key={g.src} to="/gallery" className={i === 0 ? "wide" : ""}>
                <img src={g.src} alt={g.caption} />
                <span>{g.caption}</span>
              </Link>
            ))}
          </div>
          <p style={{ textAlign: "center", marginTop: 28 }}>
            <Link className="btn btn-outline" to="/gallery">Open the full gallery</Link>
            {brand && (
              <a className="btn btn-gold" style={{ marginLeft: 10 }} href={brand.mapsShare} target="_blank" rel="noreferrer">
                Google listing
              </a>
            )}
          </p>
        </div>
      </section>

      <section className="section legacy">
        <div className="container proof-grid">
          <div className="google-card">
            <p className="kicker">Google</p>
            <h2>{brand?.rating || 4.9} ★</h2>
            <p className="stars">★★★★★</p>
            <p>
              {(brand?.reviews || 1902).toLocaleString("en-IN")} reviews for Meenatchi Cine Costumes and Makeovers, Kolathur.
              People come for quality costumes, unique designs and last-minute help.
            </p>
            {brand && (
              <a className="btn btn-gold" href={brand.mapsShare} target="_blank" rel="noreferrer">
                Read Google reviews
              </a>
            )}
          </div>
          <div className="quotes">
            {testimonials.slice(0, 3).map((t) => (
              <blockquote className="quote" key={t.name}>
                <div className="stars">★★★★★</div>
                <p>“{t.quote}”</p>
                <cite>{t.name} · {t.place}</cite>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="kicker">How it works</p>
            <h2>Hire, fit, perform, return</h2>
            <div className="gold-rule" />
          </div>
          <div className="steps">
            {steps.map((s) => (
              <article className="step" key={s.num}>
                <div className="num">{s.num}</div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section journal-band">
        <div className="container">
          <div className="section-head">
            <p className="kicker">Journal</p>
            <h2>From the Meenatchi Cine Costumes magazine</h2>
            <div className="gold-rule" />
            <p>
              Stories from the shop — also on{" "}
              <a href={brand?.blog} target="_blank" rel="noreferrer">meenatchicostumes.blogspot.com</a>.
            </p>
          </div>
          <div className="journal-grid">
            {journal.map((post) => (
              <Link key={post.slug} className="journal-card" to={`/journal/${post.slug}`}>
                <img src={post.image} alt="" />
                <div>
                  <small>{post.date}</small>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
          <p style={{ textAlign: "center", marginTop: 28 }}>
            <Link className="btn btn-outline" to="/journal">All journal posts</Link>
            {brand && (
              <a className="btn btn-gold" style={{ marginLeft: 10 }} href={brand.blog} target="_blank" rel="noreferrer">
                Open the blog
              </a>
            )}
          </p>
        </div>
      </section>

      <section className="section insta-band">
        <div className="container">
          <div className="section-head">
            <p className="kicker">Instagram</p>
            <h2>@{brand?.instagramHandle || "meenatchicinecostumes"}</h2>
            <div className="gold-rule" />
          </div>
          <div className="insta-row">
            {gallery.slice(0, 6).map((g) => (
              <a key={g.src} href={brand?.instagram} target="_blank" rel="noreferrer">
                <img src={g.src} alt="" />
              </a>
            ))}
          </div>
          {brand && (
            <p style={{ textAlign: "center", marginTop: 22 }}>
              <a className="btn btn-gold" href={brand.instagram} target="_blank" rel="noreferrer">
                Follow on Instagram
              </a>
            </p>
          )}
        </div>
      </section>

      <section className="section">
        <div className="container visit-grid">
          <div>
            <p className="kicker">Visit &amp; enquire</p>
            <h2>Door no 50, Anjugam Nagar, Kolathur</h2>
            <p>Walk in for a fitting, or send the event details — we reply on WhatsApp.</p>
            {brand && (
              <ul className="info-list">
                <li><strong>Address</strong>{brand.address}</li>
                <li><strong>Phone</strong><a href={`tel:${brand.phoneTel}`}>{brand.phone}</a></li>
                <li><strong>Hours</strong>{brand.hours}. {brand.hoursNote}</li>
                <li><strong>Owner</strong>{brand.owner}</li>
                <li>
                  <strong>Instagram</strong>
                  <a href={brand.instagram} target="_blank" rel="noreferrer">@{brand.instagramHandle}</a>
                </li>
              </ul>
            )}
            <EnquiryForm />
          </div>
          <div className="map-wrap">
            {brand && (
              <iframe
                title="Meenatchi Cine Costumes and Makeovers on Google Maps"
                src={mapEmbed(brand.mapQuery)}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            )}
          </div>
        </div>
      </section>
    </>
  );
}
