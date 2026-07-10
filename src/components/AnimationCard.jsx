export default function AnimationCard({ number, title, description, wide, children }) {
  return (
    <article className={`card${wide ? " card-wide" : ""}`} data-card={number}>
      <h2>
        <small>Animação {number}</small>
        {title}
      </h2>
      <p>{description}</p>
      {children}
    </article>
  );
}
