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
  { href: '#vault', label: 'Memory' },
];

const REPO_URL = 'https://github.com/chals1029/ChalzWorkFlow';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isDark, toggleTheme } = useTheme();

  return (
    <header className="safe-header sticky top-0 z-40 border-b border-[#E4E4E7] bg-[#FFFFFF] dark:border-[#27272A] dark:bg-[#09090B]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#09090B] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white dark:focus:bg-[#FAFAFA] dark:focus:text-[#09090B]"
      >
        Skip to content
      </a>

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#architecture"
          className="inline-flex min-h-[44px] items-center gap-2.5 rounded-lg pr-2"
        >
          <span className="flex size-9 items-center justify-center rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] dark:border-[#27272A] dark:bg-[#18181B]">
            <svg viewBox="0 0 32 32" className="size-5" fill="none" aria-hidden="true">
              <path
                d="M16 7.5L8.5 22.5M16 7.5L23.5 22.5M11.5 22.5H20.5"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
                className="text-[#09090B] dark:text-[#FAFAFA]"
              />
              <circle cx="16" cy="7.5" r="3.2" className="fill-[#09090B] dark:fill-[#FAFAFA]" />
              <circle cx="8.5" cy="22.5" r="3" className="fill-[#52525B] dark:fill-[#A1A1AA]" />
              <circle cx="23.5" cy="22.5" r="3" className="fill-[#71717A] dark:fill-[#71717A]" />
            </svg>
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-[#09090B] dark:text-[#FAFAFA]">
            Chalz<span className="text-[#52525B] dark:text-[#A1A1AA]">WorkFlow</span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium text-[#3F3F46] transition-colors duration-150 hover:bg-[#F4F4F5] hover:text-[#09090B] dark:text-[#D4D4D8] dark:hover:bg-[#18181B] dark:hover:text-[#FAFAFA]"
            >
              <span>{item.label}</span>
              {item.badge ? (
                <span className="rounded-md border border-[#E4E4E7] bg-[#F4F4F5] px-1.5 py-0.5 font-mono text-[11px] font-semibold tabular-nums text-[#09090B] dark:border-[#27272A] dark:bg-[#18181B] dark:text-[#FAFAFA]">
                  {item.badge}
                </span>
              ) : null}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="ChalzWorkFlow on GitHub"
            title="View ChalzWorkFlow on GitHub"
            className="btn-tactile inline-flex size-9 items-center justify-center rounded-lg border border-[#E4E4E7] bg-[#FFFFFF] text-[#09090B] hover:border-[#A1A1AA] hover:bg-[#FAFAFA] dark:border-[#27272A] dark:bg-[#111114] dark:text-[#FAFAFA] dark:hover:border-[#52525B]"
          >
            <GitHubLogo className="size-4" />
          </a>

          <a
            href="https://instagram.com/imnotchalz"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram @imnotchalz"
            title="Instagram @imnotchalz"
            className="btn-tactile inline-flex size-9 items-center justify-center rounded-lg border border-[#E4E4E7] bg-[#FFFFFF] hover:border-[#A1A1AA] hover:bg-[#FAFAFA] dark:border-[#27272A] dark:bg-[#111114] dark:hover:border-[#52525B]"
          >
            <InstagramLogo className="size-4" />
          </a>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Dark mode"
            aria-pressed={isDark}
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="btn-tactile inline-flex size-9 items-center justify-center rounded-lg border border-[#E4E4E7] bg-[#FFFFFF] text-[#09090B] hover:border-[#A1A1AA] hover:bg-[#FAFAFA] dark:border-[#27272A] dark:bg-[#111114] dark:text-[#FAFAFA] dark:hover:border-[#52525B]"
          >
            {isDark ? (
              <Sun className="size-4" aria-hidden="true" />
            ) : (
              <Moon className="size-4" aria-hidden="true" />
            )}
          </button>

          <a
            href="#templates"
            className="btn-tactile ml-1 inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#09090B] px-4 py-1.5 text-sm font-semibold text-white hover:bg-[#27272A] dark:bg-[#FAFAFA] dark:text-[#09090B] dark:hover:bg-[#E4E4E7]"
          >
            <span>Get Templates</span>
            <ArrowDownRight className="size-4" aria-hidden="true" />
          </a>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Dark mode"
            aria-pressed={isDark}
            className="btn-tactile inline-flex size-10 items-center justify-center rounded-lg border border-[#E4E4E7] bg-[#FFFFFF] text-[#09090B] dark:border-[#27272A] dark:bg-[#111114] dark:text-[#FAFAFA]"
          >
            {isDark ? (
              <Sun className="size-4" aria-hidden="true" />
            ) : (
              <Moon className="size-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="btn-tactile inline-flex size-10 items-center justify-center rounded-lg border border-[#E4E4E7] bg-[#FFFFFF] text-[#09090B] dark:border-[#27272A] dark:bg-[#111114] dark:text-[#FAFAFA]"
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="border-t border-[#E4E4E7] bg-[#FFFFFF] px-4 pb-4 pt-3 dark:border-[#27272A] dark:bg-[#09090B] lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center justify-between rounded-lg px-3 py-2 text-sm font-semibold text-[#09090B] hover:bg-[#F4F4F5] dark:text-[#FAFAFA] dark:hover:bg-[#18181B]"
              >
                <span>{item.label}</span>
                {item.badge ? (
                  <span className="rounded-md border border-[#E4E4E7] bg-[#F4F4F5] px-2 py-0.5 font-mono text-xs font-semibold tabular-nums text-[#09090B] dark:border-[#27272A] dark:bg-[#18181B] dark:text-[#FAFAFA]">
                    {item.badge}
                  </span>
                ) : null}
              </a>
            ))}

            <div className="mt-2 grid grid-cols-2 gap-2 border-t border-[#E4E4E7] pt-3 dark:border-[#27272A]">
              <a
                href={REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-tactile flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-[#E4E4E7] bg-[#FAFAFA] px-3 py-2 text-xs font-semibold text-[#09090B] dark:border-[#27272A] dark:bg-[#111114] dark:text-[#FAFAFA]"
              >
                <GitHubLogo className="size-4" />
                <span>GitHub Repo</span>
              </a>
              <a
                href="https://instagram.com/imnotchalz"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-tactile flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-[#E4E4E7] bg-[#FAFAFA] px-3 py-2 text-xs font-semibold text-[#09090B] dark:border-[#27272A] dark:bg-[#111114] dark:text-[#FAFAFA]"
              >
                <InstagramLogo className="size-4" />
                <span>@imnotchalz</span>
              </a>
            </div>

            <a
              href="#templates"
              onClick={() => setMobileOpen(false)}
              className="btn-tactile mt-2 flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#09090B] px-4 py-2 text-sm font-semibold text-white dark:bg-[#FAFAFA] dark:text-[#09090B]"
            >
              <span>Get Templates</span>
              <ArrowDownRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
