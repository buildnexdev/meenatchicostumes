import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { waLink } from "../api";
import { useSite } from "../SiteContext";

export default function Header() {
  const { site } = useSite();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [subOpen, setSubOpen] = useState(false);
  const brand = site?.brand;
  const collections = site?.collections || [];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("nav-open", open);
    return () => document.body.classList.remove("nav-open");
  }, [open]);

  const close = () => {
    setOpen(false);
    setSubOpen(false);
  };

  return (
    <>
      <div className="topbar">
        <div className="container">
          <span>
            {brand ? `${brand.rating} ★ · ${brand.reviews.toLocaleString("en-IN")} Google reviews` : "4.9 ★ Google reviews"}
            {" · "}A trusted name in South Indian costumes
          </span>
          <span className="hide-sm">
            {brand && <a href={`tel:${brand.phoneTel}`}>{brand.phone}</a>}
            {" · "}Kolathur, Chennai
          </span>
        </div>
      </div>
      <header className={`site-header${scrolled ? " is-scrolled" : ""}${subOpen ? " mega-open" : ""}`}>
        <div className="container header-inner">
          <Link className="brand" to="/" onClick={close}>
            <img src="/images/logo-emblem.jpg" alt="Meenatchi Cine Costumes and Makeovers emblem" />
            <span className="brand-name">
              {brand?.shortName || "Meenatchi Cine Costumes"}
              <span className="brand-tag">{brand?.tagline || "and Makeovers"}</span>
            </span>
          </Link>
          <button
            className="nav-toggle"
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span /><span /><span />
          </button>
          <nav className={`primary-nav${open ? " is-open" : ""}`}>
            <NavLink to="/" end onClick={close}>Home</NavLink>
            <NavLink to="/about" onClick={close}>About</NavLink>
            <div
              className={`has-sub${subOpen ? " is-open" : ""}`}
              onMouseEnter={() => setSubOpen(true)}
              onMouseLeave={() => setSubOpen(false)}
            >
              <button type="button" onClick={() => setSubOpen((v) => !v)} aria-expanded={subOpen}>
                Collections
              </button>
              <div className="mega-menu">
                <div className="mega-grid">
                  {collections.map((c) => (
                    <Link key={c.slug} className="mega-item" to={`/collections/${c.slug}`} onClick={close}>
                      <img src={c.image} alt="" />
                      <span>
                        <small>{c.kicker}</small>
                        <strong>{c.title}</strong>
                      </span>
                    </Link>
                  ))}
                </div>
                <div className="mega-foot">
                  <Link to="/collections" onClick={close}>View all collections →</Link>
                  <Link to="/gallery" onClick={close}>Gallery</Link>
                  <Link to="/journal" onClick={close}>Journal</Link>
                </div>
              </div>
            </div>
            <NavLink to="/gallery" onClick={close}>Gallery</NavLink>
            <NavLink to="/journal" onClick={close}>Journal</NavLink>
            <NavLink to="/contact" onClick={close}>Contact</NavLink>
          </nav>
          <div className="header-cta">
            {brand && (
              <>
                <a className="btn btn-outline" href={`tel:${brand.phoneTel}`}>Call</a>
                <a className="btn btn-gold" href={waLink(brand.whatsapp)} target="_blank" rel="noreferrer">
                  Enquire
                </a>
              </>
            )}
          </div>
        </div>
      </header>
      <div className="cat-rail">
        <div className="container">
          {collections.map((c) => (
            <Link key={c.slug} to={`/collections/${c.slug}`}>{c.title}</Link>
          ))}
        </div>
      </div>
    </>
  );
}
