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
      'bg-[#EEF3FF] text-[#1E4ED8] border-[#2861FF]/20 dark:bg-[#2861FF]/22 dark:text-[#BFD7FF] dark:border-[#7EE6FF]/30',
    icon: BookOpen,
    iconColor: 'text-[#2861FF] dark:text-[#7EE6FF]',
  },
  {
    name: 'Decisions.md',
    actor: 'Chief reads on start',
    actorTone:
      'bg-[#EEF3FF] text-[#1E4ED8] border-[#2861FF]/20 dark:bg-[#2861FF]/22 dark:text-[#BFD7FF] dark:border-[#7EE6FF]/30',
    icon: Scale,
    iconColor: 'text-[#0284C7] dark:text-[#7EE6FF]',
  },
  {
    name: 'Lessons.md',
    actor: 'Archivist writes async',
    actorTone:
      'bg-[#F5F0FF] text-[#6D28D9] border-[#C9A6FF]/75 dark:bg-[#C9A6FF]/18 dark:text-[#E5D4FF] dark:border-[#C9A6FF]/38',
    icon: Sparkles,
    iconColor: 'text-[#7C3AED] dark:text-[#D8BFFF]',
  },
  {
    name: 'Session-Log.md',
    actor: 'Archivist writes async',
    actorTone:
      'bg-[#F5F0FF] text-[#6D28D9] border-[#C9A6FF]/75 dark:bg-[#C9A6FF]/18 dark:text-[#E5D4FF] dark:border-[#C9A6FF]/38',
    icon: History,
    iconColor: 'text-[#059669] dark:text-[#6EE7B7]',
  },
];

const DECISION_STATUSES = [
  {
    label: 'Fixed by Chalz',
    note: 'Locked operator call',
    icon: CheckCircle2,
    classes:
      'border-[#2861FF]/25 bg-[#EEF3FF]/90 text-[#1E4ED8] dark:border-[#7EE6FF]/30 dark:bg-[#2861FF]/20 dark:text-[#BFD7FF]',
  },
  {
    label: 'Delegated',
    note: 'Owned by agent tier',
    icon: UserCheck,
    classes:
      'border-[#7EE6FF] bg-[#E6FBFF]/90 text-[#0369A1] dark:border-[#7EE6FF]/35 dark:bg-[#7EE6FF]/15 dark:text-[#E6FBFF]',
  },
  {
    label: 'Unresolved',
    note: 'Needs operator choice',
    icon: HelpCircle,
    classes:
      'border-[#F59E0B]/35 bg-[#FFFBEB]/90 text-[#B45309] dark:border-[#FBBF24]/35 dark:bg-[#F59E0B]/16 dark:text-[#FDE68A]',
  },
];

