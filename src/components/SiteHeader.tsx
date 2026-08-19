import { Menu, X } from 'lucide-react';
import { useEffect } from 'react';
import { Logo } from './Logo';
import { navItems } from '../siteContent';


type SiteHeaderProps = {
  menuOpen: boolean;
  onMenuToggle: () => void;
  onMenuClose: () => void;
};

export function SiteHeader({ menuOpen, onMenuToggle, onMenuClose }: SiteHeaderProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && menuOpen) onMenuClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen, onMenuClose]);

  useEffect(() => {
    document.body.classList.toggle('menu-is-open', menuOpen);
    return () => document.body.classList.remove('menu-is-open');
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a className="brand-link" href="#hero" aria-label="Adam Roberts home" onClick={onMenuClose}>
          <Logo />
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a key={item.label} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <button
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="menu-button"
          onClick={onMenuToggle}
          type="button"
        >
          {menuOpen ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
        </button>
      </div>

      <div className={'mobile-menu ' + (menuOpen ? 'is-open' : '')} aria-hidden={!menuOpen}>
        <div className="mobile-menu__header">
          <a className="brand-link" href="#hero" aria-label="Adam Roberts home" onClick={onMenuClose}>
            <Logo />
          </a>
          <button className="menu-button" aria-label="Close navigation menu" onClick={onMenuClose} type="button">
            <X size={24} strokeWidth={1.5} />
          </button>
        </div>
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {navItems.map((item, index) => (
            <a
              key={item.label}
              href={item.href}
              onClick={onMenuClose}
              style={{ transitionDelay: menuOpen ? (100 + index * 60).toString() + 'ms' : '0ms' }}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
