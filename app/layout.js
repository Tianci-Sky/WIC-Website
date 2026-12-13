import './globals.css';
import './gp-v05.css';
import './lm-v05.css';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';

export const metadata = {
  metadataBase: new URL('https://wishcontract.dpdns.org'),
  title: {
    default: 'Wish Contract (WIC) — Dreams Into Worlds',
    template: '%s — Wish Contract',
  },
  description: 'Wish Contract（WIC）是一個獨立創作團隊，探索遊戲、視覺世界、3D 建模、音樂與互動體驗。',
  applicationName: 'Wish Contract',
  keywords: ['Wish Contract', 'WIC', 'Glitch Purple', 'Creative Studio', 'Game Development'],
  icons: {
    icon: '/icon.svg',
    shortcut: '/icon.svg',
  },
  openGraph: {
    title: 'Wish Contract (WIC) — Dreams Into Worlds',
    description: 'Imagination, made real. An independent creative studio.',
    siteName: 'Wish Contract',
    type: 'website',
    locale: 'zh_HK',
    url: 'https://wishcontract.dpdns.org/',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-Hant">
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
