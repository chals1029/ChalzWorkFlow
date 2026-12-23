import {
  BookMarked,
  BookOpen,
  CheckCircle2,
  Crown,
  FileCode2,
  FileText,
  Folder,
  GitBranch,
  HelpCircle,
  History,
  Home,
  Network,
  Scale,
  ShieldCheck,
  Sparkles,
  Terminal,
  UserCheck,
} from 'lucide-react';

const GRAPHIFY_FILES = [
  {
    name: 'graph.json',
    detail: 'Tree-sitter AST map of real CALLS and IMPORTS edges',
    badge: 'Local Graph',
    icon: GitBranch,
    iconTone: 'text-[#059669] dark:text-[#34D399]',
  },
  {
    name: 'GRAPH_REPORT.md',
    detail: 'Architecture clusters and blast radius summary',
    badge: 'Chief reads on start',
    icon: FileCode2,
    iconTone: 'text-[#0284C7] dark:text-[#38BDF8]',
  },
];

const GRAPHIFY_COMMANDS = [
  '/graphify',
  'graphify explain "<node>"',
  'graphify path "A" "B"',
  'graphify merge-graphs',
];

const VAULT_FILES = [
  {
    name: 'Overview.md',
    actor: 'Chief reads on start',
    primary: true,
    icon: BookOpen,
    iconTone: 'text-[#2563EB] dark:text-[#60A5FA]',
  },
  {
    name: 'Decisions.md',
    actor: 'Chief reads on start',
    primary: true,
    icon: Scale,
    iconTone: 'text-[#0284C7] dark:text-[#38BDF8]',
  },
  {
    name: 'Lessons.md',
    actor: 'Archivist writes async',
    primary: false,
    icon: Sparkles,
    iconTone: 'text-[#7C3AED] dark:text-[#A78BFA]',
  },
  {
    name: 'Session-Log.md',
    actor: 'Archivist writes async',
    primary: false,
    icon: History,
    iconTone: 'text-[#D97706] dark:text-[#FBBF24]',
  },
];

const DECISION_STATUSES = [
  {
    label: 'Fixed by Chalz',
    note: 'Locked operator decision',
    icon: CheckCircle2,
    iconTone: 'text-[#059669] dark:text-[#34D399]',
  },
  {
    label: 'Delegated',
    note: 'Owned by a specialist role',
    icon: UserCheck,
    iconTone: 'text-[#0284C7] dark:text-[#38BDF8]',
  },
  {
    label: 'Unresolved',
    note: 'Waiting on an operator call',
    icon: HelpCircle,
    iconTone: 'text-[#D97706] dark:text-[#FBBF24]',
  },
];

