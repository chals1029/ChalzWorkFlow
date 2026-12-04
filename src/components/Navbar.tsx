import { useState } from 'react';
import { ArrowDownRight, Menu, X } from 'lucide-react';
import { FULL_SKILLS } from '../data/realSkillsRaw';

const NAV_LINKS = [
  { href: '#architecture', label: 'Architecture' },
  { href: '#models', label: 'Models' },
  { href: '#pipeline', label: 'Pipeline' },
  { href: '#skills', label: 'Skills', badge: String(FULL_SKILLS.length) },
  { href: '#vault', label: 'Vault' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="glass-nav safe-header sticky top-0 z-40">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-[#2861FF] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
      >
        Skip to content
      </a>

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#architecture"
          className="group inline-flex min-h-[44px] items-center gap-2.5 rounded-full pr-2"
        >
          <span className="glass-orb flex h-9 w-9 items-center justify-center rounded-full border border-white/80 bg-gradient-to-br from-[#E6FBFF] via-white to-[#F5F0FF]">
            <svg
              viewBox="0 0 32 32"
              className="h-5 w-5"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M16 7.5L8.5 22.5M16 7.5L23.5 22.5M11.5 22.5H20.5"
                stroke="#2861FF"
                strokeWidth="2.1"
                strokeLinecap="round"
              />
              <circle cx="16" cy="7.5" r="3.2" fill="#2861FF" />
              <circle cx="8.5" cy="22.5" r="3" fill="#0EA5E9" />
              <circle cx="23.5" cy="22.5" r="3" fill="#8B5CF6" />
            </svg>
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-[#0B132B]">
            Chalz<span className="text-[#2861FF]">WorkFlow</span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-semibold text-[#1E293B] transition-colors duration-150 hover:bg-white/75 hover:text-[#0B132B]"
            >
              <span>{item.label}</span>
              {item.badge ? (
                <span className="rounded-full border border-[#2861FF]/20 bg-[#EEF3FF]/90 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#2861FF]">
                  {item.badge}
                </span>
              ) : null}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <a
            href="#templates"
            className="btn-tactile inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#2861FF] px-4.5 py-2 text-sm font-semibold text-white shadow-md shadow-[#2861FF]/25 hover:bg-[#1E52E6]"
          >
            <span>Get Templates</span>
            <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-menu"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="glass-pill btn-tactile inline-flex h-11 w-11 items-center justify-center rounded-full text-[#0B132B] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen ? (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="border-t border-white/70 bg-white/88 px-4 pb-4 pt-3 shadow-xl shadow-[#2861FF]/10 backdrop-blur-2xl md:hidden"
        >
          <div className="flex flex-col gap-1.5">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[46px] items-center justify-between rounded-2xl px-4 py-2.5 text-sm font-semibold text-[#0B132B] active:bg-[#E6FBFF]/80"
              >
                <span>{item.label}</span>
                {item.badge ? (
                  <span className="rounded-full border border-[#2861FF]/20 bg-[#EEF3FF] px-2.5 py-0.5 font-mono text-xs font-semibold text-[#2861FF]">
                    {item.badge}
                  </span>
                ) : null}
              </a>
            ))}
            <a
              href="#templates"
              onClick={() => setMobileOpen(false)}
              className="btn-tactile mt-2 flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#2861FF] px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#2861FF]/25"
            >
              <span>Get Templates</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
