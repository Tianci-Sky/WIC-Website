import Link from 'next/link';
import PageIntro from '../../components/PageIntro';
import { newsItems } from './data';

export const metadata = {
  title: '新聞與更新 News & Updates',
  description: 'Wish Contract 工作室公告、網站更新與創作消息。',
};

export default function NewsPage() {
  const [featured, ...archive] = [...newsItems].reverse();

  return (
    <div className="news-page-v04">
      <PageIntro
        eyebrow="WISH CONTRACT · JOURNAL"
        title={<>新聞與更新<em>。</em></>}
        lead="工作室的每個階段、每一次新嘗試，都值得被好好記錄。"
      />

      <section className="news-feature-section-v04 section-pad">
        <div className="container">
          <div className="news-section-kicker-v04">
            <span>THE LATEST</span><i /><span>最新消息</span>
          </div>

          {featured ? (
            <Link className="news-feature-card-v04" href={`/news/${featured.slug}/`}>
              <div className="news-feature-art-v04">
                <span>WIC</span><b>✦</b><i>NEWS<br />&amp; NOTES</i>
              </div>
              <div className="news-feature-copy-v04">
                <div className="news-meta-v04">
                  <time>{featured.date}</time>
                  <span>{featured.category}</span>
                </div>
                <h2>{featured.title}</h2>
                <p>{featured.summary}</p>
                <span className="news-read-link-v04">
                  閱讀最新消息 <b>↗</b>
                </span>
              </div>
            </Link>
          ) : (
            <p>目前尚未發布消息，請稍後再回來查看。</p>
          )}
        </div>
      </section>

      <section className="news-archive-v04 section-pad">
        <div className="container news-archive-grid-v04">
          <aside>
            <p className="eyebrow">THE JOURNAL</p>
            <h2>每一步，<br /><em>都留下紀錄。</em></h2>
            <p>
              這裡整理 Wish Contract 的工作室公告與作品相關更新。
              新消息會依發布時間逐步收錄。
            </p>
            <div className="news-archive-count-v04">
              <b>{String(newsItems.length).padStart(2, '0')}</b>
              <span>NEWS ENTRIES</span>
            </div>
          </aside>

          <div className="news-archive-list-v04">
            {archive.map((item, index) => (
              <Link
                className="news-archive-row-v04"
                href={`/news/${item.slug}/`}
                key={item.slug}
              >
                <span className="news-archive-index-v04">
                  {String(archive.length - index).padStart(2, '0')}
                </span>
                <div>
                  <div className="news-meta-v04">
                    <time>{item.date}</time>
                    <span>{item.category}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                </div>
                <b>↗</b>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="news-bottom-v04">
        <div className="container">
          <p className="eyebrow">STAY CLOSE TO THE JOURNEY</p>
          <h2>下一篇消息，<em>正在路上。</em></h2>
          <p>關注 Wish Contract，了解團隊與作品的最新進展。</p>
          <Link className="text-link" href="/contact/">
            與我們聯絡 <span>→</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