export function VaultSection() {
  return (
    <section
      id="vault"
      className="border-t border-[#E4E4E7] bg-[#FFFFFF] py-16 dark:border-[#27272A] dark:bg-[#09090B] sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-md border border-[#E4E4E7] bg-[#FAFAFA] px-2.5 py-1 font-mono text-xs font-semibold text-[#09090B] dark:border-[#27272A] dark:bg-[#111114] dark:text-[#FAFAFA]">
            <Network className="size-3.5 text-[#059669] dark:text-[#34D399]" aria-hidden="true" />
            <span>Graphify + Obsidian Vault</span>
          </span>
          <h2 className="text-balance mt-3 font-display text-3xl font-bold tracking-tight text-[#09090B] dark:text-[#FAFAFA] sm:text-4xl">
            Two Layer Memory Without Context Bloat
          </h2>
          <p className="text-pretty mt-2 max-w-2xl text-sm leading-relaxed text-[#3F3F46] dark:text-[#D4D4D8] sm:text-base">
            Graphify maps exact code structure locally, while Obsidian stores decisions, lessons,
            and session logs permanently in Markdown.
          </p>
        </div>

        {/* Clean 2-Column Layer Comparison */}
        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {/* Layer 1: Graphify */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#E4E4E7] bg-[#FAFAFA] p-5 dark:border-[#27272A] dark:bg-[#111114] sm:p-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E4E4E7] pb-4 dark:border-[#27272A]">
                <div className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-xl border border-[#E4E4E7] bg-[#FFFFFF] dark:border-[#27272A] dark:bg-[#18181B]">
                    <Network className="size-5 text-[#059669] dark:text-[#34D399]" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="block font-mono text-[11px] font-bold uppercase text-[#52525B] dark:text-[#A1A1AA]">
                      Layer 1 · Code Structure
                    </span>
                    <h3 className="font-mono text-base font-bold text-[#09090B] dark:text-[#FAFAFA]">
                      graphify-out/
                    </h3>
                  </div>
                </div>
                <span className="rounded-md border border-[#E4E4E7] bg-[#FFFFFF] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#3F3F46] dark:border-[#27272A] dark:bg-[#18181B] dark:text-[#D4D4D8]">
                  Tree-sitter · 0 Vector DB
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#3F3F46] dark:text-[#D4D4D8]">
                Traces real function calls and file imports locally so agents understand blast
                radius without blind grepping or vector drift.
              </p>

              <div className="mt-4 space-y-2.5">
                {GRAPHIFY_FILES.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.name}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E4E4E7] bg-[#FFFFFF] px-3.5 py-3 dark:border-[#27272A] dark:bg-[#18181B]"
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <Icon className={`size-4 shrink-0 ${item.iconTone}`} aria-hidden="true" />
                        <div className="min-w-0">
                          <span className="block font-mono text-xs font-bold text-[#09090B] dark:text-[#FAFAFA]">
                            {item.name}
                          </span>
                          <span className="block text-xs text-[#52525B] dark:text-[#A1A1AA]">
                            {item.detail}
                          </span>
                        </div>
                      </div>
                      <span className="rounded-md border border-[#E4E4E7] bg-[#FAFAFA] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#3F3F46] dark:border-[#27272A] dark:bg-[#111114] dark:text-[#D4D4D8]">
                        {item.badge}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 border-t border-[#E4E4E7] pt-4 dark:border-[#27272A]">
              <span className="mb-2 flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase text-[#52525B] dark:text-[#A1A1AA]">
                <Terminal className="size-3.5 text-[#7C3AED] dark:text-[#A78BFA]" aria-hidden="true" />
                <span>Quick Commands</span>
              </span>
              <div className="flex flex-wrap gap-1.5">
                {GRAPHIFY_COMMANDS.map((cmd) => (
                  <code
                    key={cmd}
                    className="rounded-md border border-[#E4E4E7] bg-[#FFFFFF] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#09090B] dark:border-[#27272A] dark:bg-[#18181B] dark:text-[#FAFAFA]"
                  >
                    {cmd}
                  </code>
                ))}
              </div>
            </div>
          </div>

          {/* Layer 2: Obsidian Vault */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#E4E4E7] bg-[#FAFAFA] p-5 dark:border-[#27272A] dark:bg-[#111114] sm:p-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E4E4E7] pb-4 dark:border-[#27272A]">
                <div className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-xl border border-[#E4E4E7] bg-[#FFFFFF] dark:border-[#27272A] dark:bg-[#18181B]">
                    <BookMarked className="size-5 text-[#7C3AED] dark:text-[#A78BFA]" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="block font-mono text-[11px] font-bold uppercase text-[#52525B] dark:text-[#A1A1AA]">
                      Layer 2 · Session Memory
                    </span>
                    <h3 className="font-mono text-base font-bold text-[#09090B] dark:text-[#FAFAFA]">
                      ~/Vault/
                    </h3>
                  </div>
                </div>
                <span className="rounded-md border border-[#E4E4E7] bg-[#FFFFFF] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#3F3F46] dark:border-[#27272A] dark:bg-[#18181B] dark:text-[#D4D4D8]">
                  [[wikilinks]] · #tags
                </span>
              </div>

              <div className="mt-4 space-y-2.5">
                <div className="flex items-center justify-between gap-2 rounded-xl border border-[#E4E4E7] bg-[#FFFFFF] px-3.5 py-2.5 dark:border-[#27272A] dark:bg-[#18181B]">
                  <div className="flex items-center gap-2.5">
                    <Home className="size-4 text-[#0284C7] dark:text-[#38BDF8]" aria-hidden="true" />
                    <span className="font-mono text-xs font-bold text-[#09090B] dark:text-[#FAFAFA]">
                      Home.md
                    </span>
                  </div>
                  <span className="font-mono text-[11px] font-medium text-[#52525B] dark:text-[#A1A1AA]">
                    Global Vault Index
                  </span>
                </div>

                <div className="rounded-xl border border-[#E4E4E7] bg-[#FFFFFF] p-3.5 dark:border-[#27272A] dark:bg-[#18181B]">
                  <div className="flex items-center gap-2">
                    <Folder className="size-4 text-[#D97706] dark:text-[#FBBF24]" aria-hidden="true" />
                    <span className="font-mono text-xs font-bold text-[#09090B] dark:text-[#FAFAFA]">
                      Projects/&lt;AppName&gt;/
                    </span>
                  </div>

                  <div className="mt-3 ml-2 space-y-2 border-l-2 border-[#E4E4E7] pl-3.5 dark:border-[#27272A]">
                    {VAULT_FILES.map((file) => {
                      const Icon = file.icon;
                      return (
                        <div
                          key={file.name}
                          className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#E4E4E7] bg-[#FAFAFA] px-3 py-2 dark:border-[#27272A] dark:bg-[#111114]"
                        >
                          <div className="flex items-center gap-2">
                            <Icon className={`size-4 ${file.iconTone}`} aria-hidden="true" />
                            <span className="font-mono text-xs font-semibold text-[#09090B] dark:text-[#FAFAFA]">
                              {file.name}
                            </span>
                          </div>
                          <span
                            className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                              file.primary
                                ? 'bg-[#09090B] text-white dark:bg-[#FAFAFA] dark:text-[#09090B]'
                                : 'border border-[#E4E4E7] bg-[#FFFFFF] text-[#52525B] dark:border-[#27272A] dark:bg-[#18181B] dark:text-[#A1A1AA]'
                            }`}
                          >
                            {file.actor}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 3 Clear Summary Cards */}
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
          {/* Read / Write Ownership */}
          <div className="rounded-2xl border border-[#E4E4E7] bg-[#FAFAFA] p-5 dark:border-[#27272A] dark:bg-[#111114]">
            <span className="font-mono text-[11px] font-bold uppercase text-[#52525B] dark:text-[#A1A1AA]">
              Who Reads &amp; Writes
            </span>
            <div className="mt-3 space-y-3">
              <div className="flex items-start gap-2.5">
                <Crown className="mt-0.5 size-4 shrink-0 text-[#D97706] dark:text-[#FBBF24]" aria-hidden="true" />
                <div>
                  <span className="block text-sm font-bold text-[#09090B] dark:text-[#FAFAFA]">
                    Chief Reads on Start
                  </span>
                  <span className="block text-xs text-[#52525B] dark:text-[#A1A1AA]">
                    Loads GRAPH_REPORT.md, Overview, and Decisions first.
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <FileText className="mt-0.5 size-4 shrink-0 text-[#7C3AED] dark:text-[#A78BFA]" aria-hidden="true" />
                <div>
                  <span className="block text-sm font-bold text-[#09090B] dark:text-[#FAFAFA]">
                    Archivist Writes Async
                  </span>
                  <span className="block text-xs text-[#52525B] dark:text-[#A1A1AA]">
                    Updates Vault and graph notes in the background on Ship.
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Decision Status Tags */}
          <div className="rounded-2xl border border-[#E4E4E7] bg-[#FAFAFA] p-5 dark:border-[#27272A] dark:bg-[#111114]">
            <span className="font-mono text-[11px] font-bold uppercase text-[#52525B] dark:text-[#A1A1AA]">
              Decision Status Tags
            </span>
            <div className="mt-3 space-y-2">
              {DECISION_STATUSES.map((status) => {
                const Icon = status.icon;
                return (
                  <div
                    key={status.label}
                    className="flex items-center justify-between gap-2 rounded-lg border border-[#E4E4E7] bg-[#FFFFFF] px-3 py-2 dark:border-[#27272A] dark:bg-[#18181B]"
                  >
                    <span className="inline-flex items-center gap-2 text-xs font-bold text-[#09090B] dark:text-[#FAFAFA]">
                      <Icon className={`size-4 shrink-0 ${status.iconTone}`} aria-hidden="true" />
                      <span>{status.label}</span>
                    </span>
                    <span className="text-[11px] text-[#52525B] dark:text-[#A1A1AA]">
                      {status.note}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Zero Secrets Rule */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#E4E4E7] bg-[#FAFAFA] p-5 dark:border-[#27272A] dark:bg-[#111114]">
            <div>
              <span className="flex size-10 items-center justify-center rounded-xl bg-[#09090B] dark:bg-[#FAFAFA]">
                <ShieldCheck
                  className="size-5 text-[#34D399] dark:text-[#059669]"
                  aria-hidden="true"
                />
              </span>
              <h3 className="mt-3 font-display text-base font-bold text-[#09090B] dark:text-[#FAFAFA]">
                Zero Secrets Memory Shield
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#3F3F46] dark:text-[#D4D4D8]">
                API keys, OAuth tokens, passwords, and personal OS paths are never written to any
                Vault note or graph export.
              </p>
            </div>
            <span className="mt-3 inline-block font-mono text-[11px] font-semibold text-[#52525B] dark:text-[#A1A1AA]">
              Portable paths only: ~/Vault
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
