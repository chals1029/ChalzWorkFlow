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

const REPO_URL = 'https://github.com/chals1029/ChalzWorkFlow';

export function Footer() {
  return (
    <footer className="safe-bottom border-t border-[#E4E4E7] bg-[#FFFFFF] dark:border-[#27272A] dark:bg-[#09090B]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex size-9 items-center justify-center rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] dark:border-[#27272A] dark:bg-[#18181B]">
              <svg viewBox="0 0 32 32" className="size-4.5" fill="none" aria-hidden="true">
                <path
                  d="M16 7.5L8.5 22.5M16 7.5L23.5 22.5M11.5 22.5H20.5"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  className="text-[#09090B] dark:text-[#FAFAFA]"
                />
                <circle cx="16" cy="7.5" r="3.2" className="fill-[#09090B] dark:fill-[#FAFAFA]" />
                <circle cx="8.5" cy="22.5" r="3" className="fill-[#52525B] dark:fill-[#A1A1AA]" />
                <circle cx="23.5" cy="22.5" r="3" className="fill-[#71717A]" />
              </svg>
            </span>
            <div>
              <span className="block font-display text-sm font-bold text-[#09090B] dark:text-[#FAFAFA]">
                ChalzWorkFlow
              </span>
              <span className="block text-xs text-[#52525B] dark:text-[#A1A1AA]">
                7 Agent Roles · 6 Review Gates · {FULL_SKILLS.length} Curated Skills
              </span>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E4E7] bg-[#FAFAFA] py-1 pr-3 pl-1.5 font-mono text-[11px] font-semibold text-[#09090B] dark:border-[#27272A] dark:bg-[#111114] dark:text-[#FAFAFA]">
            <span className="flex size-5 items-center justify-center rounded-full bg-[#09090B] text-white dark:bg-[#FAFAFA] dark:text-[#09090B]">
              <ZeronLogo className="size-3" />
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
                className="inline-flex min-h-[36px] items-center rounded-md px-2 text-xs font-semibold text-[#52525B] transition-colors duration-150 hover:text-[#09090B] dark:text-[#A1A1AA] dark:hover:text-[#FAFAFA]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-tactile inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#E4E4E7] bg-[#FAFAFA] px-3 py-1.5 text-xs font-semibold text-[#09090B] hover:border-[#A1A1AA] dark:border-[#27272A] dark:bg-[#111114] dark:text-[#FAFAFA]"
            >
              <GitHubLogo className="size-3.5" />
              <span>GitHub</span>
            </a>
            <a
              href="https://instagram.com/imnotchalz"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-tactile inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#E4E4E7] bg-[#FAFAFA] px-3 py-1.5 text-xs font-semibold text-[#09090B] hover:border-[#A1A1AA] dark:border-[#27272A] dark:bg-[#111114] dark:text-[#FAFAFA]"
            >
              <InstagramLogo className="size-3.5" />
              <span>@imnotchalz</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
