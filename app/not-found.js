import Link from 'next/link';

export default function NotFound() {
  return <section className="not-found dark-stars"><div className="container"><p className="eyebrow">404 · LOST IN THE STARS</p><h1>這個頁面<br /><em>暫時找不到。</em></h1><p>可能是網址輸入錯誤，或頁面仍在準備中。</p><Link className="button button-light" href="/">返回首頁 <span>↗</span></Link></div></section>;
}
