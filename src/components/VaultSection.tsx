import {
  BookMarked,
  BookOpen,
  CheckCircle2,
  Crown,
  FileText,
  Folder,
  HelpCircle,
  History,
  Home,
  Scale,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from 'lucide-react';

const VAULT_FILES = [
  {
    name: 'Overview.md',
    actor: 'Chief reads on start',
    actorTone:
      'bg-[#0A0A0A] text-white border-[#0A0A0A] dark:bg-white dark:text-[#050505] dark:border-white',
    icon: BookOpen,
  },
  {
    name: 'Decisions.md',
    actor: 'Chief reads on start',
    actorTone:
      'bg-[#0A0A0A] text-white border-[#0A0A0A] dark:bg-white dark:text-[#050505] dark:border-white',
    icon: Scale,
  },
  {
    name: 'Lessons.md',
    actor: 'Archivist writes async',
    actorTone:
      'bg-[#F5F5F5] text-[#262626] border-black/14 dark:bg-white/12 dark:text-[#E5E5E5] dark:border-white/20',
    icon: Sparkles,
  },
  {
    name: 'Session-Log.md',
    actor: 'Archivist writes async',
    actorTone:
      'bg-[#F5F5F5] text-[#262626] border-black/14 dark:bg-white/12 dark:text-[#E5E5E5] dark:border-white/20',
    icon: History,
  },
];

const DECISION_STATUSES = [
  {
    label: 'Fixed by Chalz',
    note: 'Locked operator call',
    icon: CheckCircle2,
    classes:
      'border-[#0A0A0A] bg-[#0A0A0A] text-white dark:border-white dark:bg-white dark:text-[#050505]',
  },
  {
    label: 'Delegated',
    note: 'Owned by agent tier',
    icon: UserCheck,
    classes:
      'border-black/16 bg-white/85 text-[#0A0A0A] dark:border-white/22 dark:bg-white/12 dark:text-white',
  },
  {
    label: 'Unresolved',
    note: 'Needs operator choice',
    icon: HelpCircle,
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
            <BookMarked className="h-3.5 w-3.5 text-[#0284C7] dark:text-[#38BDF8]" aria-hidden="true" />
            <span>Obsidian Vault Memory</span>
          </span>
          <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-[#0A0A0A] dark:text-white sm:text-4xl">
            Persistent Memory Without Bloat
          </h2>
          <p className="mt-1.5 text-sm font-medium text-[#525252] dark:text-[#D4D4D4] sm:text-base">
            Chief reads context at start; Archivist writes milestones in the background.
          </p>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-5 sm:mt-8 lg:grid-cols-12 lg:gap-6">
          {/* Left: Visual Folder Tree Diagram */}
          <div className="glass-panel rounded-[28px] p-5 sm:rounded-[32px] sm:p-6 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 pb-3.5 dark:border-white/12">
              <div className="flex items-center gap-2.5">
                <span className="glass-orb flex h-10 w-10 items-center justify-center rounded-full border border-black/12 bg-white text-[#0A0A0A] dark:border-white/24 dark:bg-white/14 dark:text-white">
                  <Folder className="h-4.5 w-4.5 text-[#D97706] dark:text-[#FBBF24]" aria-hidden="true" />
                </span>
                <span className="font-mono text-sm font-bold text-[#0A0A0A] dark:text-white">
                  ~/Vault/
                </span>
              </div>
              <span className="rounded-full border border-black/14 bg-white/90 px-3 py-0.5 font-mono text-[11px] font-semibold text-[#262626] dark:border-white/20 dark:bg-white/10 dark:text-[#E5E5E5]">
                [[wikilinks]] · #tags
              </span>
            </div>

            <div className="mt-4 space-y-2.5">
              {/* Root Home.md */}
              <div className="flex items-center justify-between gap-2 rounded-2xl border border-black/10 bg-white/85 px-3.5 py-2.5 shadow-2xs dark:border-white/14 dark:bg-white/7">
                <div className="flex items-center gap-2.5">
                  <Home className="h-4 w-4 text-[#0284C7] dark:text-[#38BDF8]" aria-hidden="true" />
                  <span className="font-mono text-xs font-bold text-[#0A0A0A] dark:text-white">
                    Home.md
                  </span>
                </div>
                <span className="rounded-full bg-[#F5F5F5] px-2.5 py-0.5 text-[11px] font-semibold text-[#262626] dark:bg-white/12 dark:text-[#E5E5E5]">
                  Global Vault Index
                </span>
              </div>

              {/* Projects/<AppName>/ Branch */}
              <div className="rounded-3xl border border-black/10 bg-white/60 p-3.5 backdrop-blur-sm dark:border-white/14 dark:bg-white/[0.04]">
                <div className="flex items-center gap-2">
                  <Folder className="h-4 w-4 text-[#D97706] dark:text-[#FBBF24]" aria-hidden="true" />
                  <span className="font-mono text-xs font-bold text-[#0A0A0A] dark:text-white">
                    Projects/&lt;AppName&gt;/
                  </span>
                </div>

                <div className="mt-3 ml-2 space-y-2 border-l-2 border-black/18 pl-3.5 dark:border-white/25 sm:pl-4">
                  {VAULT_FILES.map((file) => {
                    const Icon = file.icon;
                    return (
                      <div
                        key={file.name}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-black/10 bg-white/90 px-3 py-2 shadow-2xs dark:border-white/14 dark:bg-white/8"
                      >
                        <div className="flex items-center gap-2">
                          <Icon className="h-4 w-4 text-[#0284C7] dark:text-[#38BDF8]" aria-hidden="true" />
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

          {/* Right: Actors, Decision Chips, Zero-Secrets Shield */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            {/* Read & Write Actors */}
            <div className="glass-card rounded-3xl p-4">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
                <div className="flex items-center gap-3 rounded-2xl border border-black/10 bg-white/85 p-3 shadow-2xs dark:border-white/14 dark:bg-white/7">
                  <span className="glass-orb flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/14 bg-white text-[#0A0A0A] dark:border-white/24 dark:bg-white/14 dark:text-white">
                    <Crown className="h-5 w-5 text-[#D97706] dark:text-[#FBBF24]" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <span className="block font-display text-sm font-bold text-[#0A0A0A] dark:text-white">
                      Chief Reads on Start
                    </span>
                    <span className="block truncate font-mono text-[11px] text-[#525252] dark:text-[#D4D4D4]">
                      gemini-4-neon → Overview + Decisions
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-2xl border border-black/10 bg-white/85 p-3 shadow-2xs dark:border-white/14 dark:bg-white/7">
                  <span className="glass-orb flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/14 bg-[#F5F5F5] text-[#0A0A0A] dark:border-white/22 dark:bg-white/12 dark:text-white">
                    <FileText className="h-5 w-5 text-[#7C3AED] dark:text-[#A78BFA]" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <span className="block font-display text-sm font-bold text-[#0A0A0A] dark:text-white">
                      Archivist Writes Async
                    </span>
                    <span className="block truncate font-mono text-[11px] text-[#525252] dark:text-[#D4D4D4]">
                      flash high / sol med → background sync
                    </span>
                  </div>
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
                        <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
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
              <span className="glass-orb flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0A0A0A] text-white dark:bg-white dark:text-[#050505]">
                <ShieldCheck className="h-5 w-5 text-[#059669] dark:text-[#34D399]" aria-hidden="true" />
              </span>
              <div>
                <span className="block font-display text-sm font-bold text-[#0A0A0A] dark:text-white">
                  Zero-Secrets Vault Shield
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
