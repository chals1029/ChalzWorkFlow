import { FULL_SKILLS } from '../data/realSkillsRaw';
import { GitHubLogo, InstagramLogo, ZeronLogo } from './BrandIcons';

const FOOTER_LINKS = [
  { href: '#architecture', label: 'Architecture' },
  { href: '#models', label: 'Models' },
  { href: '#pipeline', label: 'Pipeline' },
  { href: '#skills', label: `Skills (${FULL_SKILLS.length})` },
  { href: '#vault', label: 'Memory' },
  { href: '#templates', label: 'Templates' },
];

export function Footer() {
  return (
    <footer className="safe-bottom border-t border-black/10 bg-white/76 backdrop-blur-2xl dark:border-white/14 dark:bg-[#050505]/85">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-7 sm:px-6 sm:py-8 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2.5">
            <span className="glass-orb flex h-9 w-9 items-center justify-center rounded-full border border-black/12 bg-gradient-to-br from-white via-[#F5F5F5] to-[#E5E5E5] dark:border-white/25 dark:from-white/18 dark:via-white/8 dark:to-white/4">
              <svg viewBox="0 0 32 32" className="h-4.5 w-4.5" fill="none" aria-hidden="true">
                <path
                  d="M16 7.5L8.5 22.5M16 7.5L23.5 22.5M11.5 22.5H20.5"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  className="text-[#0A0A0A] dark:text-white"
                />
                <circle cx="16" cy="7.5" r="3.2" className="fill-[#0A0A0A] dark:fill-white" />
                <circle cx="8.5" cy="22.5" r="3" className="fill-[#404040] dark:fill-[#D4D4D4]" />
                <circle cx="23.5" cy="22.5" r="3" className="fill-[#737373] dark:fill-[#A3A3A3]" />
              </svg>
            </span>
            <div>
              <span className="block font-display text-sm font-bold text-[#0A0A0A] dark:text-white">
                ChalzWorkFlow
              </span>
              <span className="block text-xs font-medium text-[#525252] dark:text-[#A3A3A3]">
                7 Agent Tiers · 6 Delivery Gates · {FULL_SKILLS.length} Curated Skills
              </span>
            </div>
          </div>

          <span className="glass-pill inline-flex items-center gap-1.5 rounded-full py-1 pr-3 pl-1.5 font-mono text-[11px] font-semibold text-[#0A0A0A] dark:text-white">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#0A0A0A] text-white dark:bg-white dark:text-[#050505]">
              <ZeronLogo className="h-3 w-3" />
            </span>
            <span>ADE: Zeron</span>
          </span>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between lg:justify-end lg:gap-5">
          <nav className="flex flex-wrap gap-x-3 gap-y-1" aria-label="Footer">
            {FOOTER_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="inline-flex min-h-[36px] items-center rounded-full px-2 text-xs font-semibold text-[#525252] transition-colors duration-150 hover:text-[#0A0A0A] dark:text-[#D4D4D4] dark:hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Glossy Frosted Monochrome Social Pills */}
          <div className="flex flex-wrap items-center gap-2">
            <a
              href="https://github.com/chals1029"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-pill btn-tactile inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-[#0A0A0A] hover:border-black/30 dark:text-white dark:hover:border-white/45"
            >
              <GitHubLogo className="h-3.5 w-3.5" />
              <span>@chals1029</span>
            </a>
            <a
              href="https://instagram.com/imnotchalz"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-pill btn-tactile inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-[#0A0A0A] hover:border-black/30 dark:text-white dark:hover:border-white/45"
            >
              <InstagramLogo className="h-3.5 w-3.5" />
              <span>@imnotchalz</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