export function VaultSection() {
  return (
    <section
      id="vault"
      className="arctic-bloom-band border-t border-white/70 py-14 dark:border-white/10 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div>
          <span className="glass-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 font-mono text-xs font-semibold text-[#0369A1] dark:text-[#7EE6FF]">
            <BookMarked className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Obsidian Vault Memory</span>
          </span>
          <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-[#0B132B] dark:text-[#F8FAFC] sm:text-4xl">
            Persistent Memory Without Bloat
          </h2>
          <p className="mt-1.5 text-sm font-medium text-[#334155] dark:text-[#CBD5E1] sm:text-base">
            Chief reads context at start; Archivist writes milestones in the background.
          </p>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-5 sm:mt-8 lg:grid-cols-12 lg:gap-6">
          {/* Left: Visual Folder Tree Diagram */}
          <div className="glass-panel rounded-[28px] p-5 sm:rounded-[32px] sm:p-6 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2861FF]/10 pb-3.5 dark:border-white/12">
              <div className="flex items-center gap-2.5">
                <span className="glass-orb flex h-10 w-10 items-center justify-center rounded-full border border-[#2861FF]/20 bg-[#EEF3FF] text-[#2861FF] dark:border-[#7EE6FF]/35 dark:bg-[#2861FF]/22 dark:text-[#7EE6FF]">
                  <Folder className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <span className="font-mono text-sm font-bold text-[#0B132B] dark:text-[#F8FAFC]">
                  ~/Vault/
                </span>
              </div>
              <span className="rounded-full border border-[#C9A6FF]/80 bg-[#F5F0FF]/90 px-3 py-0.5 font-mono text-[11px] font-semibold text-[#6D28D9] dark:border-[#C9A6FF]/38 dark:bg-[#C9A6FF]/18 dark:text-[#E5D4FF]">
                [[wikilinks]] · #tags
              </span>
            </div>

            <div className="mt-4 space-y-2.5">
              {/* Root Home.md */}
              <div className="flex items-center justify-between gap-2 rounded-2xl border border-white/85 bg-white/80 px-3.5 py-2.5 shadow-2xs dark:border-white/14 dark:bg-white/7">
                <div className="flex items-center gap-2.5">
                  <Home className="h-4 w-4 text-[#2861FF] dark:text-[#7EE6FF]" aria-hidden="true" />
                  <span className="font-mono text-xs font-bold text-[#0B132B] dark:text-[#F8FAFC]">
                    Home.md
                  </span>
                </div>
                <span className="rounded-full bg-[#EEF3FF] px-2.5 py-0.5 text-[11px] font-semibold text-[#1E4ED8] dark:bg-[#2861FF]/25 dark:text-[#BFD7FF]">
                  Global Vault Index
                </span>
              </div>

              {/* Projects/<AppName>/ Branch */}
              <div className="rounded-3xl border border-white/80 bg-white/55 p-3.5 backdrop-blur-sm dark:border-white/14 dark:bg-white/5">
                <div className="flex items-center gap-2">
                  <Folder className="h-4 w-4 text-[#0284C7] dark:text-[#7EE6FF]" aria-hidden="true" />
                  <span className="font-mono text-xs font-bold text-[#0B132B] dark:text-[#F8FAFC]">
                    Projects/&lt;AppName&gt;/
                  </span>
                </div>

                <div className="mt-3 ml-2 space-y-2 border-l-2 border-[#7EE6FF] pl-3.5 dark:border-[#7EE6FF]/45 sm:pl-4">
                  {VAULT_FILES.map((file) => {
                    const Icon = file.icon;
                    return (
                      <div
                        key={file.name}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/85 bg-white/85 px-3 py-2 shadow-2xs dark:border-white/14 dark:bg-white/8"
                      >
                        <div className="flex items-center gap-2">
                          <Icon className={`h-4 w-4 ${file.iconColor}`} aria-hidden="true" />
                          <span className="font-mono text-xs font-semibold text-[#0B132B] dark:text-[#F8FAFC]">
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
                <div className="flex items-center gap-3 rounded-2xl border border-white/85 bg-white/80 p-3 shadow-2xs dark:border-white/14 dark:bg-white/7">
                  <span className="glass-orb flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#2861FF]/20 bg-[#EEF3FF] text-[#2861FF] dark:border-[#7EE6FF]/35 dark:bg-[#2861FF]/22 dark:text-[#7EE6FF]">
                    <Crown className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <span className="block font-display text-sm font-bold text-[#0B132B] dark:text-[#F8FAFC]">
                      Chief Reads on Start
                    </span>
                    <span className="block truncate font-mono text-[11px] text-[#334155] dark:text-[#CBD5E1]">
                      gemini-4-neon → Overview + Decisions
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-2xl border border-white/85 bg-white/80 p-3 shadow-2xs dark:border-white/14 dark:bg-white/7">
                  <span className="glass-orb flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C9A6FF]/75 bg-[#F5F0FF] text-[#7C3AED] dark:border-[#C9A6FF]/40 dark:bg-[#C9A6FF]/20 dark:text-[#D8BFFF]">
                    <FileText className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <span className="block font-display text-sm font-bold text-[#0B132B] dark:text-[#F8FAFC]">
                      Archivist Writes Async
                    </span>
                    <span className="block truncate font-mono text-[11px] text-[#334155] dark:text-[#CBD5E1]">
                      flash high / sol med → background sync
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Decision Status Chips */}
            <div className="glass-card rounded-3xl p-4">
              <span className="font-display text-xs font-bold uppercase tracking-wider text-[#475569] dark:text-[#94A3B8]">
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
                      <span className="text-[11px] font-medium opacity-90">{status.note}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Zero-Secrets Shield */}
            <div className="flex items-center gap-3 rounded-3xl border border-[#10B981]/35 bg-[#ECFDF5]/90 px-4 py-3.5 shadow-sm backdrop-blur-md dark:border-[#34D399]/35 dark:bg-[#10B981]/14">
              <span className="glass-orb flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#059669] dark:bg-[#10B981]/25 dark:text-[#6EE7B7]">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <span className="block font-display text-sm font-bold text-[#065F46] dark:text-[#A7F3D0]">
                  Zero-Secrets Vault Shield
                </span>
                <span className="block text-xs font-medium text-[#047857] dark:text-[#6EE7B7]">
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
