import Link from 'next/link';

export const metadata = {
  title: '遊戲特色 — Glitch Purple',
  description: '許願契約、普攻／武器／異能三線戰鬥、疼痛與止痛藥、學院課程、Codex 與多人玩法；異能與 Boss 仍在開發中。',
};

const combat = [
  ['01', '普攻模式', 'BASIC ATTACK', '學院傳授的連段起手。首發 4 種（徒手、單手劍、弓、法杖），目標 6 種；隨等級提升，連招可逐步簡化，不必按那麼多鍵也能放出技能。'],
  ['02', '武器', 'WEAPON', '可收集、可裝備的戰鬥線。首發 6 把（含 2 把高稀有度）；武器提供攻擊力、速度、被動與外觀，並與普攻模式有相容性。'],
  ['03', '異能', 'ABILITY', '由許願契約取得的技能框架，擁有自己的 4 技能欄、冷卻與能量。具體異能內容仍在開發中，現階段先公開框架。'],
];

const wishSteps = [
  ['01', '寫下願望', '在許願祭壇輸入你的願望，所有玩家文字都會經過過濾。'],
  ['02', '契約匹配', '系統從預設異能中匹配，預覽契約結果——不是由 AI 即時生成技能。'],
  ['03', '完成任務再許願', '取得異能後需完成任務才能再次許願；再次許願會刷新所有效果。'],
];

const painPoints = [
  ['受傷才累積', '只有實際扣除 HP 才會增加疼痛；格擋只承受一半疼痛，招架不累積。'],
  ['滿值僵直', '疼痛達 100 時進入 3 秒「劇痛僵直」——完全不能動，但不是暈倒；僵直結束後疼痛清零並獲得 1 秒免疫。'],
  ['止痛藥', '以「顆」計量，一瓶 3 顆。未滿時吃 1／2／3 顆即時削減疼痛 25%／50%／75%；滿值時吃 1 顆可解僵直。'],
  ['會被打斷', '止痛藥有 1.5 秒讀條，任何 HP 傷害、硬直或主動閃避都會打斷，中斷不退顆。'],
];

const courses = [
  ['魔法基礎', '教學樓', '4 分'],
  ['元素理論', '教學樓 B', '5 分'],
  ['戰鬥基礎', '訓練場', '5 分'],
  ['武器操作', '訓練場', '4 分'],
  ['世界知識', '圖書館', '4 分'],
  ['實戰訓練', '訓練場', '6 分'],
];

const features = [
  ['許願契約', '寫下願望，從預設異能中匹配取得技能框架；許願後需完成任務才能再次許願。'],
  ['三線戰鬥', '普攻、武器、異能各自獨立又可組合，配合疼痛值與止痛藥形成攻防節奏。'],
  ['疼痛系統', '受傷累積疼痛，滿值 3 秒僵直；止痛藥可削減疼痛，但讀條會被打斷。'],
  ['學院生活', '6 門課程、圖書館與食堂；上課、考試、閱讀與探索構成日常。'],
  ['世界 Codex', '首發 20 條世界知識，透過上課與探索逐步解鎖。'],
  ['多人遊玩', '可組隊探索與競技場 PvP（校園可開，等級 1–12）；Boss 與異能內容仍在開發中。'],
];

