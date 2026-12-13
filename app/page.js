import Link from 'next/link';
import SectionHeading from '../components/SectionHeading';
import { newsItems } from './news/data';

const disciplines = [
  ['01', '3D 建模', '從角色到場景，建立可以被探索的空間。', '3D MODELING'],
  ['02', '2D 繪畫', '以色彩、構圖與視覺語言塑造作品氣質。', '2D ILLUSTRATION'],
  ['03', '網站開發', '把創意整理成清晰、可互動的數位體驗。', 'WEB DEVELOPMENT'],
  ['04', '音樂創作', '用旋律與聲音為想像中的世界留下記憶。', 'MUSIC & SOUND'],
  ['05', '遊戲設計', '設計規則、互動與值得投入的遊戲體驗。', 'GAME DESIGN'],
];

export default function HomePage() {
  return (
    <>
      <section className="home-hero light-stars">
        <div className="wic-aurora" aria-hidden="true" />
        <div className="hero-orbit orbit-one" aria-hidden="true" />
        <div className="hero-orbit orbit-two" aria-hidden="true" />
        <div className="container hero-layout">
          <div className="hero-content">
            <p className="eyebrow"><span className="eyebrow-star">✦</span> AN INDEPENDENT CREATIVE STUDIO</p>
            <h1>Dreams are only<br /><em>the beginning.</em></h1>
            <p className="hero-copy">我們相信，每個想像都值得被認真對待。<br />從一個念頭出發，慢慢創造出能被看見、聽見與探索的世界。</p>
            <div className="hero-actions">
              <Link className="button button-primary" href="/games/">探索作品 <span>↗</span></Link>
              <Link className="text-link" href="/about/">認識 Wish Contract <span>→</span></Link>
            </div>
            <div className="hero-caption"><span>✧</span> IMAGINATION, MADE REAL <span className="caption-line" /></div>
          </div>

          <div className="hero-visual" aria-label="Wish Contract 月亮與雲朵品牌標誌">
            <div className="wic-aura wic-aura-a" aria-hidden="true" />
            <div className="wic-aura wic-aura-b" aria-hidden="true" />
            <div className="wic-ray wic-ray-a" aria-hidden="true" />
            <div className="wic-ray wic-ray-b" aria-hidden="true" />
            <div className="wic-specular" aria-hidden="true" />
            <div className="hero-visual-orbit hero-visual-orbit-a" aria-hidden="true" />
            <div className="hero-visual-orbit hero-visual-orbit-b" aria-hidden="true" />
            <div className="hero-visual-glow" aria-hidden="true" />
            <span className="hero-spark hero-spark-a" aria-hidden="true">✦</span>
            <span className="hero-spark hero-spark-b" aria-hidden="true">✧</span>
            <span className="hero-spark hero-spark-c" aria-hidden="true">✦</span>
            <div className="hero-logo-wrap">
              <img src="/logos/wish-contract-primary.png" alt="Wish Contract 月亮與雲朵主標誌" width="1738" height="760" fetchPriority="high" />
            </div>
            <div className="hero-visual-caption"><span>WIC</span><i /> A WORLD OF IMAGINATION</div>
          </div>
        </div>
        <div className="hero-side-note">A SMALL STUDIO · ENDLESS POSSIBILITIES</div>
        <a className="hero-scroll-cue" href="#studio-story" aria-label="向下探索"><span /> SCROLL TO EXPLORE</a>
      </section>

      <section className="home-introduction section-pad" id="studio-story">
        <div className="container intro-grid">
          <div className="intro-emblem-card" aria-label="WIC Wish Contract">
            <div className="wic-aura wic-aura-a" aria-hidden="true" />
            <div className="intro-emblem-orbit" aria-hidden="true" />
            <div className="intro-symbol">WIC<span>✦</span></div>
            <p>IMAGINATION, MADE REAL.</p>
            <small>WISH CONTRACT · EST. 2026</small>
          </div>
          <div className="intro-copy-block">
            <p className="eyebrow">A PLACE FOR IMAGINATION</p>
            <h2>不只是創作，<br /><em>而是創造一個世界。</em></h2>
            <p className="body-copy">Wish Contract（WIC）是由兩位核心成員組成的創作團隊。我們把美術、技術、音樂與遊戲設計放在同一張創作藍圖上，讓不同形式的想法彼此連結。</p>
            <Link className="text-link" href="/about/">了解我們的理念 <span>→</span></Link>
            <div className="studio-facts">
              <div><b>02</b><span>CORE CREATORS</span></div>
              <div><b>05</b><span>CREATIVE FIELDS</span></div>
              <div><b>01</b><span>ORIGINAL GAME IP</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="featured-project section-pad">
        <div className="container">
          <SectionHeading eyebrow="FEATURED PROJECT" title="一個正在展開的世界" note="從探索、角色到世界規則，讓故事逐步成形。" />
          <div className="project-showcase">
            <div className="project-art" aria-label="紫藍色星空主視覺裝飾">
              <div className="wic-ray wic-ray-a" aria-hidden="true" />
              <div className="wic-specular" aria-hidden="true" />
              <div className="project-planet" />
              <div className="project-rings" />
              <span className="project-star star-a">✦</span><span className="project-star star-b">✧</span><span className="project-star star-c">✦</span>
              <div className="project-art-label">WISH CONTRACT ORIGINAL IP<br />A WORLD WAITING TO BE FOUND</div>
              <span className="project-art-index">01</span>
            </div>
            <div className="project-info">
              <p className="eyebrow">GAME PROJECT · 01</p>
              <h3>Glitch<br /><em>Purple</em></h3>
              <p>一款開發中的多人魔法學院開放世界動作 RPG。以許願契約取得異能，冒險、戰鬥與日常在同一個世界裡交會。</p>
              <div className="project-chips"><span>OPEN-WORLD</span><span>FANTASY ACADEMY</span><span>IN DEVELOPMENT</span></div>
              <Link className="button button-dark" href="/games/glitch-purple/">進入作品專頁 <span>↗</span></Link>
            </div>
          </div>
          <div className="project-under-note"><span>01 / IN DEVELOPMENT · ROBLOX PC / MOBILE</span><Link href="/games/">探索所有作品 <span>→</span></Link></div>
        </div>
      </section>

      <section className="disciplines-section section-pad">
        <div className="container">
          <SectionHeading eyebrow="WHAT WE CREATE" title="不同領域，同一份想像" note="我們以跨領域方式工作，讓創意從概念走向完整體驗。" />
          <div className="discipline-grid">
            {disciplines.map(([number, title, desc, en]) => (
              <article className="discipline-card" key={number}>
                <span className="discipline-number">{number}</span><span className="discipline-spark">✧</span>
                <p className="discipline-en">{en}</p><h3>{title}</h3><p>{desc}</p>
              </article>
            ))}
          </div>
          <div className="center-link"><Link className="text-link" href="/creative/">查看創作領域 <span>→</span></Link></div>
        </div>
      </section>

      <section className="home-team-strip">
        <div className="container home-team-inner">
          <div><p className="eyebrow">TWO MINDS · ONE CREATIVE VISION</p><h2>由不同專長，<em>共同完成想像。</em></h2></div>
          <div className="home-team-names">
            <div><span>ART & WORLD DESIGN</span><b>Season Frost</b></div>
            <i aria-hidden="true">✦</i>
            <div><span>TECHNOLOGY & DEVELOPMENT</span><b>Sky Tianci</b></div>
          </div>
          <Link className="text-link" href="/about/">認識核心成員 <span>→</span></Link>
        </div>
      </section>

      <section className="home-news section-pad">
        <div className="container news-preview-wrap">
          <div><SectionHeading eyebrow="LATEST NOTES" title="工作室消息" note="記錄每一步，也分享每一次新的開始。" /></div>
          <div className="news-preview-list">
            {[...newsItems].reverse().slice(0, 3).map((item) => (
              <Link href={`/news/${item.slug}/`} key={item.slug}><time>{item.date}</time><span>{item.title}</span><b>↗</b></Link>
            ))}
            <Link className="all-news-link" href="/news/">所有消息 <span>→</span></Link>
          </div>
        </div>
      </section>

      <section className="home-cta">
        <div className="cta-orbit" aria-hidden="true" />
        <div className="container cta-inner">
          <span className="cta-star">✧</span>
          <p className="eyebrow">THE NEXT CHAPTER STARTS HERE</p>
          <h2>想像，還有更多可能。</h2>
          <p className="cta-copy">每一個願望，都可以成為創作的起點。</p>
          <Link className="button button-light" href="/contact/">與我們聯絡 <span>↗</span></Link>
        </div>
      </section>
    </>
  );
}
