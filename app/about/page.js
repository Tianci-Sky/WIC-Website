import Link from 'next/link';
import PageIntro from '../../components/PageIntro';
import SectionHeading from '../../components/SectionHeading';

export const metadata = {
  title: '關於我們 About Us',
  description: '認識 Wish Contract（WIC）的創作理念與兩位核心成員。',
};

const principles = [
  { number: '01', title: '想像力', text: '不把創意限制在單一媒介，讓遊戲、視覺、音樂與數位體驗彼此連結。' },
  { number: '02', title: '一致性', text: '讓作品的視覺、內容與互動體驗圍繞清晰的方向發展。' },
  { number: '03', title: '持續實踐', text: '把想法拆解成可討論、可設計、可逐步完成的工作。' },
];

const members = [
  { initials: 'KL', department: '藝術部 · ART DEPARTMENT', name: 'Kelly', role: '藝術部成員',
    text: '負責角色視覺構建、配色方案、線稿繪製及插畫排版，讓每個創作都擁有清晰而獨特的視覺語言。',
    tags: ['Character Visual', 'Color Script', 'Line Art', 'Illustration'] },
];

export default function AboutPage() {
  return (
    <div className="about-page-v04">
      <PageIntro
        eyebrow="ABOUT WISH CONTRACT"
        title={<>關於我們<em>。</em></>}
        lead="從兩位創作者到一個團隊，共同的想像持續生長。不同專長的人聚在一起，把想法變成作品與世界。"
      />

      <section className="about-manifesto section-pad">
        <div className="container manifesto-grid">
          <div className="manifesto-mark-v04">
            <img className="manifesto-logo-v04" src="/logos/wish-contract-secondary-black.png" alt="Wish Contract 黑色輔助標誌" width="900" height="420" />
            <span>WIC · INDEPENDENT CREATIVE STUDIO</span>
            <i aria-hidden="true">✦</i>
          </div>
          <div className="manifesto-copy-v04">
            <p className="eyebrow">OUR PHILOSOPHY</p>
            <h2>每個世界，<br /><em>都始於一個願望。</em></h2>
            <p className="body-copy">Wish Contract（WIC）是一個由兩位核心成員組成的獨立創作團隊。我們希望結合美術設計與技術開發，創造具有完整視覺、互動與敘事感的作品。</p>
            <p className="body-copy">我們重視想法，也重視把想法一步一步實現的過程。無論是遊戲、3D 模型、音樂或數位體驗，都是同一份創作理念的不同表達。</p>
            <div className="manifesto-signature"><span>IMAGINATION, MADE REAL.</span><b>WISH CONTRACT</b></div>
          </div>
        </div>
      </section>

      <section className="about-milestone section-pad">
        <div className="container milestone-grid">
          <figure className="milestone-cert-frame">
            <img src="/certificates/roman-pixel-certificate.webp" alt="NASA 南希·格雷斯·羅曼太空望遠鏡像素認領證書，Wish Contract 認領編號 01501058" loading="lazy" />
          </figure>
          <div className="milestone-copy">
            <p className="eyebrow">A LITTLE PIECE OF THE UNIVERSE</p>
            <h2>來自太空的<em>一個像素。</em></h2>
            <p className="body-copy">Wish Contract 正式認領了 NASA 南希·格雷斯·羅曼太空望遠鏡首批影像中的一顆像素——編號 01501058。它很小，卻承載著一整幅更大的圖景：一束由 NASA 捕捉的光，如今交到我們手上。</p>
            <p className="body-copy">無論落在畫面的哪個位置，它都讓整幅圖像更加完整，也提醒我們：再小的想像，都是宇宙的一部分。</p>
            <Link className="text-link" href="/news/roman-space-telescope-pixel/">閱讀這則消息 <span>→</span></Link>
          </div>
        </div>
      </section>

      <section className="team-section section-pad">
        <div className="container">
          <SectionHeading eyebrow="THE PEOPLE BEHIND THE IDEAS" title="核心成員" note="兩位聯合創始人分別領導技術部與藝術部；重要決定與整體方向由兩人共同推進。" />
          <div className="team-grid team-grid-v04">
            <article className="team-card team-lilac">
              <div className="team-card-topline"><span>CO-FOUNDER · 藝術部長</span><span className="team-card-spark">✧</span></div>
              <div className="team-monogram">SF<span>✦</span></div>
              <p className="eyebrow">ART DEPARTMENT · HEAD</p>
              <h3>Season Frost</h3>
              <p className="team-role">聯合創始人 · 藝術部長</p>
              <p>負責美術設計、視覺畫面、3D 建模、角色設計及世界觀構建，帶領藝術部讓作品擁有鮮明而一致的視覺語言。</p>
              <div className="skill-tags"><span>Visual Design</span><span>3D Modeling</span><span>Worldbuilding</span></div>
              <div className="team-card-index">01</div>
            </article>
            <article className="team-card team-blue">
              <div className="team-card-topline"><span>CO-FOUNDER · 技術部長</span><span className="team-card-spark">✧</span></div>
              <div className="team-monogram">ST<span>✦</span></div>
              <p className="eyebrow">TECHNOLOGY DEPARTMENT · HEAD</p>
              <h3>Sky Tianci</h3>
              <p className="team-role">聯合創始人 · 技術部長</p>
              <p>負責程式編寫、UI 設計、互動系統及官方網站，帶領技術部把創作構想整理成可運作、可使用的數位體驗。</p>
              <div className="skill-tags"><span>Programming</span><span>UI Design</span><span>Web Development</span></div>
              <div className="team-card-index">02</div>
            </article>
          </div>
          <div className="shared-work shared-work-v04"><span>✦</span><div><b>共同創作與協作</b><p>工作室規劃、遊戲設計、音樂創作、編排及整體方向，由兩位聯合創始人共同討論與推進，各部門分工協作。</p></div><small>SHARED CREATIVE DIRECTION</small></div>
          <div className="team-others">
            <p className="eyebrow">ART DEPARTMENT MEMBERS</p>
            <h3>藝術部成員</h3>
            <div className="team-others-grid">
              {members.map((m) => (
                <article className="team-member-card" key={m.name}>
                  <div className="team-member-top"><span className="team-member-avatar">{m.initials}</span><span className="team-member-dept">{m.department}</span></div>
                  <h4>{m.name}</h4>
                  <p className="team-member-role">{m.role}</p>
                  <p className="team-member-text">{m.text}</p>
                  <div className="skill-tags">{m.tags.map((t) => <span key={t}>{t}</span>)}</div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="about-values section-pad">
        <div className="container values-grid values-grid-v04">
          <div><p className="eyebrow">WHAT MATTERS TO US</p><h2>保持好奇，<br /><em>持續創造。</em></h2><p className="body-copy">我們希望建立的，不只是一個展示作品的地方，也是一個能讓不同創作形式持續生長的空間。</p><Link className="text-link" href="/creative/">探索創作領域 <span>→</span></Link></div>
          <div className="values-list">{principles.map((item) => <div className="value-item-v04" key={item.number}><span>{item.number}</span><div><b>{item.title}</b><p>{item.text}</p></div></div>)}</div>
        </div>
      </section>

      <section className="about-collaboration-v04">
        <div className="container about-collaboration-inner">
          <div><p className="eyebrow">TWO MINDS · ONE CREATIVE VISION</p><h2>不同專長，<br /><em>共同完成想像。</em></h2></div>
          <div className="collaboration-orbit" aria-label="Season Frost 與 Sky Tianci 共同協作"><span>SEASON FROST</span><b>✦</b><span>SKY TIANCI</span><i>WIC</i></div>
        </div>
      </section>
    </div>
  );
}
