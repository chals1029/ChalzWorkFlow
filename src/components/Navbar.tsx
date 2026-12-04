import { useState } from 'react';
import { ArrowDownRight, Menu, Moon, Sun, X } from 'lucide-react';
import { FULL_SKILLS } from '../data/realSkillsRaw';
import { useTheme } from '../hooks/useTheme';
import { GitHubLogo, InstagramLogo } from './BrandIcons';

const NAV_LINKS = [
  { href: '#architecture', label: 'Architecture' },
  { href: '#models', label: 'Models' },
  { href: '#pipeline', label: 'Pipeline' },
  { href: '#skills', label: 'Skills', badge: String(FULL_SKILLS.length) },
  { href: '#vault', label: 'Vault' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isDark, toggleTheme } = useTheme();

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
          <span className="glass-orb flex h-9 w-9 items-center justify-center rounded-full border border-white/80 bg-gradient-to-br from-[#E6FBFF] via-white to-[#F5F0FF] dark:border-white/25 dark:from-[#2861FF]/30 dark:via-white/10 dark:to-[#C9A6FF]/25">
            <svg
              viewBox="0 0 32 32"
              className="h-5 w-5"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M16 7.5L8.5 22.5M16 7.5L23.5 22.5M11.5 22.5H20.5"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
                className="text-[#2861FF] dark:text-[#E6FBFF]"
              />
              <circle cx="16" cy="7.5" r="3.2" fill="#2861FF" className="dark:fill-[#7EE6FF]" />
              <circle cx="8.5" cy="22.5" r="3" fill="#0EA5E9" className="dark:fill-[#2861FF]" />
              <circle cx="23.5" cy="22.5" r="3" fill="#8B5CF6" className="dark:fill-[#C9A6FF]" />
            </svg>
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-[#0B132B] dark:text-[#F8FAFC]">
            Chalz<span className="text-[#2861FF] dark:text-[#7EE6FF]">WorkFlow</span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-semibold text-[#1E293B] transition-colors duration-150 hover:bg-white/75 hover:text-[#0B132B] dark:text-[#CBD5E1] dark:hover:bg-white/10 dark:hover:text-white"
            >
              <span>{item.label}</span>
              {item.badge ? (
                <span className="rounded-full border border-[#2861FF]/20 bg-[#EEF3FF]/90 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#2861FF] dark:border-[#7EE6FF]/30 dark:bg-[#2861FF]/25 dark:text-[#7EE6FF]">
                  {item.badge}
                </span>
              ) : null}
            </a>
          ))}
        </nav>

        {/* Desktop right cluster: Social orbs + Light/Dark toggle + CTA */}
        <div className="hidden items-center gap-2 lg:flex">
          <a
            href="https://github.com/chals1029"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub @chals1029"
            title="GitHub @chals1029"
            className="glass-pill glass-orb btn-tactile inline-flex h-10 w-10 items-center justify-center rounded-full text-[#0B132B] hover:border-[#2861FF]/40 hover:text-[#2861FF] dark:text-[#E6FBFF] dark:hover:border-[#7EE6FF]/50 dark:hover:text-[#7EE6FF]"
          >
            <GitHubLogo className="h-4.5 w-4.5" />
          </a>

          <a
            href="https://instagram.com/imnotchalz"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram @imnotchalz"
            title="Instagram @imnotchalz"
            className="glass-pill glass-orb btn-tactile inline-flex h-10 w-10 items-center justify-center rounded-full text-[#0B132B] hover:border-[#2861FF]/40 hover:text-[#2861FF] dark:text-[#E6FBFF] dark:hover:border-[#C9A6FF]/55 dark:hover:text-[#C9A6FF]"
          >
            <InstagramLogo className="h-4.5 w-4.5" />
          </a>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to Light Arctic Bloom' : 'Switch to Dark Liquid Glass'}
            className="glass-pill glass-orb btn-tactile inline-flex h-10 w-10 items-center justify-center rounded-full text-[#0B132B] hover:border-[#2861FF]/40 dark:text-[#7EE6FF] dark:hover:border-[#7EE6FF]/55"
          >
            {isDark ? (
              <Sun className="h-4.5 w-4.5" aria-hidden="true" />
            ) : (
              <Moon className="h-4.5 w-4.5 text-[#2861FF]" aria-hidden="true" />
            )}
          </button>

          <a
            href="#templates"
            className="btn-tactile ml-1 inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#2861FF] px-4.5 py-2 text-sm font-semibold text-white shadow-md shadow-[#2861FF]/30 hover:bg-[#1E52E6]"
          >
            <span>Get Templates</span>
            <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Mobile / Tablet right controls: Theme toggle + Menu button */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="glass-pill glass-orb btn-tactile inline-flex h-11 w-11 items-center justify-center rounded-full text-[#0B132B] dark:text-[#7EE6FF]"
          >
            {isDark ? (
              <Sun className="h-4.5 w-4.5" aria-hidden="true" />
            ) : (
              <Moon className="h-4.5 w-4.5 text-[#2861FF]" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="glass-pill glass-orb btn-tactile inline-flex h-11 w-11 items-center justify-center rounded-full text-[#0B132B] dark:text-[#F8FAFC]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="border-t border-white/70 bg-white/90 px-4 pb-4 pt-3 shadow-xl shadow-[#2861FF]/10 backdrop-blur-2xl dark:border-white/15 dark:bg-[#080C16]/92 dark:shadow-black/70 lg:hidden"
        >
          <div className="flex flex-col gap-1.5">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[46px] items-center justify-between rounded-2xl px-4 py-2.5 text-sm font-semibold text-[#0B132B] active:bg-[#E6FBFF]/80 dark:text-[#F8FAFC] dark:active:bg-white/10"
              >
                <span>{item.label}</span>
                {item.badge ? (
                  <span className="rounded-full border border-[#2861FF]/20 bg-[#EEF3FF] px-2.5 py-0.5 font-mono text-xs font-semibold text-[#2861FF] dark:border-[#7EE6FF]/30 dark:bg-[#2861FF]/25 dark:text-[#7EE6FF]">
                    {item.badge}
                  </span>
                ) : null}
              </a>
            ))}

            {/* Theme toggle + labeled Social Pills inside mobile drawer */}
            <div className="mt-2 space-y-2 border-t border-[#2861FF]/12 pt-3 dark:border-white/12">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                className="glass-pill btn-tactile flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-[#0B132B] dark:text-[#E6FBFF]"
              >
                {isDark ? (
                  <>
                    <Sun className="h-4 w-4 text-[#7EE6FF]" aria-hidden="true" />
                    <span>Switch to Light Mode</span>
                  </>
                ) : (
                  <>
                    <Moon className="h-4 w-4 text-[#2861FF]" aria-hidden="true" />
                    <span>Switch to Dark Liquid Glass</span>
                  </>
                )}
              </button>

              <div className="grid grid-cols-2 gap-2">
                <a
                  href="https://github.com/chals1029"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-pill btn-tactile flex min-h-[44px] items-center justify-center gap-2 rounded-full px-3 py-2 text-xs font-semibold text-[#0B132B] dark:text-[#E6FBFF]"
                >
                  <GitHubLogo className="h-4 w-4" />
                  <span>@chals1029</span>
                </a>
                <a
                  href="https://instagram.com/imnotchalz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-pill btn-tactile flex min-h-[44px] items-center justify-center gap-2 rounded-full px-3 py-2 text-xs font-semibold text-[#0B132B] dark:text-[#E6FBFF]"
                >
                  <InstagramLogo className="h-4 w-4" />
                  <span>@imnotchalz</span>
                </a>
              </div>
            </div>

            <a
              href="#templates"
              onClick={() => setMobileOpen(false)}
              className="btn-tactile mt-2 flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#2861FF] px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#2861FF]/30"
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
