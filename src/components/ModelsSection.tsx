import { useState } from 'react';
import {
  BookMarked,
  Compass,
  Cpu,
  Crown,
  LifeBuoy,
  Lock,
  Palette,
  Server,
  ShieldAlert,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import {
  MODEL_TASK_ASSIGNMENTS,
  TONE_STYLES,
  type HarnessFilter,
  type ModelTaskAssignment,
} from '../data/workflowData';

function TaskIcon({
  icon,
  className,
}: {
  icon: ModelTaskAssignment['icon'];
  className?: string;
}) {
  switch (icon) {
    case 'crown':
      return <Crown className={className} aria-hidden="true" />;
    case 'compass':
      return <Compass className={className} aria-hidden="true" />;
    case 'server':
      return <Server className={className} aria-hidden="true" />;
    case 'palette':
      return <Palette className={className} aria-hidden="true" />;
    case 'cpu':
      return <Cpu className={className} aria-hidden="true" />;
    case 'zap':
      return <Zap className={className} aria-hidden="true" />;
    case 'book':
      return <BookMarked className={className} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'lock':
      return <Lock className={className} aria-hidden="true" />;
    case 'life-buoy':
      return <LifeBuoy className={className} aria-hidden="true" />;
  }
}

const HARNESS_FILTERS: Array<{ id: HarnessFilter; label: string }> = [
  { id: 'all', label: 'All Tasks (10)' },
  { id: 'antigravity', label: 'Antigravity' },
  { id: 'codex', label: 'Codex' },
  { id: 'cursor', label: 'Cursor' },
];

export function ModelsSection() {
  const [filter, setFilter] = useState<HarnessFilter>('all');

  const visibleItems =
    filter === 'all'
      ? MODEL_TASK_ASSIGNMENTS
      : MODEL_TASK_ASSIGNMENTS.filter((item) => item.harnessFilter.includes(filter));

  return (
    <section
      id="models"
      className="arctic-bloom-band-alt border-t border-white/70 py-14 dark:border-white/10 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="glass-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 font-mono text-xs font-semibold text-[#2861FF] dark:text-[#7EE6FF]">
              <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Model Matrix</span>
            </span>
            <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-[#0B132B] dark:text-[#F8FAFC] sm:text-4xl">
              Models by Specific Task
            </h2>
            <p className="mt-1.5 text-sm font-medium text-[#334155] dark:text-[#CBD5E1] sm:text-base">
              Exact harness, model, reasoning level, and guardrail for every role.
            </p>
          </div>

          <div
            className="glass-pill no-scrollbar snap-rail -mx-1 flex flex-nowrap gap-1.5 overflow-x-auto rounded-full p-1.5 sm:mx-0 sm:overflow-visible"
            role="tablist"
            aria-label="Filter models by harness"
          >
            {HARNESS_FILTERS.map((item) => {
              const active = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(item.id)}
                  className={[
                    'snap-item shrink-0 whitespace-nowrap min-h-[38px] rounded-full px-4 py-1.5 text-xs font-semibold transition-colors duration-150',
                    active
                      ? 'bg-[#2861FF] text-white shadow-sm shadow-[#2861FF]/30'
                      : 'text-[#1E293B] hover:bg-white/80 hover:text-[#0B132B] dark:text-[#CBD5E1] dark:hover:bg-white/12 dark:hover:text-white',
                  ].join(' ')}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-4 sm:mt-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {visibleItems.map((item) => {
            const tone = TONE_STYLES[item.tone];
            return (
              <article
                key={item.id}
                className="glass-card card-interactive flex flex-col justify-between rounded-3xl p-4.5"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className={`glass-orb flex h-11 w-11 shrink-0 items-center justify-center rounded-full border ${tone.tileBg} ${tone.tileBorder}`}
                    >
                      <TaskIcon icon={item.icon} className={`h-5 w-5 ${tone.tileIcon}`} />
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold ${tone.pillBg} ${tone.pillBorder} ${tone.pillText}`}
                    >
                      {item.harness}
                    </span>
                  </div>

                  <h3 className="mt-3.5 font-display text-[15px] font-bold leading-snug text-[#0B132B] dark:text-[#F8FAFC]">
                    {item.task}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-[#475569] dark:text-[#94A3B8]">
                    {item.role}
                  </p>

                  <div className="mt-3 rounded-2xl border border-white/80 bg-white/75 px-3 py-2 font-mono text-xs font-semibold text-[#0B132B] shadow-2xs dark:border-white/14 dark:bg-white/8 dark:text-[#E6FBFF]">
                    {item.model}
                  </div>
                </div>

                <div className="mt-3.5 space-y-2 border-t border-[#2861FF]/10 pt-3 dark:border-white/10">
                  <div className="flex flex-wrap gap-1.5">
                    <span className="rounded-full bg-[#E6FBFF] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#0369A1] dark:bg-[#7EE6FF]/16 dark:text-[#7EE6FF]">
                      {item.reasoning}
                    </span>
                    <span className="rounded-full bg-white/85 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#1E293B] dark:bg-white/10 dark:text-[#E2E8F0]">
                      {item.permission}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#1E293B] dark:text-[#CBD5E1]">
                    <ShieldAlert
                      className="h-3.5 w-3.5 shrink-0 text-[#2861FF] dark:text-[#7EE6FF]"
                      aria-hidden="true"
                    />
                    <span className="truncate">{item.guardrail}</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
