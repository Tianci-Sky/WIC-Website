'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const items = [
  ['/games/glitch-purple/', '概覽'],
  ['/games/glitch-purple/features/', '遊戲特色'],
  ['/games/glitch-purple/world/', '世界觀'],
  ['/games/glitch-purple/roadmap/', '開發藍圖'],
  ['/games/glitch-purple/faq/', '常見問題'],
  ['/games/glitch-purple/characters/', '角色'],
];

export default function GameSubNav() {
  const pathname = usePathname();
  const normalized = pathname.endsWith('/') ? pathname : `${pathname}/`;

  return (
    <nav className="gp-subnav" aria-label="Glitch Purple 子導覽">
      <div className="container gp-subnav-inner">
        <span className="gp-subnav-label">GLITCH PURPLE</span>
        <div className="gp-subnav-links">
          {items.map(([href, label]) => {
            const active = normalized === href;
            return (
              <Link key={href} href={href} className={active ? 'is-active' : ''} aria-current={active ? 'page' : undefined}>
                {label}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
