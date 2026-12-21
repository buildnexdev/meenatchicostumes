import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import { useSite } from "../SiteContext";

export default function Journal() {
  const { site } = useSite();
  const brand = site?.brand;
  const journal = site?.journal || [];

  return (
    <>
      <PageHero image="/images/about-heritage.jpg" kicker="Journal" title="Meenatchi Cine Costumes magazine">
        <p className="lead">Stories from the Kolathur shop — also on our blog.</p>
        {brand && (
          <p>
            <a className="btn btn-gold" href={brand.blog} target="_blank" rel="noreferrer">
              Open meenatchicostumes.blogspot.com
            </a>
          </p>
        )}
      </PageHero>
      <section className="section">
        <div className="container journal-grid">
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
      </section>
    </>
  );
}
