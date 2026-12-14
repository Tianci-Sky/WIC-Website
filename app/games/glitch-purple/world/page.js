import Link from 'next/link';

export const metadata = {
  title: '世界觀與背景 World & Lore',
  description: '認識 Glitch Purple 的世界觀骨架、構建基礎與 Content 公開方針。',
};

const foundations = [
  ['01', 'ERA & SOCIETY', '時代與社會', '世界參考十八至十九世紀的時代氛圍，是一個與現實生活相似、卻同時存在魔法與異能的架空世界。'],
  ['02', 'MAGIC & POWER', '魔法與異能', '魔法與異能確實存在，但兩者是不同的力量。它們如何被理解、限制與運用，以原作設定為準。'],
  ['03', 'FREE LIFE', '自由生活', '核心體驗是魔法世界中的自由生活：玩家在世界規則內選擇自己的生活方式，而非沿著固定主線前進。'],
];

const principles = [
  ['01', '玩家是普通學生', '玩家是世界中生活的普通人／普通學生，不是既有故事的主角；每個人都能建立自己的身份與背景。'],
  ['02', '同一世界，獨立故事', '遊戲與小說共享同一個世界與時間線，但 Glitch Purple 有自己的獨立劇情與角色，不重演既有主線。'],
  ['03', '正史不被改寫', '已確立的歷史事件與角色命運不會被玩家改寫；玩家的個人故事可以獨立發展。'],
  ['04', '持續累積的成長', '完成十二年教育是玩家的長期目標之一，成長、收藏與探索逐步累積，陪伴玩家在世界中生活。'],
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
        <div className="container world-page-intro-grid-v04"><div><p className="eyebrow">A WORLD TO DISCOVER</p><h2>先確立方向，<br/><em>再讓細節成形。</em></h2></div><div><p>Glitch Purple 的世界是一個與現實生活相似、同時存在魔法與異能的架空世界，整體時代氛圍落在十八至十九世紀。玩家在這樣的世界裡生活、求學、探索，逐漸寫下屬於自己的故事。</p><p>我們先公開已確立的世界方向，讓大家理解這個世界的基礎；具體地名、歷史事件、角色與魔法規則等細節，仍在整理與定案中，會在正式確認後才逐步公開。</p></div></div>
      </section>

      <section className="world-foundations-v04 section-pad"><div className="container"><p className="eyebrow">WORLD BUILDING FOUNDATIONS</p><h2>世界構建的三個基礎</h2><div className="world-foundation-grid-v04">{foundations.map(([number, en, title, text]) => <article key={number}><span>{number}</span><p>{en}</p><h3>{title}</h3><div/><p>{text}</p></article>)}</div></div></section>

      <section className="world-principles-v04 section-pad"><div className="container"><p className="eyebrow">HOW THE WORLD WORKS</p><h2>這個世界的<em>基本法則。</em></h2><div className="world-principles-grid-v04">{principles.map(([number, title, text]) => <article key={number}><span>{number}</span><div><b>{title}</b><p>{text}</p></div></article>)}</div></div></section>

      <section className="gp-section gp-section-soft"><div className="container"><p className="eyebrow">LORE SKELETON</p><h2 className="gp-section-title">世界觀<span>三章。</span></h2><p className="gp-section-lead">以下為已確立的世界觀寫作骨架，由世界觀負責人定案；實際內容仍在撰寫中。</p><div className="gp-tile-grid"><article className="gp-tile"><span>01</span><h3>魔法本質</h3><p>這個世界裡，魔力是什麼、從何而來，又如何被人們理解與使用。</p></article><article className="gp-tile"><span>02</span><h3>學院歷史</h3><p>貴族魔法學院的由來、發展，以及它為何是玩家故事的起點。</p></article><article className="gp-tile"><span>03</span><h3>學院的象徵</h3><p>代表學院精神與身分認同的象徵，串連起世界、角色與 Codex。</p></article></div></div></section>

      <section className="world-disclosure-v04"><div className="container world-disclosure-inner-v04"><span className="world-disclosure-star-v04">✧</span><div><p className="eyebrow">CONTENT STATUS</p><h2>設定整理中，<em>敬請期待。</em></h2><p>世界觀仍在不斷整理與定案。我們只公開已確立的方向，避免讓尚未確認的細節造成混淆；地名、歷史、角色與魔法規則，將在完成內部設定後才正式公開。世界知識（Codex）首發預計 20 條，將隨上課與探索逐步解鎖。後續更新會透過 News & Updates 公布。</p><Link className="button button-primary" href="/games/glitch-purple/features/">查看遊戲特色 <span>↗</span></Link></div></div></section>

      <section className="world-page-footer-v04"><div className="container"><Link href="/games/glitch-purple/">← 返回 Glitch Purple 專頁</Link><span>WISH CONTRACT · WIC</span></div></section>
    </div>
  );
}
