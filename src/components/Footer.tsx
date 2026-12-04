import { FULL_SKILLS } from '../data/realSkillsRaw';
import { GitHubLogo, InstagramLogo, ZeronLogo } from './BrandIcons';

const FOOTER_LINKS = [
  { href: '#architecture', label: 'Architecture' },
  { href: '#models', label: 'Models' },
  { href: '#pipeline', label: 'Pipeline' },
  { href: '#skills', label: `Skills (${FULL_SKILLS.length})` },
  { href: '#vault', label: 'Vault' },
  { href: '#templates', label: 'Templates' },
];

export function Footer() {
  return (
    <footer className="safe-bottom border-t border-white/80 bg-white/72 backdrop-blur-2xl dark:border-white/14 dark:bg-[#060912]/80">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-7 sm:px-6 sm:py-8 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2.5">
            <span className="glass-orb flex h-9 w-9 items-center justify-center rounded-full border border-white/85 bg-gradient-to-br from-[#E6FBFF] via-white to-[#F5F0FF] dark:border-white/25 dark:from-[#2861FF]/30 dark:via-white/10 dark:to-[#C9A6FF]/25">
              <svg viewBox="0 0 32 32" className="h-4.5 w-4.5" fill="none" aria-hidden="true">
                <path
                  d="M16 7.5L8.5 22.5M16 7.5L23.5 22.5M11.5 22.5H20.5"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  className="text-[#2861FF] dark:text-[#E6FBFF]"
                />
                <circle cx="16" cy="7.5" r="3.2" fill="#2861FF" className="dark:fill-[#7EE6FF]" />
                <circle cx="8.5" cy="22.5" r="3" fill="#0EA5E9" className="dark:fill-[#2861FF]" />
                <circle cx="23.5" cy="22.5" r="3" fill="#8B5CF6" className="dark:fill-[#C9A6FF]" />
              </svg>
            </span>
            <div>
              <span className="block font-display text-sm font-bold text-[#0B132B] dark:text-[#F8FAFC]">
                ChalzWorkFlow
              </span>
              <span className="block text-xs font-medium text-[#475569] dark:text-[#94A3B8]">
                7 Agent Tiers · 6 Delivery Gates · {FULL_SKILLS.length} Curated Skills
              </span>
            </div>
          </div>

          <span className="glass-pill inline-flex items-center gap-1.5 rounded-full py-1 pr-3 pl-1.5 font-mono text-[11px] font-semibold text-[#0B132B] dark:text-[#E6FBFF]">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#0B132B] text-[#E6FBFF] dark:bg-[#E6FBFF] dark:text-[#050608]">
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
                className="inline-flex min-h-[36px] items-center rounded-full px-2 text-xs font-semibold text-[#334155] transition-colors duration-150 hover:text-[#2861FF] dark:text-[#CBD5E1] dark:hover:text-[#7EE6FF]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Glossy Frosted Social Pills */}
          <div className="flex flex-wrap items-center gap-2">
            <a
              href="https://github.com/chals1029"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-pill btn-tactile inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-[#0B132B] hover:border-[#2861FF]/40 dark:text-[#E6FBFF] dark:hover:border-[#7EE6FF]/50"
            >
              <GitHubLogo className="h-3.5 w-3.5" />
              <span>@chals1029</span>
            </a>
            <a
              href="https://instagram.com/imnotchalz"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-pill btn-tactile inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-[#0B132B] hover:border-[#2861FF]/40 dark:text-[#E6FBFF] dark:hover:border-[#C9A6FF]/55"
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
