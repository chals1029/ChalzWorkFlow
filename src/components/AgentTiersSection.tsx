import { useState } from 'react';
import { AlertTriangle, Cpu, Lock, ShieldCheck } from 'lucide-react';
import { AGENT_TIERS, TASK_MODEL_ASSIGNMENTS, type TierGroup } from '../data/workflowData';

type GroupFilter = 'all' | TierGroup;

const FILTERS: { id: GroupFilter; label: string }[] = [
  { id: 'all', label: 'All (7)' },
  { id: 'command', label: 'Command & Strategy' },
  { id: 'build', label: 'Build & Run' },
  { id: 'governance', label: 'Memory & Gate' },
];

const GROUP_ACCENT: Record<TierGroup, string> = {
  command: 'border-[#36D9C6]/45 bg-[#36D9C6]/10 text-[#36D9C6]',
  build: 'border-[#7DD3FC]/40 bg-[#7DD3FC]/10 text-[#7DD3FC]',
  governance: 'border-[#F4C97A]/40 bg-[#F4C97A]/10 text-[#F4C97A]',
};

export function AgentTiersSection() {
  const [activeGroup, setActiveGroup] = useState<GroupFilter>('all');

  const visibleTiers =
    activeGroup === 'all'
      ? AGENT_TIERS
      : AGENT_TIERS.filter((tier) => tier.group === activeGroup);

  const gridClass =
    activeGroup === 'governance'
      ? 'grid-cols-1 md:grid-cols-3'
      : 'grid-cols-1 md:grid-cols-2';

  return (
    <section
      id="tiers"
      aria-labelledby="tiers-heading"
      className="border-b border-[#0D7F7B]/25 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="font-mono text-xs font-medium uppercase tracking-widest text-[#36D9C6]">
              01 · Agent Hierarchy
            </div>
            <h2
              id="tiers-heading"
              className="mt-2 font-display text-2xl font-bold tracking-tight text-[#D7F9EE] sm:text-3xl"
            >
              Seven Roles With Explicit Model &amp; Sandbox Boundaries
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#B6DCD2]">
              Every Zeron subagent runs with <code className="rounded bg-[#0A3960] px-1.5 py-0.5 font-mono text-xs text-[#36D9C6]">access: full-access</code>{' '}
              and an explicit sandbox boundary so execution never stalls on approval popups while
              read-only auditors stay strictly non-destructive.
            </p>
          </div>

          {/* Role-group filter pills — immediate updates, zero filter stagger */}
          <div
            role="tablist"
            aria-label="Filter agent tiers by role group"
            className="flex flex-wrap gap-2"
          >
            {FILTERS.map((filter) => {
              const isSelected = activeGroup === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveGroup(filter.id)}
                  className={`tactile-btn min-h-[40px] rounded-xl border px-3.5 py-2 text-xs font-semibold sm:text-sm ${
                    isSelected
                      ? 'border-[#36D9C6] bg-[#36D9C6] text-[#031526]'
                      : 'border-[#0D7F7B]/45 bg-[#072E50] text-[#B6DCD2] hover:border-[#36D9C6]/60 hover:text-[#D7F9EE]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className={`mt-10 grid gap-5 ${gridClass}`}>
          {visibleTiers.map((tier) => {
            const spanChief = activeGroup === 'all' && tier.id === 'chief';
            return (
              <article
                key={tier.id}
                className={`surface-card flex flex-col justify-between rounded-2xl p-6 ${
                  spanChief ? 'md:col-span-2' : ''
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <span
                        className={`inline-flex items-center rounded-md border px-2.5 py-0.5 font-mono text-[11px] font-medium ${GROUP_ACCENT[tier.group]}`}
                      >
                        {tier.groupLabel}
                      </span>
                      <h3 className="mt-2.5 font-display text-xl font-bold text-[#D7F9EE]">
                        {tier.name}
                      </h3>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="inline-flex items-center gap-1 rounded-md border border-[#0D7F7B]/50 bg-[#041B30] px-2.5 py-1 font-mono text-[11px] text-[#36D9C6]">
                        <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                        {tier.access}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-md border border-[#0D7F7B]/40 bg-[#062A4A] px-2.5 py-1 font-mono text-[11px] text-[#B6DCD2]">
                        <Lock className="h-3.5 w-3.5 text-[#82B5B0]" aria-hidden="true" />
                        {tier.sandbox}
                      </span>
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#B6DCD2]">{tier.scope}</p>

                  <div className="mt-4 rounded-xl border border-[#0D7F7B]/35 bg-[#041B30]/80 p-3.5">
                    <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#82B5B0]">
                      <Cpu className="h-3.5 w-3.5 text-[#36D9C6]" aria-hidden="true" />
                      <span>Model Assignment</span>
                    </div>
                    <ul className="mt-1.5 space-y-1 font-mono text-xs text-[#D7F9EE]">
                      {tier.models.map((model) => (
                        <li key={model}>{model}</li>
                      ))}
                    </ul>
                  </div>

                  <ul
                    className={`mt-4 grid gap-2 text-sm text-[#B6DCD2] ${
                      spanChief ? 'md:grid-cols-3 md:gap-4' : ''
                    }`}
                  >
                    {tier.responsibilities.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 rounded-lg border border-[#0D7F7B]/20 bg-[#062A4A]/50 px-3 py-2"
                      >
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#36D9C6]"
                          aria-hidden="true"
                        />
                        <span className="leading-snug">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex items-start gap-2 rounded-xl border border-[#F4C97A]/35 bg-[#031526]/70 px-3.5 py-2.5">
                  <AlertTriangle
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#F4C97A]"
                    aria-hidden="true"
                  />
                  <p className="text-xs leading-relaxed text-[#F4C97A]">
                    <span className="font-mono font-semibold uppercase">Rule: </span>
                    {tier.hardRule}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Specific Task -> Exact Model Routing Table */}
        <div className="mt-12 overflow-hidden rounded-2xl border border-[#0D7F7B]/45 bg-[#062A4A]/70">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#0D7F7B]/35 bg-[#041B30]/90 px-5 py-4">
            <div className="flex items-center gap-2">
              <Cpu className="h-4 w-4 text-[#36D9C6]" aria-hidden="true" />
              <h3 className="font-display text-base font-bold text-[#D7F9EE] sm:text-lg">
                Model Assignment by Specific Task
              </h3>
            </div>
            <span className="font-mono text-xs text-[#82B5B0]">
              10 Task Routes · Deterministic Provider Dispatch
            </span>
          </div>

          <div className="divide-y divide-[#0D7F7B]/25">
            {TASK_MODEL_ASSIGNMENTS.map((row) => (
              <div
                key={row.task}
                className="grid grid-cols-1 gap-2.5 px-5 py-3.5 lg:grid-cols-12 lg:items-center lg:gap-4"
              >
                <div className="text-sm font-medium text-[#D7F9EE] lg:col-span-4">{row.task}</div>
                <div className="flex flex-wrap items-center gap-2 lg:col-span-5">
                  <span className="rounded-md border border-[#36D9C6]/45 bg-[#031526] px-2.5 py-1 font-mono text-xs font-medium text-[#36D9C6]">
                    {row.providerModel}
                  </span>
                  <span className="rounded-md border border-[#0D7F7B]/40 bg-[#041B30] px-2 py-0.5 font-mono text-[11px] text-[#B6DCD2]">
                    {row.reasoningMode}
                  </span>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#82B5B0] lg:col-span-3 lg:justify-end lg:text-right">
                  <span className="font-mono text-[#7DD3FC]">{row.role}</span>
                  <span className="text-[#B6DCD2]">{row.guardrail}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
