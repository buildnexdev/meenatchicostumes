import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import { useSite } from "../SiteContext";

export default function Collections() {
  const { site } = useSite();
  const collections = site?.collections || [];

  return (
    <>
      <PageHero
        image="/images/hero-full.jpg"
        kicker="Our collections"
        title="Six ways to dress the occasion"
      />
      <section className="section">
        <div className="container">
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
    </>
  );
}
