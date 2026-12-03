export default function SectionHeading({ eyebrow, title, note, light = false }) {
  return (
    <div className={`section-heading${light ? ' on-dark' : ''}`}>
      {eyebrow && <p className="eyebrow"><span className="eyebrow-star">✦</span>{eyebrow}</p>}
      <h2>{title}</h2>
      {note && <p>{note}</p>}
    </div>
  );
}
