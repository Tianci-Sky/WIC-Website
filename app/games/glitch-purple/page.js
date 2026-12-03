import Link from 'next/link';

export const metadata = {
  title: 'Glitch Purple',
  description: 'Glitch Purple 是 Wish Contract 的原創多人開放世界遊戲企劃。',
};

const experience = [
  ['01', 'EXPLORE', '探索', '以開放世界為起點，讓玩家自由認識場景、地點與其中的細節。'],
  ['02', 'FIGHT', '戰鬥', '透過戰鬥與能力系統，延伸探索過程中的挑戰與選擇。'],
  ['03', 'LIVE', '日常', '讓生活、交流與日常活動成為遊戲體驗的一部分。'],
];

export default function GlitchPurplePage() {
  return (
    <div className="glitch-page glitch-page-v04 dark-stars">
      <section className="glitch-hero glitch-hero-v04">
        <div className="glitch-hero-glow"/><div className="glitch-hero-planet"/><div className="glitch-hero-ring"/>
        <div className="container glitch-hero-content">
          <p className="eyebrow"><span className="eyebrow-star">✦</span> WISH CONTRACT PRESENTS · ORIGINAL IP</p>
          <h1>GLITCH<br/><em>PURPLE</em></h1>
          <p>每一次探索，都可能遇見未知。<br/>每一個選擇，都讓世界多一種可能。</p>
          <div className="glitch-hero-tags"><span>OPEN-WORLD</span><span>MULTIPLAYER CONCEPT</span><span>FANTASY</span></div>
          <span className="glitch-scroll">A WORLD IN THE MAKING <b>↓</b></span>
        </div>
        <div className="glitch-hero-side">GLITCH PURPLE · PROJECT 001</div>
      </section>

      <section className="section-pad glitch-overview glitch-overview-v04">
        <div className="container glitch-overview-grid">
          <div><p className="eyebrow">THE CONCEPT</p><h2>不只是抵達目的地，<br/><em>而是享受探索的過程。</em></h2></div>
          <div><p>Glitch Purple 是 Wish Contract 正在構思的原創遊戲企劃，以多人開放世界探索為核心方向，並計劃融合戰鬥、能力與日常生活等體驗。</p><p>目前的重點是逐步建立遊戲設計文件、世界觀與核心系統，讓每個部分都能在同一個世界設定下互相連結。</p><div className="glitch-fact-strip-v04"><span><b>01</b> 開放世界探索</span><span><b>02</b> 多人互動構想</span><span><b>03</b> 奇幻體驗方向</span></div></div>
        </div>
      </section>

      <section className="section-pad glitch-pillars glitch-pillars-v04">
        <div className="container"><p className="eyebrow">A WORLD WITH MANY SIDES</p><h2>探索世界的不同方式</h2>
          <div className="pillar-grid">{experience.map(([number, en, title, text]) => <article key={number}><span>{number} / {en}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
        </div>
      </section>

      <section className="glitch-world-preview-v04 section-pad">
        <div className="container world-preview-grid-v04">
          <div className="world-preview-art-v04"><div className="world-preview-globe-v04"/><span className="world-preview-label">WORLD & LORE</span><span className="world-preview-star">✧</span></div>
          <div><p className="eyebrow">DISCOVER THE SETTING</p><h2>一個世界，<br/><em>等待被逐步描繪。</em></h2><p>世界觀內容會隨正式設定整理後逐步公開。現階段先分享企劃的核心方向，不預先填入尚未確認的地名、歷史或勢力設定。</p><Link className="button button-light" href="/games/glitch-purple/world/">探索世界觀 <span>↗</span></Link></div>
        </div>
      </section>

      <section className="glitch-characters-teaser-v04">
        <div className="container characters-teaser-inner-v04"><div><p className="eyebrow">CHARACTERS · UPCOMING</p><h2>角色篇章，<em>稍後登場。</em></h2><p>角色設計已完成，相關內容會在後續版本整理後正式加入網站。本階段先保留專頁位置，不提前公開未整理的資料。</p></div><div className="characters-teaser-mark-v04"><span>✧</span><b>COMING<br/>IN A FUTURE UPDATE</b><i>WIC · GP</i></div></div>
      </section>

      <section className="section-pad glitch-bottom glitch-bottom-v04"><div className="container"><p className="eyebrow">DISCOVER THE PROJECT</p><h2>世界仍在構建，故事尚未結束。</h2><p>更多企劃內容將在整理完成後逐步公開。</p><div className="glitch-links"><Link href="/games/glitch-purple/world/">世界觀與背景 →</Link><Link href="/games/">← 返回遊戲作品</Link></div></div></section>
    </div>
  );
}
