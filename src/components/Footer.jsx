import { Link } from "react-router-dom";
import { waLink } from "../api";
import { useSite } from "../SiteContext";

export default function Footer() {
  const { site } = useSite();
  const brand = site?.brand;
  const collections = site?.collections || [];

  return (
    <>
      <footer className="site-footer">
        <div className="container footer-grid">
          <div>
            <Link className="brand" to="/" style={{ marginBottom: 16 }}>
              <img src="/images/logo-emblem.jpg" alt="" width="54" height="54" />
              <span className="brand-name" style={{ color: "#f4e4b3" }}>
                {brand?.shortName || "Meenatchi Cine Costumes"}
                <span className="brand-tag" style={{ color: "#e8c872" }}>
                  {brand?.tagline || "and Makeovers"}
                </span>
              </span>
            </Link>
            <p>
              A trusted offline costume house in Kolathur, Chennai — dressing stages, schools and festivals since 2006. From 2026, the same house lives online.
            </p>
            {brand && <p>Owner: {brand.owner}</p>}
          </div>
          <div>
            <h4>Collections</h4>
            <ul>
              {collections.map((c) => (
                <li key={c.slug}>
                  <Link to={`/collections/${c.slug}`}>{c.title}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Visit</h4>
            <ul>
              <li><Link to="/about">Our legacy</Link></li>
              <li><Link to="/gallery">Gallery</Link></li>
              <li><Link to="/journal">Journal</Link></li>
              <li><Link to="/contact">Enquiries &amp; orders</Link></li>
              {brand && (
                <>
                  <li>
                    <a href={brand.blog} target="_blank" rel="noreferrer">Blog magazine</a>
                  </li>
                  <li>
                    <a href={brand.instagram} target="_blank" rel="noreferrer">Instagram</a>
                  </li>
                  <li>
                    <a href={brand.mapsShare} target="_blank" rel="noreferrer">Google listing · {brand.rating} ★</a>
                  </li>
                </>
              )}
            </ul>
          </div>
          <div>
            <h4>Talk to us</h4>
            {brand && (
              <ul>
                <li><a href={`tel:${brand.phoneTel}`}>{brand.phone}</a></li>
                <li>
                  <a href={waLink(brand.whatsapp)} target="_blank" rel="noreferrer">WhatsApp enquiry</a>
                </li>
                <li>{brand.address}</li>
                <li>{brand.hours}</li>
              </ul>
            )}
          </div>
        </div>
        <div className="container legal">
          <span>© {new Date().getFullYear()} Meenatchi Cine Costumes and Makeovers. All rights reserved.</span>
          <span>Kolathur · Chennai · Tamil Nadu</span>
        </div>
      </footer>
      {brand && (
        <a className="wa-float" href={waLink(brand.whatsapp)} target="_blank" rel="noreferrer" aria-label="WhatsApp">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M20.5 3.5A11 11 0 0 0 2.1 17.2L1 23l5.9-1.1A11 11 0 0 0 21 12a10.9 10.9 0 0 0-.5-8.5zM12 20.2a9.1 9.1 0 0 1-4.7-1.3l-.3-.2-3.5.7.7-3.4-.2-.3A9.2 9.2 0 1 1 12 20.2zm5.3-6.9c-.3-.1-1.7-.8-2-.9s-.5-.2-.7.1-.8.9-1 1.1-.4.2-.7.1a7.5 7.5 0 0 1-2.2-1.4 8.3 8.3 0 0 1-1.5-1.9c-.2-.3 0-.5.1-.6l.5-.6c.1-.2.1-.3 0-.5l-.9-2.1c-.2-.5-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4s-1 1-1 2.4 1 2.8 1.2 3 .2.3 2 3.1a13.7 13.7 0 0 0 4 2.4c.5.2 1 .2 1.3.1.4-.1 1.7-.7 2-1.4s.3-1.2.2-1.4-.3-.2-.6-.3z" />
          </svg>
        </a>
      )}
    </>
  );
}
