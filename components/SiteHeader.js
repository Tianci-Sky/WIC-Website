import Link from 'next/link';

const links = [
  ['關於我們', '/about/'],
  ['遊戲作品', '/games/'],
  ['創作領域', '/creative/'],
  ['新聞更新', '/news/'],
];

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="nav-shell">
        <Link className="brand-lockup" href="/" aria-label="Wish Contract（WIC）首頁">
          <img
            className="brand-logo-image"
            src="/logos/wish-contract-primary.png"
            alt="Wish Contract"
            width="190"
            height="84"
            fetchPriority="high"
          />
          <span className="brand-abbreviation">WIC</span>
        </Link>
        <nav className="desktop-nav" aria-label="主導覽">
          {links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
          <Link className="nav-contact" href="/contact/">聯絡我們 <span>↗</span></Link>
        </nav>
        <details className="mobile-nav">
          <summary aria-label="開啟導覽選單"><span></span><span></span></summary>
          <nav aria-label="手機主導覽">
            {links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
            <Link href="/contact/">聯絡我們 ↗</Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
