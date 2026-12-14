import Link from 'next/link';
import PageIntro from '../../components/PageIntro';
import SectionHeading from '../../components/SectionHeading';

export const metadata = {
  title: '遊戲作品 Games',
  description: '探索 Wish Contract 的原創遊戲企劃與 Glitch Purple。',
};

const pillars = [
  { number: '01', en: 'EXPLORE', title: '開放世界探索', text: '以探索作為體驗的起點，讓玩家認識場景、發現細節，逐步建立對世界的理解。' },
  { number: '02', en: 'FIGHT', title: '戰鬥與能力', text: '以戰鬥和能力系統延伸探索體驗，讓玩家有面對挑戰與成長的空間。' },
  { number: '03', en: 'LIVE', title: '日常與生活', text: '讓交流、生活與日常活動也能成為遊戲世界的一部分。' },
];

export default function GamesPage() {
  return (
    <div className="games-page">
      <PageIntro eyebrow="WISH CONTRACT · GAMES" title={<>遊戲作品<em>。</em></>} lead="每一個遊戲企劃，都是一個等待被探索的世界。從玩法到世界觀，讓想像逐步成形。" tone="gradient" />

      <section className="games-index-band">
        <div className="container games-stats">
          <div><b>01</b><span>ORIGINAL GAME PROJECT</span></div>
          <div><b>03</b><span>CORE EXPERIENCE PILLARS</span></div>
          <div><b>WIP</b><span>IN DEVELOPMENT</span></div>
        </div>
      </section>

      <section className="games-project section-pad">
        <div className="container">
          <SectionHeading eyebrow="CURRENT PROJECT" title="正在構建的世界" note="現階段以 Glitch Purple 作為主要原創遊戲企劃。" />
          <article className="game-feature">
            <div className="game-feature-art" aria-label="Glitch Purple 紫藍星空概念視覺">
              <div className="game-art-moon" /><div className="game-art-orbit orbit-one" /><div className="game-art-orbit orbit-two" />
              <span className="game-art-star star-one">✦</span><span className="game-art-star star-two">✧</span><span className="game-art-star star-three">✦</span>
              <div className="game-wordmark">GLITCH<br /><i>PURPLE</i></div>
              <span className="game-art-foot">A WORLD WAITING TO BE FOUND</span>
              <span className="game-art-number">PROJECT 001</span>
            </div>
            <div className="game-feature-copy">
              <p className="eyebrow">ORIGINAL GAME PROJECT · 01</p>
              <h2>Glitch<br /><em>Purple</em></h2>
              <p>一款多人魔法學院開放世界動作 RPG：以許願契約取得異能，用普攻模式與武器戰鬥，在上課、考試、閱讀與探索中，把貴族魔法學院變成自己的第二個生活圈。</p>
              <div className="project-meta"><span>OPEN-WORLD EXPLORATION</span><span>FANTASY ACADEMY</span><span>IN DEVELOPMENT</span></div>
              <div className="game-feature-actions"><Link className="button button-dark" href="/games/glitch-purple/">了解 Glitch Purple <span>↗</span></Link><Link className="text-link" href="/games/glitch-purple/features/">遊戲特色 <span>→</span></Link></div>
              <p className="project-disclaimer"><i /> 原創企劃開發中 · 異能與 Boss 內容仍在製作</p>
            </div>
          </article>
        </div>
      </section>

      <section className="game-principles section-pad">
        <div className="container">
          <SectionHeading eyebrow="EXPERIENCE PILLARS" title="遊戲體驗的三個方向" note="以下是目前企劃重視的體驗優先次序，並非最終功能清單。" />
          <div className="game-pillar-cards">
            {pillars.map((pillar) => (
              <article className="game-pillar-card" key={pillar.number}>
                <span className="game-pillar-number">{pillar.number}</span>
                <p className="game-pillar-en">{pillar.en}</p>
                <h3>{pillar.title}</h3>
                <span className="game-pillar-rule" />
                <p className="game-pillar-text">{pillar.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="games-bottom">
        <div className="container games-bottom-inner">
          <div><p className="eyebrow">MORE THAN A GAME</p><h2>從一份構想，<br /><em>逐步建立完整世界。</em></h2></div>
          <div><p>遊戲企劃仍在持續整理中。我們會先把核心方向、世界背景與系統架構梳理清楚，再逐步分享更多內容。</p><Link className="button button-primary" href="/contact/">與 Wish Contract 聯絡 <span>↗</span></Link></div>
        </div>
      </section>
    </div>
  );
}
