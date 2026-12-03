import Link from 'next/link';
import PageIntro from '../../components/PageIntro';
import SectionHeading from '../../components/SectionHeading';

export const metadata = {
  title: '創作領域 Creative',
  description: '探索 Wish Contract 的 3D 建模、2D 繪畫、網站開發、音樂創作與遊戲設計。',
};

const areas = [
  { number: '01', en: '3D MODELING', title: '3D 建模', text: '角色、物件與場景的立體創作，讓概念成為可觀看、可探索的形體。', type: 'model', note: 'FORM · SPACE · DETAIL' },
  { number: '02', en: '2D ILLUSTRATION', title: '2D 繪畫', text: '透過繪畫、色彩與構圖，建立作品的視覺個性與情緒。', type: 'illustration', note: 'COLOR · COMPOSITION' },
  { number: '03', en: 'WEB DEVELOPMENT', title: '網站開發', text: '以程式與介面設計，打造清晰、易用而具互動性的數位空間。', type: 'web', note: 'STRUCTURE · INTERACTION' },
  { number: '04', en: 'MUSIC & SOUND', title: '音樂創作', text: '從旋律、編曲到聲音氛圍，為作品增加情緒與記憶。', type: 'music', note: 'MELODY · ATMOSPHERE' },
  { number: '05', en: 'GAME DESIGN', title: '遊戲設計', text: '把玩法、規則與世界設定結合成完整的遊戲體驗。', type: 'game', note: 'SYSTEM · EXPERIENCE' },
];

export default function CreativePage() {
  return (
    <div className="creative-page creative-page-v04">
      <PageIntro eyebrow="WISH CONTRACT · CREATIVE FIELDS" title={<>創作領域<em>。</em></>} lead="創作沒有單一形式。我們在不同媒介之間探索，讓每種專長都能成為世界的一部分。" tone="gradient" />

      <section className="creative-intro-band-v04"><div className="container creative-intro-inner-v04"><span>✦</span><p>ONE IDEA CAN TAKE MANY FORMS.</p><h2>不同媒介，<em>同一份想像。</em></h2><small>WIC · CREATIVE PRACTICE</small></div></section>

      <section className="section-pad creative-fields creative-fields-v04">
        <div className="container"><SectionHeading eyebrow="FROM IDEA TO EXPERIENCE" title="讓想像有不同的形狀" note="以下是 Wish Contract 現階段重視的創作方向。作品展示會隨素材整理與完成逐步加入。" />
          <div className="creative-cards-v04">{areas.map((area) => <article className={`creative-card-v04 creative-card-${area.type}`} key={area.number}>
            <div className="creative-card-art-v04" aria-hidden="true"><span className="creative-card-art-mark-v04">{area.type === 'model' ? '◈' : area.type === 'illustration' ? '✿' : area.type === 'web' ? '⌘' : area.type === 'music' ? '♫' : '✧'}</span><i/><b/></div>
            <div className="creative-card-copy-v04"><div className="creative-card-head-v04"><span>{area.number}</span><small>{area.note}</small></div><p>{area.en}</p><h3>{area.title}</h3><p className="creative-card-description-v04">{area.text}</p></div>
          </article>)}</div>
        </div>
      </section>

      <section className="creative-collab-v04"><div className="container creative-collab-grid-v04"><div><p className="eyebrow">CONNECTED BY ONE VISION</p><h2>讓不同專長，<br/><em>在同一個作品裡相遇。</em></h2></div><div><p>美術、技術、音樂與遊戲設計並不是各自獨立的終點，而是可以互相支持的創作環節。我們希望透過協作，讓想法逐漸成為完整體驗。</p><Link className="text-link" href="/about/">認識團隊與理念 <span>→</span></Link></div></div></section>

      <section className="creative-bottom-v04"><div className="container"><p className="eyebrow">SELECTED WORKS · COMING GRADUALLY</p><h2>更多創作，<em>將陸續整理公開。</em></h2><p>我們會在作品與展示素材準備妥當後，逐步更新這個頁面。</p><Link className="button button-dark" href="/contact/">創作交流與合作 <span>↗</span></Link></div></section>
    </div>
  );
}
