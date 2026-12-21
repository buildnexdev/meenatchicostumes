import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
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

  const close = () => {
    setOpen(false);
    setSubOpen(false);
  };

  useEffect(() => {
    document.body.classList.toggle("nav-open", open);
    return () => document.body.classList.remove("nav-open");
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const collectionLinks = collections.map((c) => (
    <Link key={c.slug} to={`/collections/${c.slug}`} onClick={close}>
      {c.title}
    </Link>
  ));

  return (
    <>
      <div className="topbar">
        <div className="container">
          <span className="topbar-full">
            {brand ? `${brand.rating} ★ · ${brand.reviews.toLocaleString("en-IN")} Google reviews` : "4.9 ★ Google reviews"}
            {" · "}A trusted name in South Indian costumes
          </span>
          <span className="topbar-mobile">
            {brand ? `${brand.rating} ★ · ${brand.reviews.toLocaleString("en-IN")} reviews` : "4.9 ★ reviews"}
            {" · "}Kolathur
          </span>
          <span className="hide-sm">
            {brand && <a href={`tel:${brand.phoneTel}`}>{brand.phone}</a>}
            {" · "}Kolathur, Chennai
          </span>
        </div>
      </div>
      <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
        <div className="container header-inner">
          <Link className="brand" to="/" onClick={close}>
            <img src="/images/logo-emblem.jpg" alt="Meenatchi Cine Costumes and Makeovers emblem" />
            <span className="brand-name">
              <span className="brand-long">{brand?.shortName || "Meenatchi Cine Costumes"}</span>
              <span className="brand-short">Meenatchi</span>
              <span className="brand-tag">{brand?.tagline || "and Makeovers"}</span>
            </span>
          </Link>
          <button
            className={`nav-toggle${open ? " is-open" : ""}`}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span /><span /><span />
          </button>
          <nav className="primary-nav">
            <NavLink to="/" end>Home</NavLink>
            <NavLink to="/about">About</NavLink>
            <div
              className="has-sub"
              onMouseEnter={() => setSubOpen(true)}
              onMouseLeave={() => setSubOpen(false)}
            >
              <button type="button">Collections</button>
              <div className={`mega-menu${subOpen ? " is-open" : ""}`}>
                <div className="mega-grid">
                  {collections.map((c) => (
                    <Link key={c.slug} className="mega-item" to={`/collections/${c.slug}`}>
                      <img src={c.image} alt="" />
                      <span>
                        <small>{c.kicker}</small>
                        <strong>{c.title}</strong>
                      </span>
                    </Link>
                  ))}
                </div>
                <div className="mega-foot">
                  <Link to="/collections">View all collections →</Link>
                  <Link to="/gallery">Gallery</Link>
                  <Link to="/journal">Journal</Link>
                </div>
              </div>
            </div>
            <NavLink to="/gallery">Gallery</NavLink>
            <NavLink to="/journal">Journal</NavLink>
            <NavLink to="/contact">Contact</NavLink>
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

      {createPortal(
        <>
          <div className={`mobile-overlay${open ? " is-open" : ""}`} onClick={close} />
          <nav className={`mobile-drawer${open ? " is-open" : ""}`} aria-hidden={!open} aria-label="Mobile">
            <div className="drawer-head">
              <strong>Menu</strong>
              <button type="button" className="drawer-close" onClick={close} aria-label="Close menu">
                Close
              </button>
            </div>
            <NavLink to="/" end onClick={close}>Home</NavLink>
            <NavLink to="/about" onClick={close}>About</NavLink>
            <button
              type="button"
              className={`drawer-sub${subOpen ? " is-open" : ""}`}
              onClick={() => setSubOpen((v) => !v)}
            >
              Collections {subOpen ? "−" : "+"}
            </button>
            <div className={`drawer-list${subOpen ? " is-open" : ""}`}>
              {collectionLinks}
              <Link to="/collections" onClick={close}>View all collections</Link>
            </div>
            <NavLink to="/gallery" onClick={close}>Gallery</NavLink>
            <NavLink to="/journal" onClick={close}>Journal</NavLink>
            <NavLink to="/contact" onClick={close}>Contact</NavLink>
            {brand && (
              <div className="drawer-cta">
                <a className="btn btn-outline" href={`tel:${brand.phoneTel}`}>Call</a>
                <a className="btn btn-gold" href={waLink(brand.whatsapp)} target="_blank" rel="noreferrer">
                  WhatsApp
                </a>
              </div>
            )}
          </nav>
        </>,
        document.body
      )}

      <div className="cat-rail">
        <div className="cat-rail-track">
          {collections.map((c) => (
            <Link key={c.slug} to={`/collections/${c.slug}`}>{c.title}</Link>
          ))}
        </div>
      </div>
    </>
  );
}
