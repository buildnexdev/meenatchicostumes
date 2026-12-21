import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchCollection, waLink } from "../api";
import { useSite } from "../SiteContext";

export default function CollectionDetail() {
  const { slug } = useParams();
  const { site } = useSite();
  const [item, setItem] = useState(null);
  const [active, setActive] = useState("");
  const [error, setError] = useState("");
  const brand = site?.brand;
  const others = (site?.collections || []).filter((c) => c.slug !== slug);

  useEffect(() => {
    setItem(null);
    setError("");
    window.scrollTo(0, 0);
    fetchCollection(slug)
      .then((data) => {
        setItem(data);
        setActive(data.looks?.[0] || data.image);
      })
      .catch((e) => setError(e.message));
  }, [slug]);

  if (error) {
    return (
      <section className="section">
        <div className="container section-head">
          <h2>Collection not found</h2>
          <p>{error}</p>
          <Link className="btn btn-gold" to="/collections">All collections</Link>
        </div>
      </section>
    );
  }

  if (!item) {
    return (
      <section className="section">
        <div className="container section-head"><p>Loading collection…</p></div>
      </section>
    );
  }

  const looks = item.looks?.length ? item.looks : [item.image];

  return (
    <>
      <section className="crumb-bar">
        <div className="container">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/collections">Collections</Link>
          <span>/</span>
          <strong>{item.title}</strong>
        </div>
      </section>

      <section className="section product-section">
        <div className="container product-grid">
          <div>
            <div className="product-stage">
              <img src={active} alt={item.title} />
            </div>
            <div className="thumbs">
              {looks.map((src) => (
                <button
                  key={src}
                  type="button"
                  className={active === src ? "is-active" : ""}
                  onClick={() => setActive(src)}
                >
                  <img src={src} alt="" />
                </button>
              ))}
            </div>
          </div>
          <div className="product-copy">
            <p className="kicker">{item.kicker}</p>
            <h1>{item.title}</h1>
            <p className="lead-plain">{item.desc}</p>
            <p>{item.story}</p>
            <ul className="checklist">
              {item.items.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <div className="hero-actions">
              <Link className="btn btn-gold" to="/contact">Enquire &amp; order</Link>
              {brand && (
                <a
                  className="btn btn-whatsapp"
                  href={waLink(brand.whatsapp, `Hello Meenatchi Cine Costumes and Makeovers, I am looking for ${item.title}.`)}
                  target="_blank"
                  rel="noreferrer"
                >
                  WhatsApp this collection
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {others.length > 0 && (
        <section className="section legacy">
          <div className="container">
            <div className="section-head">
              <p className="kicker">More from the house</p>
              <h2>Other collections</h2>
              <div className="gold-rule" />
            </div>
            <div className="arch-grid">
              {others.map((c) => (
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
      )}
    </>
  );
}
