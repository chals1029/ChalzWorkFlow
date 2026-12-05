import { useState } from 'react';
import {
  BookMarked,
  Compass,
  Cpu,
  Crown,
  Layers,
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
  SUBSCRIPTIONS,
  TONE_STYLES,
  type HarnessFilter,
  type ModelTaskAssignment,
  type SubscriptionPlan,
} from '../data/workflowData';
import { CursorLogo, GeminiLogo, OpenAILogo } from './BrandIcons';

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

function ProviderIcon({
  provider,
  className,
}: {
  provider: SubscriptionPlan['provider'];
  className?: string;
}) {
  switch (provider) {
    case 'gemini':
      return <GeminiLogo className={className} />;
    case 'openai':
      return <OpenAILogo className={className} />;
    case 'cursor':
      return <CursorLogo className={className} />;
  }
}

const HARNESS_FILTERS: Array<{ id: HarnessFilter; label: string }> = [
  { id: 'all', label: 'All Tasks (10)' },
  { id: 'antigravity', label: 'Antigravity' },
  { id: 'codex', label: 'Codex' },
  { id: 'cursor', label: 'Cursor' },
];

const TOTAL_SEATS = SUBSCRIPTIONS.reduce((sum, s) => sum + s.seats, 0);

export function ModelsSection() {
  const [filter, setFilter] = useState<HarnessFilter>('all');

  const visibleItems =
    filter === 'all'
      ? MODEL_TASK_ASSIGNMENTS
      : MODEL_TASK_ASSIGNMENTS.filter((item) => item.harnessFilter.includes(filter));

  function handleToggleSubFilter(key: Exclude<HarnessFilter, 'all'>) {
    setFilter((prev) => (prev === key ? 'all' : key));
  }

  return (
    <section
      id="models"
      className="mono-band-alt border-t border-black/8 py-14 dark:border-white/10 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="glass-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 font-mono text-xs font-semibold text-[#0A0A0A] dark:text-white">
                <Cpu className="h-3.5 w-3.5 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                <span>Model Matrix</span>
              </span>
              <span className="glass-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs font-semibold text-[#525252] dark:text-[#D4D4D4]">
                <Layers className="h-3.5 w-3.5 text-[#7C3AED] dark:text-[#A78BFA]" aria-hidden="true" />
                <span>4× Gemini · 1× GPT · 1× Cursor</span>
              </span>
            </div>
            <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-[#0A0A0A] dark:text-white sm:text-4xl">
              Models by Specific Task
            </h2>
            <p className="mt-1.5 text-sm font-medium text-[#525252] dark:text-[#D4D4D4] sm:text-base">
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
                      ? 'bg-[#0A0A0A] text-white shadow-sm dark:bg-white dark:text-[#050505]'
                      : 'text-[#262626] hover:bg-black/6 hover:text-[#0A0A0A] dark:text-[#D4D4D4] dark:hover:bg-white/12 dark:hover:text-white',
                  ].join(' ')}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active AI Subscriptions Strip (6 Seats) — clickable to toggle harness filter */}
        <div className="mt-7">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs font-bold tracking-wider text-[#262626] uppercase dark:text-[#D4D4D4]">
              Active Subscriptions ({TOTAL_SEATS} Seats)
            </span>
            <span className="font-mono text-[11px] font-medium text-[#525252] dark:text-[#A3A3A3]">
              Click a subscription to filter roles below
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-3">
            {SUBSCRIPTIONS.map((sub) => {
              const selected = filter === sub.filterKey;
              return (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => handleToggleSubFilter(sub.filterKey)}
                  aria-pressed={selected}
                  className={[
                    'glass-card card-interactive group flex w-full flex-col justify-between rounded-3xl p-4.5 text-left',
                    selected
                      ? 'border-[#0A0A0A] ring-2 ring-black/25 dark:border-white/80 dark:ring-white/35'
                      : '',
                  ].join(' ')}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="glass-orb flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-black/14 bg-white text-[#0A0A0A] dark:border-white/25 dark:bg-white/14 dark:text-white">
                          <ProviderIcon provider={sub.provider} className="h-5 w-5" />
                        </span>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="rounded-full bg-[#0A0A0A] px-2.5 py-0.5 font-mono text-xs font-bold text-white dark:bg-white dark:text-[#050505]">
                              {sub.seatsLabel}
                            </span>
                            <h3 className="font-display text-base font-bold text-[#0A0A0A] dark:text-white">
                              {sub.planName}
                            </h3>
                          </div>
                          <span className="mt-0.5 block font-mono text-[11px] font-medium text-[#525252] dark:text-[#A3A3A3]">
                            Harness: {sub.harnessLabel}
                          </span>
                        </div>
                      </div>

                      <span
                        className={[
                          'shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] font-semibold',
                          selected
                            ? 'border-[#0A0A0A] bg-[#0A0A0A] text-white dark:border-white dark:bg-white dark:text-[#050505]'
                            : 'border-black/14 bg-white/80 text-[#525252] dark:border-white/20 dark:bg-white/10 dark:text-[#D4D4D4]',
                        ].join(' ')}
                      >
                        {selected ? 'Active' : 'Filter'}
                      </span>
                    </div>

                    <p className="mt-3 text-xs leading-relaxed font-medium text-[#262626] dark:text-[#D4D4D4]">
                      {sub.summary}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 10-Card Model Matrix */}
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

                  <h3 className="mt-3.5 font-display text-[15px] font-bold leading-snug text-[#0A0A0A] dark:text-[#FAFAFA]">
                    {item.task}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-[#525252] dark:text-[#A3A3A3]">
                    {item.role}
                  </p>

                  <div className="mt-3 rounded-2xl border border-black/10 bg-white/80 px-3 py-2 font-mono text-xs font-semibold text-[#0A0A0A] shadow-2xs dark:border-white/14 dark:bg-white/8 dark:text-white">
                    {item.model}
                  </div>
                </div>

                <div className="mt-3.5 space-y-2 border-t border-black/8 pt-3 dark:border-white/10">
                  <div className="flex flex-wrap gap-1.5">
                    <span className="rounded-full bg-[#0A0A0A]/8 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#0A0A0A] dark:bg-white/14 dark:text-white">
                      {item.reasoning}
                    </span>
                    <span className="rounded-full bg-white/85 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#262626] dark:bg-white/8 dark:text-[#D4D4D4]">
                      {item.permission}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#262626] dark:text-[#D4D4D4]">
                    <ShieldAlert
                      className="h-3.5 w-3.5 shrink-0 text-[#0A0A0A] dark:text-white"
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
