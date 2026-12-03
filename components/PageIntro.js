export default function PageIntro({ eyebrow, title, lead, tone = 'light' }) {
  return (
    <section className={`page-intro ${tone}`}>
      <div className="container intro-inner">
        <p className="eyebrow"><span className="eyebrow-star">✦</span>{eyebrow}</p>
        <h1>{title}</h1>
        <p className="intro-lead">{lead}</p>
      </div>
    </section>
  );
}
