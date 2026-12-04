import { ArrowUpRight } from 'lucide-react';
import { PROOF_PROJECT } from '../data/workflowData';

export function Footer() {
  return (
    <footer className="border-t border-[#0D7F7B]/35 bg-[#031526] py-8">
      <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-5 sm:flex-row sm:items-center sm:px-8 lg:px-10">
        <div className="flex flex-col gap-1">
          <div className="font-display text-sm font-bold text-[#D7F9EE]">
            ChalzWorkFlow · Ocean Depths Operating Manual
          </div>
          <p className="font-mono text-xs text-[#82B5B0]">
            Sanitized public reference using <code className="text-[#36D9C6]">~/Vault</code> &amp;{' '}
            <code className="text-[#36D9C6]">~/.gemini/config/skills</code>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs font-medium">
          <a
            href={PROOF_PROJECT.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[#36D9C6] hover:underline"
          >
            <span>OxiDIR Live</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <a
            href={PROOF_PROJECT.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[#B6DCD2] hover:text-[#D7F9EE] hover:underline"
          >
            <span>OxiDIR GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
