import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { NAV_ITEMS } from '../lib/nav';
import { useActiveSection } from '../lib/useActiveSection';
import { IconMenu, IconX } from './icons';
import { Logo } from './Logo';

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export function SiteHeader() {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection(SECTION_IDS, pathname === '/');

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const close = () => setMenuOpen(false);
  const linkClass = (id: string) =>
    `rounded-md px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-teal-400 ${
      active === id ? 'text-teal-300' : 'text-slate-300 hover:text-white'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/75 backdrop-blur-lg">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.id}
              to={{ pathname: '/', hash: `#${item.id}` }}
              className={linkClass(item.id)}
              aria-current={active === item.id ? 'true' : undefined}
            >
              {item.label}
            </Link>
          ))}
          <Link
            to={{ pathname: '/', hash: '#report' }}
            className="ml-3 rounded-full bg-gradient-to-r from-teal-400 to-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950 shadow-lg shadow-teal-500/20 transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300"
          >
            Report now
          </Link>
        </nav>

        <button
          type="button"
          className="rounded-md p-2 text-slate-300 hover:text-white focus-visible:outline-2 focus-visible:outline-teal-400 md:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="sr-only">{menuOpen ? 'Close menu' : 'Open menu'}</span>
          {menuOpen ? <IconX /> : <IconMenu />}
        </button>
      </div>

      {menuOpen && (
        <nav id="mobile-menu" aria-label="Main" className="border-t border-white/10 px-4 pb-4 md:hidden">
          <ul className="flex flex-col gap-1 pt-3">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <Link
                  to={{ pathname: '/', hash: `#${item.id}` }}
                  onClick={close}
                  className={`block ${linkClass(item.id)}`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <Link
                to={{ pathname: '/', hash: '#report' }}
                onClick={close}
                className="block rounded-lg bg-gradient-to-r from-teal-400 to-cyan-400 px-4 py-2.5 text-center text-sm font-semibold text-slate-950"
              >
                Report now
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