export default function FeaturesPage() {
  return (
    <div className="gp-subpage">
      <section className="gp-subpage-hero">
        <div className="wic-ray wic-ray-a" aria-hidden="true"/><div className="wic-ray wic-ray-b" aria-hidden="true"/>
        <div className="container gp-subpage-hero-inner">
          <Link className="back-link" href="/games/glitch-purple/">← 返回 Glitch Purple</Link>
          <p className="eyebrow"><span className="eyebrow-star">✦</span> GLITCH PURPLE · FEATURES</p>
          <h1>遊戲特色<br/><em>Features</em></h1>
          <p>許願契約、三線戰鬥、疼痛系統、學院生活與多人遊玩。<br/>以下是已定案的玩法方向，異能與 Boss 內容仍在開發中。</p>
        </div>
      </section>

      <section className="gp-section gp-section-light">
        <div className="container">
          <p className="eyebrow">OVERVIEW</p>
          <h2 className="gp-section-title">六個<span>核心特色。</span></h2>
          <div className="gp-tile-grid">
            {features.map(([title, text], i) => (
              <article key={title} className="gp-tile"><span>{String(i + 1).padStart(2, '0')}</span><h3>{title}</h3><p>{text}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section className="gp-section gp-section-dark">
        <div className="container">
          <p className="eyebrow">COMBAT SYSTEM</p>
          <h2 className="gp-section-title">三線<span>戰鬥。</span></h2>
          <p className="gp-section-lead">普攻模式、武器與異能是三條可獨立理解、可組合的線，而不是三個互相搶按鍵的技能欄。傷害、防禦與疼痛由戰鬥系統統一處理。</p>
          <div className="gp-combat-grid">
            {combat.map(([number, title, en, text]) => (
              <article key={number} className="gp-combat-card"><span className="gp-combat-number">{number}</span><p className="gp-combat-en">{en}</p><h3>{title}</h3><p className="gp-combat-text">{text}</p></article>
            ))}
          </div>
          <div className="gp-note"><span>✧</span><p>首發異能以水、火、雷為主；具體技能內容仍在開發中，現階段先公開框架。風、地、光、暗等為後續更新內容。</p></div>
        </div>
      </section>

      <section className="gp-section gp-section-soft">
        <div className="container gp-split">
          <div><p className="eyebrow">WISH CONTRACT</p><h2 className="gp-section-title">許願<span>契約。</span></h2><p className="gp-section-lead">在魔法學院的許願祭壇寫下願望，系統會從預設異能中匹配出專屬於你的技能框架。這不是 AI 即時生成技能；取得異能後，需要完成任務才能再次許願。</p></div>
          <div className="gp-steps">
            {wishSteps.map(([number, title, text]) => (
              <article key={number} className="gp-step"><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div></article>
            ))}
          </div>
        </div>
      </section>

      <section className="gp-section gp-section-dark">
        <div className="container">
          <p className="eyebrow">PAIN & RELIEF</p>
          <h2 className="gp-section-title">疼痛與<span>止痛藥。</span></h2>
          <p className="gp-section-lead">受傷不只是掉血——疼痛會逐步累積，改變你的戰鬥節奏。</p>
          <div className="gp-pain-grid">
            {painPoints.map(([title, text]) => (
              <article key={title} className="gp-pain-card"><h3>{title}</h3><p>{text}</p></article>
            ))}
          </div>
          <div className="gp-note"><span>✧</span><p>疼痛與「韌性（Poise）」是兩套獨立系統；若同時觸發，劇痛僵直優先。死亡重生後疼痛清零。</p></div>
        </div>
      </section>

      <section className="gp-section gp-section-light">
        <div className="container gp-split">
          <div><p className="eyebrow">ACADEMY LIFE</p><h2 className="gp-section-title">學院<span>生活。</span></h2><p className="gp-section-lead">學院不是出生點，而是玩家最初 20 小時的主要活動中心。6 門課程覆蓋操作、元素、戰鬥、武器、實戰與世界知識，搭配圖書館與食堂。</p></div>
          <div className="gp-course-list">
            {courses.map(([name, place, time]) => (
              <article key={name} className="gp-course"><h3>{name}</h3><span>{place}</span><b>{time}</b></article>
            ))}
          </div>
        </div>
      </section>

      <section className="gp-section gp-section-bottom">
        <div className="container gp-bottom-inner">
          <div><p className="eyebrow">KEEP EXPLORING</p><h2>想知道更多？</h2></div>
          <div><p>從世界觀到開發藍圖，從常見問題到角色篇章——繼續了解《Glitch Purple》的建造進度。</p><div className="glitch-links"><Link href="/games/glitch-purple/world/">世界觀與背景 →</Link><Link href="/games/glitch-purple/roadmap/">開發藍圖 →</Link><Link href="/games/glitch-purple/faq/">常見問題 →</Link></div></div>
        </div>
      </section>
    </div>
  );
}
