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
  { id: 'all', label: 'All Roles (10)' },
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
      className="border-t border-[#E4E4E7] bg-[#FAFAFA] py-16 dark:border-[#27272A] dark:bg-[#0D0D10] sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-md border border-[#E4E4E7] bg-[#FFFFFF] px-2.5 py-1 font-mono text-xs font-semibold text-[#09090B] dark:border-[#27272A] dark:bg-[#111114] dark:text-[#FAFAFA]">
              <Cpu className="size-3.5 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
              <span>Model Matrix</span>
            </span>
            <h2 className="text-balance mt-3 font-display text-3xl font-bold tracking-tight text-[#09090B] dark:text-[#FAFAFA] sm:text-4xl">
              Which Model Handles Each Task
            </h2>
            <p className="text-pretty mt-2 max-w-2xl text-sm leading-relaxed text-[#3F3F46] dark:text-[#D4D4D8] sm:text-base">
              Every role has a dedicated harness, model, reasoning level, and safety rule so no
              single model does everything.
            </p>
          </div>

          <div
            className="no-scrollbar snap-rail inline-flex flex-nowrap gap-1 overflow-x-auto rounded-xl border border-[#E4E4E7] bg-[#FFFFFF] p-1 dark:border-[#27272A] dark:bg-[#111114]"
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
                    'snap-item shrink-0 whitespace-nowrap min-h-[36px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150',
                    active
                      ? 'bg-[#09090B] text-white dark:bg-[#FAFAFA] dark:text-[#09090B]'
                      : 'text-[#3F3F46] hover:bg-[#F4F4F5] hover:text-[#09090B] dark:text-[#D4D4D8] dark:hover:bg-[#18181B] dark:hover:text-[#FAFAFA]',
                  ].join(' ')}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Subscriptions Strip */}
        <div className="mt-8">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs font-bold uppercase text-[#3F3F46] dark:text-[#D4D4D8]">
              Active Subscriptions ({TOTAL_SEATS} Seats)
            </span>
            <span className="text-xs text-[#52525B] dark:text-[#A1A1AA]">
              Click a provider to filter roles below
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {SUBSCRIPTIONS.map((sub) => {
              const selected = filter === sub.filterKey;
              return (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => handleToggleSubFilter(sub.filterKey)}
                  aria-pressed={selected}
                  className={[
                    'card-interactive flex w-full flex-col justify-between rounded-2xl border bg-[#FFFFFF] p-5 text-left dark:bg-[#111114]',
                    selected
                      ? 'border-[#09090B] ring-1 ring-[#09090B] dark:border-[#FAFAFA] dark:ring-[#FAFAFA]'
                      : 'border-[#E4E4E7] dark:border-[#27272A]',
                  ].join(' ')}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] dark:border-[#27272A] dark:bg-[#18181B]">
                          <ProviderIcon provider={sub.provider} className="size-5" />
                        </span>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="rounded-md bg-[#09090B] px-2 py-0.5 font-mono text-xs font-bold tabular-nums text-white dark:bg-[#FAFAFA] dark:text-[#09090B]">
                              {sub.seatsLabel}
                            </span>
                            <h3 className="font-display text-base font-bold text-[#09090B] dark:text-[#FAFAFA]">
                              {sub.planName}
                            </h3>
                          </div>
                          <span className="mt-0.5 block font-mono text-xs text-[#52525B] dark:text-[#A1A1AA]">
                            Harness: {sub.harnessLabel}
                          </span>
                        </div>
                      </div>

                      <span
                        className={[
                          'shrink-0 rounded-md border px-2 py-0.5 font-mono text-[11px] font-semibold',
                          selected
                            ? 'border-[#09090B] bg-[#09090B] text-white dark:border-[#FAFAFA] dark:bg-[#FAFAFA] dark:text-[#09090B]'
                            : 'border-[#E4E4E7] bg-[#FAFAFA] text-[#52525B] dark:border-[#27272A] dark:bg-[#18181B] dark:text-[#A1A1AA]',
                        ].join(' ')}
                      >
                        {selected ? 'Active' : 'Filter'}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#3F3F46] dark:text-[#D4D4D8]">
                      {sub.summary}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Spacious, Scannable Role Grid (max 3 columns so every label & value is effortless to read) */}
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {visibleItems.map((item) => {
            const tone = TONE_STYLES[item.tone];
            return (
              <article
                key={item.id}
                className="card-interactive flex flex-col justify-between rounded-2xl border border-[#E4E4E7] bg-[#FFFFFF] p-5 dark:border-[#27272A] dark:bg-[#111114]"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex size-10 shrink-0 items-center justify-center rounded-xl border ${tone.tileBg} ${tone.tileBorder}`}
                      >
                        <TaskIcon icon={item.icon} className={`size-5 ${tone.tileIcon}`} />
                      </span>
                      <div>
                        <h3 className="font-display text-base font-bold leading-snug text-[#09090B] dark:text-[#FAFAFA]">
                          {item.task}
                        </h3>
                        <p className="text-xs font-medium text-[#52525B] dark:text-[#A1A1AA]">
                          Role: {item.role}
                        </p>
                      </div>
                    </div>

                    <span className="shrink-0 rounded-md border border-[#E4E4E7] bg-[#FAFAFA] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#3F3F46] dark:border-[#27272A] dark:bg-[#18181B] dark:text-[#D4D4D8]">
                      {item.harness}
                    </span>
                  </div>

                  {/* Clear Key-Value Spec Table */}
                  <dl className="mt-4 space-y-2 rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] p-3.5 text-xs dark:border-[#27272A] dark:bg-[#18181B]">
                    <div className="flex items-baseline justify-between gap-2">
                      <dt className="font-medium text-[#52525B] dark:text-[#A1A1AA]">Model</dt>
                      <dd className="text-right font-mono font-semibold text-[#09090B] dark:text-[#FAFAFA]">
                        {item.model}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-2 border-t border-[#E4E4E7] pt-2 dark:border-[#27272A]">
                      <dt className="font-medium text-[#52525B] dark:text-[#A1A1AA]">Reasoning</dt>
                      <dd className="text-right font-mono font-semibold text-[#09090B] dark:text-[#FAFAFA]">
                        {item.reasoning}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-2 border-t border-[#E4E4E7] pt-2 dark:border-[#27272A]">
                      <dt className="font-medium text-[#52525B] dark:text-[#A1A1AA]">Access</dt>
                      <dd className="text-right font-mono font-medium text-[#3F3F46] dark:text-[#D4D4D8]">
                        {item.permission}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-4 flex items-start gap-2 border-t border-[#E4E4E7] pt-3 text-xs font-semibold text-[#09090B] dark:border-[#27272A] dark:text-[#FAFAFA]">
                  <ShieldAlert className="mt-0.5 size-4 shrink-0 text-[#52525B] dark:text-[#A1A1AA]" aria-hidden="true" />
                  <span className="leading-snug">{item.guardrail}</span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
