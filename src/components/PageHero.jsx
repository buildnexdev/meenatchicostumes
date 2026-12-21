export default function PageHero({ image, kicker, title, children }) {
  return (
    <section className="page-hero">
      <img src={image} alt="" />
      <div className="inner">
        {kicker && <p className="kicker">{kicker}</p>}
        <h1>{title}</h1>
        {children}
      </div>
    </section>
  );
}
