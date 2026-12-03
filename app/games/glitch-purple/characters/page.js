import Link from 'next/link';

export const metadata = {
  title: '角色 Characters',
  description: 'Glitch Purple 角色專頁將於後續版本加入。',
};

export default function CharactersPage() {
  return (
    <div className="glitch-subpage dark-stars">
      <div className="container glitch-subpage-inner">
        <Link className="back-link" href="/games/glitch-purple/">← 返回 Glitch Purple</Link>
        <p className="eyebrow">GLITCH PURPLE · CHARACTERS</p>
        <h1>角色<br /><em>Characters</em></h1>
        <p>角色設計已完成，角色介紹與相關內容會在後續版本整理後正式加入。本頁暫時保留作為角色專頁入口，現階段不提前公開尚未整合的資料。</p>
        <div className="subpage-status"><span>✧</span><div><b>角色篇章將於後續版本公開</b><small>CHARACTER SHOWCASE · UPCOMING RELEASE</small></div></div>
      </div>
    </div>
  );
}
