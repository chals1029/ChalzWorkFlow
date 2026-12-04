import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { PROOF_PROJECT } from '../data/workflowData';

const NAV_LINKS = [
  { label: 'Tiers', href: '#tiers' },
  { label: 'Pipeline', href: '#pipeline' },
  { label: 'Skills', href: '#skills' },
  { label: 'Vault', href: '#vault' },
  { label: 'Templates', href: '#templates' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-[#0D7F7B]/35 bg-[#062A4A]/72 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between px-5 sm:px-8 lg:px-10">
        <a
          href="#top"
          className="flex items-center gap-3 rounded-lg py-1 pr-2 text-[#D7F9EE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#36D9C6]"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 36 36"
            className="h-8 w-8 shrink-0"
            fill="none"
          >
            <rect
              x="1"
              y="1"
              width="34"
              height="34"
              rx="9"
              fill="#031526"
              stroke="#0D7F7B"
              strokeWidth="1.5"
            />
            <circle cx="18" cy="18" r="10.5" stroke="#0D7F7B" strokeWidth="1.5" />
            <circle cx="18" cy="18" r="6" stroke="#36D9C6" strokeOpacity="0.65" strokeWidth="1.5" />
            <circle cx="18" cy="18" r="2.75" fill="#36D9C6" />
          </svg>
          <div className="flex flex-col leading-none">
            <span className="font-display text-base font-bold tracking-tight text-[#D7F9EE]">
              ChalzWorkFlow
            </span>
            <span className="font-mono text-[10px] tracking-wider text-[#82B5B0] uppercase">
              Operating Model
            </span>
          </div>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3.5 py-2 text-sm font-medium text-[#B6DCD2] transition-colors hover:bg-[#0A3960]/70 hover:text-[#D7F9EE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#36D9C6]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={PROOF_PROJECT.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="tactile-btn hidden min-h-[40px] items-center gap-1.5 rounded-lg bg-[#36D9C6] px-4 py-2 text-sm font-semibold text-[#031526] shadow-[0_0_24px_-6px_rgba(54,217,198,0.55)] hover:bg-[#5ce5d5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D7F9EE] md:inline-flex"
          >
            <span>Open OxiDIR</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="tactile-btn inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#0D7F7B]/50 bg-[#072E50] text-[#D7F9EE] hover:border-[#36D9C6] md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#36D9C6]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-b border-[#0D7F7B]/50 bg-[#031526] px-5 py-4 shadow-2xl md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[#D7F9EE] hover:bg-[#0A3960] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#36D9C6]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={PROOF_PROJECT.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="tactile-btn mt-2 flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#36D9C6] px-4 py-2.5 text-sm font-semibold text-[#031526] hover:bg-[#5ce5d5]"
            >
              <span>Open OxiDIR</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
