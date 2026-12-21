import { mapEmbed, waLink } from "../api";
import EnquiryForm from "../components/EnquiryForm";
import PageHero from "../components/PageHero";
import { useSite } from "../SiteContext";

export default function Contact() {
  const { site } = useSite();
  const brand = site?.brand;

  return (
    <>
      <PageHero
        image="/images/gallery-jewellery.jpg"
        kicker="Contact us"
        title="Enquiries & orders"
      >
        {brand && (
          <p style={{ color: "#f4e4b3", fontSize: "1.35rem" }}>
            <a href={`tel:${brand.phoneTel}`}>{brand.phone}</a>
          </p>
        )}
      </PageHero>
      <section className="section">
        <div className="container visit-grid">
          <div>
            <p className="kicker">Talk to the shop</p>
            <h2>WhatsApp, call or walk in</h2>
            <p>
              Send the event date, theme and sizes. For hire we confirm availability. For custom work we talk fabric, colour and timeline.
            </p>
            {brand && (
              <ul className="info-list">
                <li><strong>Phone</strong><a href={`tel:${brand.phoneTel}`}>{brand.phone}</a></li>
                <li>
                  <strong>WhatsApp</strong>
                  <a href={waLink(brand.whatsapp)} target="_blank" rel="noreferrer">Start a chat</a>
                </li>
                <li><strong>Studio</strong>{brand.address}</li>
                <li><strong>Hours</strong>{brand.hours}. {brand.hoursNote}</li>
                <li><strong>Owner</strong>{brand.owner}</li>
              </ul>
            )}
            <EnquiryForm />
          </div>
          <div>
            <div className="map-wrap">
              {brand && (
                <iframe
                  title="Meenatchi Cine Costumes and Makeovers map"
                  src={mapEmbed(brand.mapQuery)}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              )}
            </div>
            <p style={{ marginTop: 14 }}>
              {brand && (
                <a className="btn btn-outline" href={brand.mapsShare} target="_blank" rel="noreferrer">
                  Open in Google Maps
                </a>
              )}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
