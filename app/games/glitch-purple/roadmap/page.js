import Link from 'next/link';

export const metadata = {
  title: '開發藍圖 — Glitch Purple',
  description: 'Glitch Purple 的 M0–M10 開發里程碑、垂直切片與目前進度；不承諾日曆日期。',
};

const milestones = [
  ['M0', '文件與骨架', 'Phase 0 規格、決策記錄、網站稽核與美術 bible（已完成）', 'done'],
  ['M1', '移動與輸入', '可移動、鏡頭、輸入、載入畫面；PC／手機都能走（Phase 1 起實作，尚未開始）', 'notstarted'],
  ['M2', '校園 blockout', '30 秒從大門到學院大樓', 'planned'],
  ['M3', '普攻與武器', '2 普攻＋武器＋假人；戰鬥手感 ≥7/10', 'planned'],
  ['M4', '異能框架', '異能 4 技能框架；技能與普攻分離、冷卻正確', 'planned'],
  ['M5', '課程與 Codex', '1 堂課＋Codex；可完成、可存檔', 'planned'],
  ['M6', '許願與經濟', '許願本地匹配＋閘道；無 AI 也能完成', 'planned'],
  ['M7', '多人與競技場', '多人組隊＋競技場（Boss 尚未完成，暫不納入）', 'planned'],
  ['M8', '打磨', '音樂／VFX／UI／手機；視聽與效能達標', 'planned'],
  ['M9', 'Alpha／Beta', '留存、安全、上線檢查', 'planned'],
  ['M10', '1.0 上線', '正式發布', 'planned'],
];

const statusLabel = { done: '已完成', active: '進行中', planned: '計畫中', notstarted: '尚未開始' };

export default function RoadmapPage() {
  return (
    <div className="gp-subpage">
      <section className="gp-subpage-hero">
        <div className="wic-ray wic-ray-a" aria-hidden="true"/><div className="wic-ray wic-ray-b" aria-hidden="true"/>
        <div className="container gp-subpage-hero-inner">
          <Link className="back-link" href="/games/glitch-purple/">← 返回 Glitch Purple</Link>
          <p className="eyebrow"><span className="eyebrow-star">✦</span> GLITCH PURPLE · ROADMAP</p>
          <h1>開發藍圖<br/><em>Roadmap</em></h1>
          <p>以里程碑與閘門管理開發，不承諾日曆日期。<br/>Phase 0 文件已定案，程式實作（Phase 1／M1 起）尚未開始；實際進度請以 News &amp; Updates 為準。</p>
        </div>
      </section>

      <section className="gp-section gp-section-light">
        <div className="container">
          <p className="eyebrow">VERTICAL SLICE</p>
          <h2 className="gp-section-title">先證明<span>好玩。</span></h2>
          <p className="gp-section-lead">垂直切片（P0–P4，對應 M0–M4，＋1 堂課）的目標：證明普攻＋武器好玩、異能與普攻分離、學院課程與探索能留住玩家。測試聚焦「學徒手 → 許願 → 第一堂課」是否在 10 分鐘內完成。</p>
          <div className="gp-slice-band"><div><b>01</b><span>普攻 + 武器好玩</span></div><div><b>02</b><span>異能與普攻分離</span></div><div><b>03</b><span>課程與探索留人</span></div></div>
        </div>
      </section>

      <section className="gp-section gp-section-soft">
        <div className="container">
          <p className="eyebrow">MILESTONES</p>
          <h2 className="gp-section-title">M0 – M10</h2>
          <div className="gp-roadmap-list">
            {milestones.map(([code, title, text, status]) => (
              <article key={code} className={`gp-roadmap-item gp-status-${status}`}>
                <span className="gp-roadmap-code">{code}</span>
                <div><h3>{title}</h3><p>{text}</p></div>
                <span className="gp-roadmap-status">{statusLabel[status]}</span>
              </article>
            ))}
          </div>
          <div className="gp-note gp-note-light"><span>✧</span><p>G3 之後設有 go/no-go 閘門：若試玩評分低於 7/10，先縮小範圍，不急著擴充 1.0。</p></div>
        </div>
      </section>

      <section className="gp-section gp-section-bottom">
        <div className="container gp-bottom-inner">
          <div><p className="eyebrow">FOLLOW ALONG</p><h2>開發進度，<br/>持續更新。</h2></div>
          <div><p>更多細節與設計取捨，以及最新公告，都收錄在 News &amp; Updates。</p><div className="glitch-links"><Link href="/news/">查看新聞更新 →</Link><Link href="/games/glitch-purple/features/">遊戲特色 →</Link></div></div>
        </div>
      </section>
    </div>
  );
}
