import {
  ArrowUpDown,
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
    detail: 'Tree-sitter AST · CALLS & IMPORTS edges',
    badge: 'Local Graph',
    icon: GitBranch,
    iconTone: 'text-[#059669] dark:text-[#34D399]',
  },
  {
    name: 'GRAPH_REPORT.md',
    detail: 'Architecture clusters & blast-radius summary',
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
    actorTone:
      'bg-[#0A0A0A] text-white border-[#0A0A0A] dark:bg-white dark:text-[#050505] dark:border-white',
    icon: BookOpen,
    iconTone: 'text-[#2563EB] dark:text-[#60A5FA]',
  },
  {
    name: 'Decisions.md',
    actor: 'Chief reads on start',
    actorTone:
      'bg-[#0A0A0A] text-white border-[#0A0A0A] dark:bg-white dark:text-[#050505] dark:border-white',
    icon: Scale,
    iconTone: 'text-[#0284C7] dark:text-[#38BDF8]',
  },
  {
    name: 'Lessons.md',
    actor: 'Archivist writes async',
    actorTone:
      'bg-[#F5F5F5] text-[#262626] border-black/14 dark:bg-white/12 dark:text-[#E5E5E5] dark:border-white/20',
    icon: Sparkles,
    iconTone: 'text-[#7C3AED] dark:text-[#A78BFA]',
  },
  {
    name: 'Session-Log.md',
    actor: 'Archivist writes async',
    actorTone:
      'bg-[#F5F5F5] text-[#262626] border-black/14 dark:bg-white/12 dark:text-[#E5E5E5] dark:border-white/20',
    icon: History,
    iconTone: 'text-[#D97706] dark:text-[#FBBF24]',
  },
];

const DECISION_STATUSES = [
  {
    label: 'Fixed by Chalz',
    note: 'Locked operator call',
    icon: CheckCircle2,
    iconTone: 'text-[#34D399] dark:text-[#059669]',
    classes:
      'border-[#0A0A0A] bg-[#0A0A0A] text-white dark:border-white dark:bg-white dark:text-[#050505]',
  },
  {
    label: 'Delegated',
    note: 'Owned by agent tier',
    icon: UserCheck,
    iconTone: 'text-[#0284C7] dark:text-[#38BDF8]',
    classes:
      'border-black/16 bg-white/85 text-[#0A0A0A] dark:border-white/22 dark:bg-white/12 dark:text-white',
  },
  {
    label: 'Unresolved',
    note: 'Needs operator choice',
    icon: HelpCircle,
    iconTone: 'text-[#D97706] dark:text-[#FBBF24]',
    classes:
      'border-dashed border-black/26 bg-[#F5F5F5]/90 text-[#262626] dark:border-white/28 dark:bg-white/6 dark:text-[#D4D4D4]',
  },
];

