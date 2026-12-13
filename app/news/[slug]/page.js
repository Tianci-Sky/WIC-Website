import Link from 'next/link';
import { notFound } from 'next/navigation';
import { newsItems } from '../data';

export const dynamicParams = false;

export function generateStaticParams() {
  return newsItems.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const item = newsItems.find((entry) => entry.slug === slug);
  return { title: item ? item.title : '新聞更新' };
}

export default async function NewsArticlePage({ params }) {
  const { slug } = await params;
  const item = newsItems.find((entry) => entry.slug === slug);
  if (!item) notFound();

  const currentIndex = newsItems.findIndex((entry) => entry.slug === slug);
  const previous = currentIndex > 0 ? newsItems[currentIndex - 1] : null;
  const next = currentIndex < newsItems.length - 1 ? newsItems[currentIndex + 1] : null;

  return (
    <article className="news-detail-page news-detail-page-v04">
      <div className="news-article-masthead-v04"><div className="container"><Link className="back-link" href="/news/">← 返回新聞列表</Link><p className="eyebrow">{item.category} <span>·</span> {item.date}</p><h1>{item.title}</h1><p className="news-detail-summary">{item.summary}</p><span className="news-article-masthead-mark-v04">WIC · JOURNAL</span></div></div>
      <div className="container news-detail-container news-detail-container-v04">
        <div className="news-detail-body news-detail-body-v04">
          {item.paragraphs.map((paragraph, index) => (
            <p key={paragraph}>
              {paragraph}
              {item.image && index === 0 && (
                <figure className="news-detail-figure">
                  <img src={item.image.src} alt={item.image.alt} loading="lazy" />
                  <figcaption>{item.image.caption}</figcaption>
                </figure>
              )}
            </p>
          ))}
        </div>
        <div className="news-article-end-v04"><span>✦</span><p>WISH CONTRACT · IMAGINATION, MADE REAL.</p></div>
        <div className="news-article-navigation-v04"><Link href="/news/">← 所有消息</Link><div>{previous ? <Link href={`/news/${previous.slug}/`}>較早消息 <span>↗</span></Link> : <span/>}{next ? <Link href={`/news/${next.slug}/`}>較新消息 <span>↗</span></Link> : <span/>}</div></div>
      </div>
    </article>
  );
}
