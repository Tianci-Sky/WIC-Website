import Link from 'next/link';

export const metadata = {
  title: '常見問題 — Glitch Purple',
  description: 'Glitch Purple 的平台、費用、語言、開發進度、交易與許願常見問題。',
};

const faqs = [
  ['遊戲免費嗎？', '免費遊玩。商業化以外觀與便利性為主；首發沒有付費隨機、沒有玩家交易、不賣數值。'],
  ['會在哪些平台推出？', '目標平台是 Roblox，首發以 PC 與手機為必須；平板可遊玩，Console 仍在評估中。'],
  ['支援哪些語言？', '首發支援繁體中文與英文；其他語言視需求於上線後評估。'],
  ['什麼時候上線？', '目前仍在開發中。我們會透過 News & Updates 更新進度，不提供未確認的上線日期。'],
  ['可以與其他玩家交易嗎？', '首發不開放玩家交易。'],
  ['許願是 AI 生成技能嗎？', '不是。許願會從預設異能中匹配出技能框架；所有玩家輸入文字都會經過過濾。'],
  ['許願後可以馬上再許願嗎？', '不行。取得異能後需要完成任務才能再次許願，再次許願會刷新所有效果。'],
  ['疼痛值會讓角色暈倒嗎？', '不會。疼痛滿值時進入 3 秒「劇痛僵直」，是完全不能動的短暫狀態，不是暈倒；結束後疼痛清零。'],
  ['校園裡可以 PvP 嗎？', '校園是安全區，不開放無差別 PvP。PvP 只在競技場、雙方同意的情況下進行，等級範圍 1–12。'],
];

export default function FaqPage() {
  return (
    <div className="gp-subpage">
      <section className="gp-subpage-hero">
        <div className="wic-ray wic-ray-a" aria-hidden="true"/><div className="wic-ray wic-ray-b" aria-hidden="true"/>
        <div className="container gp-subpage-hero-inner">
          <Link className="back-link" href="/games/glitch-purple/">← 返回 Glitch Purple</Link>
          <p className="eyebrow"><span className="eyebrow-star">✦</span> GLITCH PURPLE · FAQ</p>
          <h1>常見問題<br/><em>FAQ</em></h1>
          <p>關於平台、費用、語言、開發進度與玩法的重要問答。</p>
        </div>
      </section>

      <section className="gp-section gp-section-light">
        <div className="container gp-faq-container">
          <div className="gp-faq-list">
            {faqs.map(([question, answer], i) => (
              <article key={question} className="gp-faq-item">
                <span className="gp-faq-index">{String(i + 1).padStart(2, '0')}</span>
                <div><h3>{question}</h3><p>{answer}</p></div>
              </article>
            ))}
          </div>
          <aside className="gp-faq-aside">
            <p className="eyebrow">STILL CURIOUS?</p>
            <h2>沒有找到<br/><em>你的答案？</em></h2>
            <p>歡迎透過聯絡頁面向 Wish Contract 提問，我們會盡量回覆。</p>
            <Link className="button button-primary" href="/contact/">聯絡我們 <span>↗</span></Link>
          </aside>
        </div>
      </section>
    </div>
  );
}
