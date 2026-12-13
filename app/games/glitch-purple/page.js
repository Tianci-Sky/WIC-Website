import Link from 'next/link';

export const metadata = {
  title: 'Glitch Purple — 魔法學院開放世界',
  description: '許願契約、普攻／武器／異能三線戰鬥、疼痛值與止痛藥、學院生活與多人探索；Wish Contract 原創 Roblox 企劃，開發中。',
};

const pillars = [
  ['01', 'EXPLORE', '探索', '以開放世界為起點，在校園與訓練場之間自由移動，認識場景、地點與其中的細節。'],
  ['02', 'FIGHT', '戰鬥', '普攻模式、收集到的武器與許願而來的異能三線並行；受傷會累積疼痛，滿值進入短暫劇痛僵直。'],
  ['03', 'LIVE', '生活', '上課、考試、閱讀 Codex、逛食堂與廣場，讓交流與日常成為遊戲世界的一部分。'],
];

const facts = [
  ['01', '魔法學院題材', '貴族魔法學院為舞台，課程、圖書館、食堂與訓練場構成生活圈。'],
  ['02', '三線戰鬥', '普攻模式、武器與異能各自獨立、可組合，不是互相搶按鍵的技能欄。'],
  ['03', '疼痛與止痛藥', '受傷累積疼痛，滿值 3 秒僵直；止痛藥可削減疼痛，讀條會被打斷。'],
  ['04', '許願契約', '寫下願望，從預設異能中匹配取得技能框架；許願後需完成任務才能再次許願。'],
];

export default function GlitchPurplePage() {
  return (
    <div className="glitch-page glitch-page-v04 dark-stars">
      <section className="glitch-hero glitch-hero-v04">
        <div className="wic-ray wic-ray-a" aria-hidden="true"/><div className="wic-ray wic-ray-b" aria-hidden="true"/>
        <div className="glitch-hero-glow"/><div className="glitch-hero-planet"/><div className="glitch-hero-ring"/>
        <div className="container glitch-hero-content">
          <p className="eyebrow"><span className="eyebrow-star">✦</span> WISH CONTRACT PRESENTS · ORIGINAL IP</p>
          <h1>GLITCH<br/><em>PURPLE</em></h1>
          <p>一款第三人稱、多人、魔法學院開放世界動作 RPG。<br/>用許願契約取得異能，把學院變成你的第二個生活圈。</p>
          <div className="glitch-hero-tags"><span>ROBLOX · PC / MOBILE</span><span>IN DEVELOPMENT</span><span>FANTASY ACADEMY</span></div>
          <div className="gp-hero-actions">
            <Link className="button button-light" href="/games/glitch-purple/features/">探索遊戲特色 <span>↗</span></Link>
            <Link className="text-link" href="/games/glitch-purple/roadmap/">查看開發藍圖 <span>→</span></Link>
          </div>
          <span className="glitch-scroll">A WORLD BEING BUILT <b>↓</b></span>
        </div>
        <div className="glitch-hero-side">GLITCH PURPLE · PROJECT 001</div>
      </section>

      <section className="section-pad glitch-overview glitch-overview-v04">
        <div className="container glitch-overview-grid">
          <div><p className="eyebrow">THE GAME</p><h2>不只是抵達目的地，<br/><em>而是享受探索的過程。</em></h2></div>
          <div><p>《Glitch Purple》是一款多人魔法學院開放世界動作 RPG：玩家以「許願契約」取得異能，用學院傳授的普攻模式與收集到的武器戰鬥，在上課、訓練、考試、閱讀與探索中，把一所貴族魔法學院變成自己的第二個生活圈。</p><p>目前遊戲正處於開發階段，核心設計文件、世界觀與系統架構已逐步建立。本頁公開的是已定案的玩法方向；尚未定案的世界觀細節將在完成整理後才對外公布。</p>
            <div className="glitch-fact-strip-v04"><span><b>01</b> 開放世界探索</span><span><b>02</b> 三線戰鬥</span><span><b>03</b> 許願契約</span><span><b>04</b> 學院生活</span></div>
          </div>
        </div>
      </section>

      <section className="section-pad glitch-pillars glitch-pillars-v04">
        <div className="container"><p className="eyebrow">A WORLD WITH MANY SIDES</p><h2>探索世界的不同方式</h2>
          <div className="pillar-grid">{pillars.map(([number, en, title, text]) => <article key={number}><span>{number} / {en}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
        </div>
      </section>

      <section className="gp-feature-strip section-pad">
        <div className="container">
          <p className="eyebrow">WHAT MAKES IT GLITCH PURPLE</p>
          <h2>四個核心<span className="gp-h2-em">特色。</span></h2>
          <div className="gp-feature-grid">
            {facts.map(([number, title, text]) => (
              <article key={number} className="gp-feature-card"><span className="gp-feature-number">{number}</span><h3>{title}</h3><p>{text}</p></article>
            ))}
          </div>
          <Link className="button button-primary gp-center-button" href="/games/glitch-purple/features/">完整遊戲特色 <span>↗</span></Link>
        </div>
      </section>

      <section className="glitch-world-preview-v04 section-pad">
        <div className="container world-preview-grid-v04">
          <div className="world-preview-art-v04"><div className="world-preview-globe-v04"/><span className="world-preview-label">WORLD & LORE</span><span className="world-preview-star">✧</span></div>
          <div><p className="eyebrow">DISCOVER THE SETTING</p><h2>一個世界，<br/><em>等待被逐步描繪。</em></h2><p>世界觀以「魔法本質、學院歷史、學院的象徵」三章為骨架，由世界觀負責人定案。已確認的方向會隨時整理公開；地名、歷史與勢力等未定案內容不會提前填入。</p><Link className="button button-light" href="/games/glitch-purple/world/">探索世界觀 <span>↗</span></Link></div>
        </div>
      </section>

      <section className="gp-characters-teaser">
        <div className="container gp-characters-inner"><div><p className="eyebrow">CHARACTERS · UPCOMING</p><h2>角色篇章，<em>稍後登場。</em></h2><p>角色內容仍在整理中，完成後才會正式公開角色介紹。本階段先保留專頁位置，不提前公開尚未定案的資料。</p><Link className="text-link" href="/games/glitch-purple/characters/">前往角色專頁 <span>→</span></Link></div><div className="characters-teaser-mark-v04"><span>✧</span><b>COMING<br/>IN A FUTURE UPDATE</b><i>WIC · GP</i></div></div>
      </section>

      <section className="section-pad glitch-bottom glitch-bottom-v04"><div className="container"><p className="eyebrow">DISCOVER THE PROJECT</p><h2>世界仍在構建，故事尚未結束。</h2><p>想深入了解玩法？從遊戲特色、開發藍圖到常見問題，一次看懂《Glitch Purple》。</p><div className="glitch-links"><Link href="/games/glitch-purple/features/">遊戲特色 →</Link><Link href="/games/glitch-purple/roadmap/">開發藍圖 →</Link><Link href="/games/glitch-purple/faq/">常見問題 →</Link><Link href="/games/">← 返回遊戲作品</Link></div></div></section>
    </div>
  );
}
