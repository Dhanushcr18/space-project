import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/explorer', label: 'Solar System' },
  { to: '/compare', label: 'Compare' },
  { to: '/facts', label: 'Space Facts' },
];

export default function Navbar({
  rightContent = null,
  leftContent = null,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="relative z-30 w-full max-w-7xl mx-auto px-gutter-md md:px-gutter-xl py-gutter-lg">
      <div className="flex items-center justify-between gap-gutter-md">
        {leftContent || (
          <Link
            to="/"
            className="flex items-center gap-gutter-sm text-on-surface hover:text-primary transition-colors duration-state-change shrink-0"
          >
            <span className="flex items-center justify-center w-9 h-9 rounded-full bg-surface-container/80 backdrop-blur-md border border-outline-variant text-primary">
              <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                orbit
              </span>
            </span>
            <span className="font-headline text-title-md tracking-wider uppercase text-on-surface">
              Aetheris
            </span>
          </Link>
        )}

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-gutter-xs p-1.5 rounded-full bg-surface-container/75 backdrop-blur-md border border-outline-variant/60"
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                isActive
                  ? 'px-gutter-md py-2 rounded-full bg-surface-container-high text-primary font-label text-label-sm border border-primary/40 whitespace-nowrap'
                  : 'px-gutter-md py-2 rounded-full text-on-surface-variant hover:text-on-surface font-label text-label-sm transition-colors duration-state-change whitespace-nowrap'
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-sm">
          {rightContent}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container/80 backdrop-blur-md border border-outline-variant text-on-surface hover:text-primary hover:border-primary transition-colors duration-state-change"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden mt-gutter-sm p-gutter-sm rounded-lg bg-surface-container/95 backdrop-blur-md border border-outline-variant flex flex-col gap-gutter-xs shadow-[0_0_40px_rgba(8,13,30,0.9)]"
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                isActive
                  ? 'px-gutter-md py-2.5 rounded-full bg-surface-container-high text-primary font-label text-label-sm border border-primary/40'
                  : 'px-gutter-md py-2.5 rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high/50 font-label text-label-sm transition-colors'
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}
