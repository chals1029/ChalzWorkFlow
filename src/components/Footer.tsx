import { FULL_SKILLS } from '../data/realSkillsRaw';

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
    <footer className="safe-bottom border-t border-white/80 bg-white/72 backdrop-blur-2xl">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 py-7 sm:flex-row sm:items-center sm:px-6 sm:py-8 lg:px-8">
        <div className="flex items-center gap-2.5">
          <span className="glass-orb flex h-9 w-9 items-center justify-center rounded-full border border-white/85 bg-gradient-to-br from-[#E6FBFF] via-white to-[#F5F0FF]">
            <svg viewBox="0 0 32 32" className="h-4.5 w-4.5" fill="none" aria-hidden="true">
              <path
                d="M16 7.5L8.5 22.5M16 7.5L23.5 22.5M11.5 22.5H20.5"
                stroke="#2861FF"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <circle cx="16" cy="7.5" r="3.2" fill="#2861FF" />
              <circle cx="8.5" cy="22.5" r="3" fill="#0EA5E9" />
              <circle cx="23.5" cy="22.5" r="3" fill="#8B5CF6" />
            </svg>
          </span>
          <div>
            <span className="block font-display text-sm font-bold text-[#0B132B]">
              ChalzWorkFlow
            </span>
            <span className="block text-xs font-medium text-[#475569]">
              7 Agent Tiers · 6 Delivery Gates · {FULL_SKILLS.length} Curated Skills
            </span>
          </div>
        </div>

        <nav className="flex flex-wrap gap-x-4 gap-y-1.5 sm:gap-x-5" aria-label="Footer">
          {FOOTER_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-[36px] items-center rounded-full px-2 text-xs font-semibold text-[#334155] transition-colors duration-150 hover:text-[#2861FF]"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
