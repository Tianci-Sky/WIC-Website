import Link from 'next/link';

const email = 'wishcontract.team@gmail.com';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand-block">
          <Link className="footer-brand" href="/" aria-label="Wish Contract 首頁">
            <img src="/logos/wish-contract-secondary-white.png" alt="Wish Contract" width="230" height="120" />
          </Link>
          <p>讓想像，成為可以抵達的世界。</p>
          <a className="footer-email" href={`mailto:${email}`}>{email}</a>
        </div>
        <div className="footer-right">
          <p className="footer-nav-label">EXPLORE WISH CONTRACT</p>
          <div className="footer-links">
            <Link href="/about/">About</Link>
            <Link href="/games/">Games</Link>
            <Link href="/creative/">Creative</Link>
            <Link href="/news/">News</Link>
            <Link href="/contact/">Contact</Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Wish Contract (WIC). All creative work reserved.</span>
          <span>SEASON FROST · SKY TIANCI</span>
        </div>
      </div>
    </footer>
  );
}
