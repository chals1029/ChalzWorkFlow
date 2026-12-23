import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Blocks,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  FileCheck2,
  Rocket,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react';
import {
  DELIVERY_GATES,
  SIZING_OPTIONS,
  TONE_STYLES,
  type DeliveryGate,
  type SizingTier,
} from '../data/workflowData';

function GateIcon({ icon, className }: { icon: DeliveryGate['icon']; className?: string }) {
  switch (icon) {
    case 'compass':
      return <Compass className={className} aria-hidden="true" />;
    case 'sliders':
      return <SlidersHorizontal className={className} aria-hidden="true" />;
    case 'file-check':
      return <FileCheck2 className={className} aria-hidden="true" />;
    case 'blocks':
      return <Blocks className={className} aria-hidden="true" />;
    case 'shield-check':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'rocket':
      return <Rocket className={className} aria-hidden="true" />;
  }
}

export function PipelineSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [sizing, setSizing] = useState<SizingTier>('standard');
  const shouldReduceMotion = useReducedMotion();

  const currentGate = DELIVERY_GATES[activeIndex];
  const currentTone = TONE_STYLES[currentGate.tone];
  const activeSizing = SIZING_OPTIONS.find((s) => s.id === sizing) ?? SIZING_OPTIONS[1];

  return (
    <section
      id="pipeline"
      className="border-t border-[#E4E4E7] bg-[#FFFFFF] py-16 dark:border-[#27272A] dark:bg-[#09090B] sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-md border border-[#E4E4E7] bg-[#FAFAFA] px-2.5 py-1 font-mono text-xs font-semibold text-[#09090B] dark:border-[#27272A] dark:bg-[#111114] dark:text-[#FAFAFA]">
              <SlidersHorizontal className="size-3.5 text-[#0284C7] dark:text-[#38BDF8]" aria-hidden="true" />
              <span>6 Gate Delivery Flow</span>
            </span>
            <h2 className="text-balance mt-3 font-display text-3xl font-bold tracking-tight text-[#09090B] dark:text-[#FAFAFA] sm:text-4xl">
              From First Question to Verified Ship
            </h2>
            <p className="text-pretty mt-2 max-w-2xl text-sm leading-relaxed text-[#3F3F46] dark:text-[#D4D4D8] sm:text-base">
              Pick a sizing tier to see which gates are required before code goes live.
            </p>
          </div>

          <div className="no-scrollbar snap-rail inline-flex flex-nowrap items-center gap-1 overflow-x-auto rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] p-1 dark:border-[#27272A] dark:bg-[#111114]">
            {SIZING_OPTIONS.map((option) => {
              const selected = sizing === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setSizing(option.id)}
                  aria-pressed={selected}
                  className={[
                    'snap-item shrink-0 whitespace-nowrap min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150',
                    selected
                      ? 'bg-[#09090B] text-white dark:bg-[#FAFAFA] dark:text-[#09090B]'
                      : 'text-[#3F3F46] hover:bg-[#F4F4F5] hover:text-[#09090B] dark:text-[#D4D4D8] dark:hover:bg-[#18181B] dark:hover:text-[#FAFAFA]',
                  ].join(' ')}
                >
                  <span>{option.label}</span>
                  <span
                    className={`ml-1.5 font-mono text-[11px] tabular-nums ${
                      selected
                        ? 'text-white/75 dark:text-[#52525B]'
                        : 'text-[#52525B] dark:text-[#A1A1AA]'
                    }`}
                  >
                    {option.eta}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Sizing Summary Bar */}
        <div className="mt-6 flex flex-wrap items-center gap-2.5 rounded-2xl border border-[#E4E4E7] bg-[#FAFAFA] px-4 py-3 dark:border-[#27272A] dark:bg-[#111114]">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#09090B] dark:text-[#FAFAFA]">
            <Clock className="size-4 text-[#D97706] dark:text-[#FBBF24]" aria-hidden="true" />
            <span>
              {activeSizing.label} ({activeSizing.eta})
            </span>
          </span>
          <span className="hidden h-4 w-px bg-[#E4E4E7] dark:bg-[#27272A] sm:inline-block" aria-hidden="true" />
          <div className="flex flex-wrap gap-2">
            {activeSizing.checks.map((check) => (
              <span
                key={check}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#E4E4E7] bg-[#FFFFFF] px-2.5 py-1 text-xs font-medium text-[#09090B] dark:border-[#27272A] dark:bg-[#18181B] dark:text-[#FAFAFA]"
              >
                <Check className="size-3.5 text-[#059669] dark:text-[#34D399]" aria-hidden="true" />
                <span>{check}</span>
              </span>
            ))}
          </div>
        </div>

        {/* 6 Gate Stepper */}
        <div className="no-scrollbar snap-rail -mx-4 mt-6 flex flex-nowrap gap-3 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0 lg:grid lg:grid-cols-6 lg:overflow-visible lg:pb-0">
          {DELIVERY_GATES.map((gate, idx) => {
            const selected = idx === activeIndex;
            const included = activeSizing.activeGates.includes(gate.step);
            const tone = TONE_STYLES[gate.tone];

            return (
              <button
                key={gate.code}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-current={selected ? 'step' : undefined}
                className={[
                  'snap-item card-interactive flex w-[148px] shrink-0 flex-col items-start rounded-2xl border p-4 text-left lg:w-auto lg:shrink',
                  selected
                    ? 'border-[#09090B] bg-[#09090B] text-white dark:border-[#FAFAFA] dark:bg-[#FAFAFA] dark:text-[#09090B]'
                    : included
                      ? 'border-[#E4E4E7] bg-[#FFFFFF] text-[#09090B] dark:border-[#27272A] dark:bg-[#111114] dark:text-[#FAFAFA]'
                      : 'border-[#E4E4E7] bg-[#FAFAFA] text-[#52525B] opacity-55 hover:opacity-90 dark:border-[#27272A] dark:bg-[#111114] dark:text-[#A1A1AA]',
                ].join(' ')}
              >
                <div className="flex w-full items-center justify-between">
                  <span
                    className={[
                      'flex size-9 items-center justify-center rounded-xl border',
                      selected
                        ? 'border-white/20 bg-white/10 dark:border-black/15 dark:bg-black/10'
                        : `${tone.tileBg} ${tone.tileBorder}`,
                    ].join(' ')}
                  >
                    <GateIcon
                      icon={gate.icon}
                      className={`size-4.5 ${selected ? 'text-white dark:text-[#09090B]' : tone.tileIcon}`}
                    />
                  </span>
                  <span
                    className={`font-mono text-xs font-bold tabular-nums ${
                      selected
                        ? 'text-white/75 dark:text-[#52525B]'
                        : 'text-[#52525B] dark:text-[#A1A1AA]'
                    }`}
                  >
                    {gate.code}
                  </span>
                </div>

                <span className="mt-3 font-display text-base font-bold">{gate.title}</span>
                <span
                  className={`mt-0.5 w-full truncate text-xs ${
                    selected
                      ? 'text-white/80 dark:text-[#3F3F46]'
                      : 'text-[#52525B] dark:text-[#A1A1AA]'
                  }`}
                >
                  {included ? gate.owner : 'Optional in Lean'}
                </span>
              </button>
            );
          })}
        </div>

        {/* Focused Gate Detail Panel */}
        <div className="mt-6 rounded-2xl border border-[#E4E4E7] bg-[#FAFAFA] p-6 dark:border-[#27272A] dark:bg-[#111114] sm:p-7">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={currentGate.code}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: 'easeOut' }}
              className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center"
            >
              {/* Gate Identity */}
              <div className="flex items-start gap-4 lg:col-span-4">
                <span
                  className={`flex size-12 shrink-0 items-center justify-center rounded-xl border bg-[#FFFFFF] dark:bg-[#18181B] ${currentTone.tileBorder}`}
                >
                  <GateIcon icon={currentGate.icon} className={`size-6 ${currentTone.tileIcon}`} />
                </span>
                <div>
                  <span className="font-mono text-xs font-bold uppercase tabular-nums text-[#52525B] dark:text-[#A1A1AA]">
                    Gate {currentGate.code} of 06
                  </span>
                  <h3 className="mt-0.5 font-display text-2xl font-bold text-[#09090B] dark:text-[#FAFAFA]">
                    {currentGate.title}
                  </h3>
                  <div className="mt-2 flex flex-wrap items-center gap-1.5">
                    <span className="rounded-md bg-[#09090B] px-2.5 py-0.5 text-xs font-semibold text-white dark:bg-[#FAFAFA] dark:text-[#09090B]">
                      {currentGate.owner}
                    </span>
                    <span className="rounded-md border border-[#E4E4E7] bg-[#FFFFFF] px-2.5 py-0.5 font-mono text-xs font-medium text-[#3F3F46] dark:border-[#27272A] dark:bg-[#18181B] dark:text-[#D4D4D8]">
                      {currentGate.model}
                    </span>
                  </div>
                </div>
              </div>

              {/* Numbered Readable Checkpoints */}
              <div className="space-y-2.5 lg:col-span-5">
                <span className="block font-mono text-[11px] font-bold uppercase text-[#52525B] dark:text-[#A1A1AA]">
                  What Happens Here
                </span>
                <ol className="space-y-2">
                  {currentGate.checkpoints.map((point, idx) => (
                    <li
                      key={point}
                      className="flex items-center gap-3 rounded-xl border border-[#E4E4E7] bg-[#FFFFFF] px-3.5 py-2.5 text-sm font-medium text-[#09090B] dark:border-[#27272A] dark:bg-[#18181B] dark:text-[#FAFAFA]"
                    >
                      <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-[#F4F4F5] font-mono text-[11px] font-bold tabular-nums text-[#09090B] dark:bg-[#27272A] dark:text-[#FAFAFA]">
                        {idx + 1}
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Required Exit Proof & Step Navigation */}
              <div className="flex flex-col justify-between gap-4 border-t border-[#E4E4E7] pt-4 dark:border-[#27272A] lg:col-span-3 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
                <div>
                  <span className="block font-mono text-[11px] font-bold uppercase text-[#52525B] dark:text-[#A1A1AA]">
                    Required Proof to Pass
                  </span>
                  <p className="mt-1.5 font-display text-base font-bold text-[#09090B] dark:text-[#FAFAFA]">
                    {currentGate.exitProof}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex(
                        activeIndex === 0 ? DELIVERY_GATES.length - 1 : activeIndex - 1,
                      )
                    }
                    aria-label="Previous gate"
                    className="btn-tactile inline-flex h-10 flex-1 items-center justify-center gap-1 rounded-lg border border-[#E4E4E7] bg-[#FFFFFF] px-3 text-xs font-semibold text-[#09090B] hover:border-[#A1A1AA] dark:border-[#27272A] dark:bg-[#18181B] dark:text-[#FAFAFA]"
                  >
                    <ChevronLeft className="size-4" aria-hidden="true" />
                    <span>Prev</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveIndex((activeIndex + 1) % DELIVERY_GATES.length)}
                    aria-label="Next gate"
                    className="btn-tactile inline-flex h-10 flex-1 items-center justify-center gap-1 rounded-lg bg-[#09090B] px-3 text-xs font-semibold text-white hover:bg-[#27272A] dark:bg-[#FAFAFA] dark:text-[#09090B] dark:hover:bg-[#E4E4E7]"
                  >
                    <span>Next</span>
                    <ChevronRight className="size-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
