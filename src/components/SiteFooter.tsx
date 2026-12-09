import { Link } from 'react-router';
import { NAV_ITEMS } from '../lib/nav';
import { Logo } from './Logo';

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-slate-950">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div className="space-y-3">
          <Logo />
          <p className="max-w-xs text-sm text-slate-400">
            Every report helps make medicines safer for everyone.
          </p>
        </div>
        <nav aria-label="Footer">
          <h2 className="text-sm font-semibold text-white">Explore</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {[...NAV_ITEMS, { id: 'report', label: 'Report a side effect' }].map((item) => (
              <li key={item.id}>
                <Link
                  to={{ pathname: '/', hash: `#${item.id}` }}
                  className="text-slate-400 hover:text-teal-300 focus-visible:outline-2 focus-visible:outline-teal-400"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="text-sm font-semibold text-white">Medical emergency?</h2>
          <p className="mt-3 text-sm text-slate-400">
            Don’t use this form. Call your local emergency number or see a doctor immediately.
          </p>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} MediSafe Pharma — a fictional company for demonstration purposes.
      </div>
    </footer>
  );
}
