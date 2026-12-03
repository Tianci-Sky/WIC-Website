import Link from 'next/link';
import PageIntro from '../../components/PageIntro';

export const metadata = {
  title: '聯絡我們 Contact',
  description: '透過 Wish Contract 官方郵箱聯繫團隊，洽談合作或交流創作。',
};

const email = 'wishcontract.team@gmail.com';
const topics = [
  ['01', '合作提案', '創作合作、專案交流與商業洽談。'],
  ['02', '作品交流', '遊戲、3D、美術、音樂與技術相關交流。'],
  ['03', '一般查詢', '對 Wish Contract 或網站內容的其他問題。'],
];

export default function ContactPage() {
  return (
    <div className="contact-page-v04">
      <PageIntro eyebrow="WISH CONTRACT · GET IN TOUCH" title={<>聯絡我們<em>。</em></>} lead="無論是合作構想、作品交流，或一般查詢，都歡迎與 Wish Contract 聯繫。" />
      <section className="section-pad contact-section contact-section-v04">
        <div className="container contact-grid contact-grid-v04">
          <div className="contact-copy-v04"><p className="eyebrow">LET'S START A CONVERSATION</p><h2>讓下一個想法，<br/><em>從交流開始。</em></h2><p className="body-copy">Wish Contract（WIC）歡迎創作交流、合作提案及一般查詢。請透過團隊官方郵箱與我們聯繫。</p><div className="contact-topics-v04">{topics.map(([number, title, text]) => <div key={number}><span>{number}</span><div><b>{title}</b><p>{text}</p></div></div>)}</div></div>
          <div className="contact-card contact-card-v04"><div className="contact-card-orbit-v04"/><span className="contact-icon">✉</span><p className="eyebrow">OFFICIAL TEAM EMAIL</p><h3>Wish Contract Team</h3><p>所有正式聯絡均可透過以下郵箱進行。</p><a className="contact-email contact-email-v04" href={`mailto:${email}`}>{email}</a><a className="button button-primary contact-email-button" href={`mailto:${email}?subject=${encodeURIComponent('Hello Wish Contract')}`}>發送電子郵件 <span>↗</span></a><span className="contact-card-foot-v04">WISH CONTRACT · WIC</span></div>
        </div>
      </section>
      <section className="contact-bottom contact-bottom-v04"><div className="container"><p className="eyebrow">EVERY GOOD IDEA STARTS SOMEWHERE</p><h2>Thank you for reaching out.</h2><p>每一次交流，都可能成為新的開始。</p><Link href="/about/" className="text-link">再次認識 Wish Contract <span>→</span></Link></div></section>
    </div>
  );
}
