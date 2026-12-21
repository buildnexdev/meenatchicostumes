import { useMemo, useState } from "react";
import Lightbox from "../components/Lightbox";
import PageHero from "../components/PageHero";
import { useSite } from "../SiteContext";

const filters = [
  { id: "all", label: "All" },
  { id: "dance", label: "Dance" },
  { id: "fancy", label: "Fancy dress" },
  { id: "traditional", label: "Traditional" },
  { id: "themed", label: "Themed" },
  { id: "rentals", label: "Rentals" },
  { id: "custom", label: "Custom" },
];

export default function Gallery() {
  const { site } = useSite();
  const gallery = site?.gallery || [];
  const [filter, setFilter] = useState("all");
  const [active, setActive] = useState(null);

  const items = useMemo(
    () => (filter === "all" ? gallery : gallery.filter((g) => g.cat === filter)),
    [gallery, filter]
  );

  return (
    <>
      <PageHero
        image="/images/gallery-stage.jpg"
        kicker="Gallery"
        title="Our costume collections"
      />
      <section className="section">
        <div className="container">
          <div className="filters">
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                className={filter === f.id ? "is-active" : ""}
                onClick={() => setFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>
          <div className="masonry">
            {items.map((g) => (
              <a
                key={g.src}
                href={g.src}
                onClick={(e) => {
                  e.preventDefault();
                  setActive(g);
                }}
              >
                <img src={g.src} alt={g.caption} />
              </a>
            ))}
          </div>
        </div>
      </section>
      <Lightbox item={active} onClose={() => setActive(null)} />
    </>
  );
}
