'use client';

import { usePathname } from 'next/navigation';

export default function Nav() {
  const path = usePathname();
  const link = (href, text) => <a href={href} aria-current={path === href ? 'page' : undefined}>{text}</a>;
  return (
    <header className="nav" id="nav">
      <div className="wrap nav-in">
        <a className="brand" href="/"><img src="/assets/logo-primary.svg" width="150" height="35" alt="ArcFolios home" /></a>
        <button className="burger" type="button" aria-expanded="false" aria-controls="menu"><span className="sr">Menu</span><i /><i /></button>
        <nav id="menu" aria-label="Main">
          {link('/how-it-works', 'How it works')}
          {link('/portfolio-view', 'Portfolio View')}
          <div className="drop">
            <button type="button" className={path.startsWith('/industries') ? 'drop-btn on' : 'drop-btn'} aria-expanded="false" aria-controls="ind-menu">
              Industries
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
            </button>
            <div className="drop-menu" id="ind-menu">
              {link('/industries/manufacturing', 'Manufacturing')}
              {link('/industries/dealer-groups', 'Dealer groups')}
            </div>
          </div>
          {link('/platform', 'Platform')}
          {link('/faq', 'FAQ')}
        </nav>
        <a className="btn btn-primary nav-cta" href="/book-a-demo">Book a demo</a>
      </div>
    </header>
  );
}
