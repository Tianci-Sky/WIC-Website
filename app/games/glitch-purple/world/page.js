import Link from 'next/link';

export const metadata = {
  title: '世界觀與背景 World & Lore',
  description: '認識 Glitch Purple 的世界觀骨架、構建基礎與 Content 公開方針。',
};

const foundations = [
  ['01', 'WORLD', '世界與場景', '以多人魔法學院開放世界為核心，逐步建立場景、地點與彼此之間的關係。'],
  ['02', 'STORIES', '故事與背景', '讓世界背景與玩家的探索互相連結，逐步形成值得發現的內容。'],
  ['03', 'DISCOVERY', '探索與發現', '把探索作為理解世界的方式，讓細節與未知成為體驗的一部分。'],
];

export default function GlitchWorldPage() {
  return (
    <div className="glitch-world-page-v04 dark-stars">
      <section className="world-page-hero-v04">
        <div className="world-page-hero-orbit-v04"/><div className="container world-page-hero-inner-v04">
          <Link className="back-link" href="/games/glitch-purple/">← 返回 Glitch Purple</Link>
          <p className="eyebrow"><span className="eyebrow-star">✦</span> GLITCH PURPLE · WORLD & LORE</p>
          <h1>世界觀與背景<br/><em>World & Lore</em></h1>
          <p>一個世界的輪廓，從探索與想像開始。<br/>每一處細節，都將在正式設定中慢慢成形。</p>
          <span className="world-page-index-v04">THE WORLD IS TAKING SHAPE · 001</span>
        </div>
      </section>

      <section className="world-page-introduction-v04 section-pad">
        <div className="container world-page-intro-grid-v04"><div><p className="eyebrow">A WORLD TO DISCOVER</p><h2>先確立方向，<br/><em>再讓細節成形。</em></h2></div><div><p>Glitch Purple 的世界觀圍繞多人魔法學院開放世界建立。場景、故事與遊戲體驗會逐步整合，讓玩家不只是穿越不同地點，也能透過探索認識這個世界。</p><p>世界觀以三章骨架展開——「魔法本質」、「學院歷史」與「學院的象徵」。已確認的方向會隨時整理公開；具體地名、歷史與勢力等未定案內容，會在完成團隊內部設定整理後才正式公開。</p></div></div>
      </section>

      <section className="world-foundations-v04 section-pad"><div className="container"><p className="eyebrow">WORLD BUILDING FOUNDATIONS</p><h2>世界構建的三個基礎</h2><div className="world-foundation-grid-v04">{foundations.map(([number, en, title, text]) => <article key={number}><span>{number}</span><p>{en}</p><h3>{title}</h3><div/><p>{text}</p></article>)}</div></div></section>

      <section className="gp-section gp-section-soft"><div className="container"><p className="eyebrow">LORE SKELETON</p><h2 className="gp-section-title">世界觀<span>三章。</span></h2><p className="gp-section-lead">以下為已確立的世界觀寫作骨架，由世界觀負責人定案；實際內容仍在撰寫中。</p><div className="gp-tile-grid"><article className="gp-tile"><span>01</span><h3>魔法本質</h3><p>這個世界裡，魔力是什麼、從何而來，又如何被人們理解與使用。</p></article><article className="gp-tile"><span>02</span><h3>學院歷史</h3><p>貴族魔法學院的由來、發展，以及它為何是玩家故事的起點。</p></article><article className="gp-tile"><span>03</span><h3>學院的象徵</h3><p>代表學院精神與身分認同的象徵，串連起世界、角色與 Codex。</p></article></div></div></section>

      <section className="world-disclosure-v04"><div className="container world-disclosure-inner-v04"><span className="world-disclosure-star-v04">✧</span><div><p className="eyebrow">CONTENT STATUS</p><h2>設定整理中，<em>敬請期待。</em></h2><p>我們會以正式整理完成的內容作為公開依據，避免讓尚未定案的設定造成混淆。世界知識（Codex）首發預計 20 條，將隨上課與探索逐步解鎖。後續更新會透過 News & Updates 公布。</p><Link className="button button-primary" href="/games/glitch-purple/features/">查看遊戲特色 <span>↗</span></Link></div></div></section>

      <section className="world-page-footer-v04"><div className="container"><Link href="/games/glitch-purple/">← 返回 Glitch Purple 專頁</Link><span>WISH CONTRACT · WIC</span></div></section>
    </div>
  );
}