export function VaultSection() {
  return (
    <section
      id="vault"
      className="mono-band border-t border-black/8 py-14 dark:border-white/10 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div>
          <span className="glass-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 font-mono text-xs font-semibold text-[#0A0A0A] dark:text-white">
            <Network className="h-3.5 w-3.5 text-[#059669] dark:text-[#34D399]" aria-hidden="true" />
            <span>Graphify × Obsidian Vault</span>
          </span>
          <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-[#0A0A0A] dark:text-white sm:text-4xl">
            Graph Memory Without Bloat
          </h2>
          <p className="mt-1.5 text-sm font-medium text-[#525252] dark:text-[#D4D4D4] sm:text-base">
            Graphify maps exact code structure locally; Obsidian persists decisions &amp; lessons across sessions.
          </p>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-5 sm:mt-8 lg:grid-cols-12 lg:gap-6">
          {/* Left: Dual-Layer Graphify + Obsidian Architecture */}
          <div className="glass-panel rounded-[28px] p-5 sm:rounded-[32px] sm:p-6 lg:col-span-7">
            {/* Layer 1: Graphify Code Knowledge Graph */}
            <div className="rounded-3xl border border-black/10 bg-white/75 p-4 backdrop-blur-sm dark:border-white/14 dark:bg-white/[0.05]">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 pb-3 dark:border-white/12">
                <div className="flex items-center gap-2.5">
                  <span className="glass-orb flex h-10 w-10 items-center justify-center rounded-full border border-black/12 bg-white dark:border-white/24 dark:bg-white/14">
                    <Network
                      className="h-4.5 w-4.5 text-[#059669] dark:text-[#34D399]"
                      aria-hidden="true"
                    />
                  </span>
                  <div>
                    <span className="block font-mono text-sm font-bold text-[#0A0A0A] dark:text-white">
                      graphify-out/
                    </span>
                    <span className="block text-[11px] font-medium text-[#525252] dark:text-[#A3A3A3]">
                      Local AST code graph · blast-radius &amp; token savings
                    </span>
                  </div>
                </div>
                <span className="rounded-full border border-black/14 bg-white/90 px-3 py-0.5 font-mono text-[11px] font-semibold text-[#262626] dark:border-white/20 dark:bg-white/10 dark:text-[#E5E5E5]">
                  Tree-sitter · 0 Vector DB
                </span>
              </div>

              <div className="mt-3 space-y-2">
                {GRAPHIFY_FILES.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.name}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-black/10 bg-white/90 px-3 py-2 shadow-2xs dark:border-white/14 dark:bg-white/8"
                    >
                      <div className="flex min-w-0 items-center gap-2">
                        <Icon className={`h-4 w-4 shrink-0 ${item.iconTone}`} aria-hidden="true" />
                        <div className="min-w-0">
                          <span className="block font-mono text-xs font-bold text-[#0A0A0A] dark:text-white">
                            {item.name}
                          </span>
                          <span className="block truncate text-[11px] font-medium text-[#525252] dark:text-[#A3A3A3]">
                            {item.detail}
                          </span>
                        </div>
                      </div>
                      <span className="rounded-full border border-black/14 bg-[#F5F5F5] px-2.5 py-0.5 text-[11px] font-semibold text-[#262626] dark:border-white/20 dark:bg-white/12 dark:text-[#E5E5E5]">
                        {item.badge}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Real Graphify CLI Quick Strip */}
              <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-black/8 pt-2.5 dark:border-white/10">
                <Terminal
                  className="h-3.5 w-3.5 shrink-0 text-[#7C3AED] dark:text-[#A78BFA]"
                  aria-hidden="true"
                />
                {GRAPHIFY_COMMANDS.map((cmd) => (
                  <code
                    key={cmd}
                    className="rounded-full border border-black/12 bg-white/85 px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-[#0A0A0A] dark:border-white/16 dark:bg-white/10 dark:text-[#E5E5E5]"
                  >
                    {cmd}
                  </code>
                ))}
              </div>
            </div>

            {/* Combo Sync Bridge */}
            <div className="my-3 flex items-center justify-center gap-2">
              <span className="h-px flex-1 border-t border-dashed border-black/20 dark:border-white/20" />
              <span className="glass-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10.5px] font-semibold text-[#0A0A0A] dark:text-[#E5E5E5]">
                <ArrowUpDown
                  className="h-3.5 w-3.5 text-[#0284C7] dark:text-[#38BDF8]"
                  aria-hidden="true"
                />
                <span>Exports structural reports into Obsidian wiki</span>
              </span>
              <span className="h-px flex-1 border-t border-dashed border-black/20 dark:border-white/20" />
            </div>

            {/* Layer 2: Obsidian Vault Persistent Memory */}
            <div className="rounded-3xl border border-black/10 bg-white/75 p-4 backdrop-blur-sm dark:border-white/14 dark:bg-white/[0.05]">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 pb-3 dark:border-white/12">
                <div className="flex items-center gap-2.5">
                  <span className="glass-orb flex h-10 w-10 items-center justify-center rounded-full border border-black/12 bg-white dark:border-white/24 dark:bg-white/14">
                    <BookMarked
                      className="h-4.5 w-4.5 text-[#7C3AED] dark:text-[#A78BFA]"
                      aria-hidden="true"
                    />
                  </span>
                  <div>
                    <span className="block font-mono text-sm font-bold text-[#0A0A0A] dark:text-white">
                      ~/Vault/
                    </span>
                    <span className="block text-[11px] font-medium text-[#525252] dark:text-[#A3A3A3]">
                      Human &amp; AI readable Markdown memory
                    </span>
                  </div>
                </div>
                <span className="rounded-full border border-black/14 bg-white/90 px-3 py-0.5 font-mono text-[11px] font-semibold text-[#262626] dark:border-white/20 dark:bg-white/10 dark:text-[#E5E5E5]">
                  [[wikilinks]] · #tags
                </span>
              </div>

              <div className="mt-3 space-y-2.5">
                {/* Root Home.md */}
                <div className="flex items-center justify-between gap-2 rounded-2xl border border-black/10 bg-white/85 px-3.5 py-2.5 shadow-2xs dark:border-white/14 dark:bg-white/7">
                  <div className="flex items-center gap-2.5">
                    <Home
                      className="h-4 w-4 text-[#0284C7] dark:text-[#38BDF8]"
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs font-bold text-[#0A0A0A] dark:text-white">
                      Home.md
                    </span>
                  </div>
                  <span className="rounded-full bg-[#F5F5F5] px-2.5 py-0.5 text-[11px] font-semibold text-[#262626] dark:bg-white/12 dark:text-[#E5E5E5]">
                    Global Vault Index
                  </span>
                </div>

                {/* Projects/<AppName>/ Branch */}
                <div className="rounded-2xl border border-black/10 bg-white/60 p-3 dark:border-white/14 dark:bg-white/[0.04]">
                  <div className="flex items-center gap-2">
                    <Folder
                      className="h-4 w-4 text-[#D97706] dark:text-[#FBBF24]"
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs font-bold text-[#0A0A0A] dark:text-white">
                      Projects/&lt;AppName&gt;/
                    </span>
                  </div>

                  <div className="mt-2.5 ml-2 space-y-2 border-l-2 border-black/18 pl-3.5 dark:border-white/25 sm:pl-4">
                    {VAULT_FILES.map((file) => {
                      const Icon = file.icon;
                      return (
                        <div
                          key={file.name}
                          className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-black/10 bg-white/90 px-3 py-2 shadow-2xs dark:border-white/14 dark:bg-white/8"
                        >
                          <div className="flex items-center gap-2">
                            <Icon className={`h-4 w-4 ${file.iconTone}`} aria-hidden="true" />
                            <span className="font-mono text-xs font-semibold text-[#0A0A0A] dark:text-white">
                              {file.name}
                            </span>
                          </div>
                          <span
                            className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${file.actorTone}`}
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

          {/* Right: Actors, Decision Chips, Zero-Secrets Shield */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            {/* Read & Write Actors */}
            <div className="glass-card rounded-3xl p-4">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
                <div className="flex items-center gap-3 rounded-2xl border border-black/10 bg-white/85 p-3 shadow-2xs dark:border-white/14 dark:bg-white/7">
                  <span className="glass-orb flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/14 bg-white dark:border-white/24 dark:bg-white/14">
                    <Crown
                      className="h-5 w-5 text-[#D97706] dark:text-[#FBBF24]"
                      aria-hidden="true"
                    />
                  </span>
                  <div className="min-w-0">
                    <span className="block font-display text-sm font-bold text-[#0A0A0A] dark:text-white">
                      Chief Reads Both on Start
                    </span>
                    <span className="block truncate font-mono text-[11px] text-[#525252] dark:text-[#D4D4D4]">
                      GRAPH_REPORT.md + Overview &amp; Decisions
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-2xl border border-black/10 bg-white/85 p-3 shadow-2xs dark:border-white/14 dark:bg-white/7">
                  <span className="glass-orb flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/14 bg-[#F5F5F5] dark:border-white/22 dark:bg-white/12">
                    <FileText
                      className="h-5 w-5 text-[#7C3AED] dark:text-[#A78BFA]"
                      aria-hidden="true"
                    />
                  </span>
                  <div className="min-w-0">
                    <span className="block font-display text-sm font-bold text-[#0A0A0A] dark:text-white">
                      Archivist Syncs Async
                    </span>
                    <span className="block truncate font-mono text-[11px] text-[#525252] dark:text-[#D4D4D4]">
                      flash high / sol med → ~/Vault + graphify-out/
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Why the Combo Works */}
            <div className="glass-card rounded-3xl p-4">
              <span className="font-display text-xs font-bold uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]">
                Why Graphify × Obsidian
              </span>
              <div className="mt-3 space-y-2 text-xs font-medium text-[#262626] dark:text-[#D4D4D4]">
                <div className="flex items-start gap-2.5 rounded-2xl border border-black/10 bg-white/80 px-3 py-2.5 dark:border-white/12 dark:bg-white/6">
                  <Network
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#059669] dark:text-[#34D399]"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="font-semibold text-[#0A0A0A] dark:text-white">
                      Exact code edges:
                    </strong>{' '}
                    Traces real <code className="font-mono">CALLS</code> &amp;{' '}
                    <code className="font-mono">IMPORTS</code> without blind grepping or vector drift.
                  </span>
                </div>
                <div className="flex items-start gap-2.5 rounded-2xl border border-black/10 bg-white/80 px-3 py-2.5 dark:border-white/12 dark:bg-white/6">
                  <BookMarked
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#7C3AED] dark:text-[#A78BFA]"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="font-semibold text-[#0A0A0A] dark:text-white">
                      Zero session amnesia:
                    </strong>{' '}
                    Obsidian holds operator calls, lessons, and milestone logs permanently in Markdown.
                  </span>
                </div>
              </div>
            </div>

            {/* Decision Status Chips */}
            <div className="glass-card rounded-3xl p-4">
              <span className="font-display text-xs font-bold uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]">
                Decision Status Tags
              </span>
              <div className="mt-3 flex flex-col gap-2">
                {DECISION_STATUSES.map((status) => {
                  const Icon = status.icon;
                  return (
                    <div
                      key={status.label}
                      className={`flex items-center justify-between gap-2 rounded-full border px-3.5 py-2 ${status.classes}`}
                    >
                      <span className="inline-flex items-center gap-2 text-xs font-bold">
                        <Icon className={`h-4 w-4 shrink-0 ${status.iconTone}`} aria-hidden="true" />
                        <span>{status.label}</span>
                      </span>
                      <span className="text-[11px] font-medium opacity-85">{status.note}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Zero-Secrets Shield */}
            <div className="glass-card flex items-center gap-3 rounded-3xl px-4 py-3.5">
              <span className="glass-orb flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0A0A0A] dark:bg-white">
                <ShieldCheck
                  className="h-5 w-5 text-[#34D399] dark:text-[#059669]"
                  aria-hidden="true"
                />
              </span>
              <div>
                <span className="block font-display text-sm font-bold text-[#0A0A0A] dark:text-white">
                  Zero-Secrets Memory Shield
                </span>
                <span className="block text-xs font-medium text-[#525252] dark:text-[#D4D4D4]">
                  No API keys · No OAuth tokens · No personal paths
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
