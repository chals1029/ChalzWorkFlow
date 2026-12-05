import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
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
  Sparkles,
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

const slideVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? 24 : -24,
  }),
  center: {
    opacity: 1,
    x: 0,
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? -24 : 24,
  }),
};

export function PipelineSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [sizing, setSizing] = useState<SizingTier>('standard');

  const currentGate = DELIVERY_GATES[activeIndex];
  const currentTone = TONE_STYLES[currentGate.tone];
  const activeSizing = SIZING_OPTIONS.find((s) => s.id === sizing) ?? SIZING_OPTIONS[1];

  function selectGate(nextIndex: number) {
    if (nextIndex === activeIndex) return;
    setDirection(nextIndex > activeIndex ? 1 : -1);
    setActiveIndex(nextIndex);
  }

  return (
    <section
      id="pipeline"
      className="mono-band border-t border-black/8 py-14 dark:border-white/10 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Sizing Gate Segmented Toggle */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="glass-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 font-mono text-xs font-semibold text-[#0A0A0A] dark:text-white">
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#0284C7] dark:text-[#38BDF8]" aria-hidden="true" />
              <span>6-Gate Delivery Flow</span>
            </span>
            <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-[#0A0A0A] dark:text-white sm:text-4xl">
              Explore to Verified Ship
            </h2>
            <p className="mt-1.5 text-sm font-medium text-[#525252] dark:text-[#D4D4D4] sm:text-base">
              Pick a sizing tier to see which gates and proofs stay active.
            </p>
          </div>

          <div className="glass-pill no-scrollbar snap-rail -mx-1 flex flex-nowrap items-center gap-1.5 overflow-x-auto rounded-full p-1.5 sm:mx-0 sm:overflow-visible">
            {SIZING_OPTIONS.map((option) => {
              const selected = sizing === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setSizing(option.id)}
                  aria-pressed={selected}
                  className={[
                    'snap-item shrink-0 whitespace-nowrap min-h-[40px] rounded-full px-4 py-2 text-xs font-semibold transition-colors duration-150',
                    selected
                      ? 'bg-[#0A0A0A] text-white shadow-sm dark:bg-white dark:text-[#050505]'
                      : 'text-[#262626] hover:bg-black/6 hover:text-[#0A0A0A] dark:text-[#D4D4D4] dark:hover:bg-white/12 dark:hover:text-white',
                  ].join(' ')}
                >
                  <span>{option.label}</span>
                  <span
                    className={`ml-1.5 font-mono text-[10px] ${
                      selected
                        ? 'text-white/75 dark:text-[#525252]'
                        : 'text-[#525252] dark:text-[#A3A3A3]'
                    }`}
                  >
                    {option.eta}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Sizing Strip */}
        <div className="glass-card mt-5 flex flex-wrap items-center gap-2 rounded-2xl px-4 py-3">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#0A0A0A] dark:text-white">
            <Clock className="h-3.5 w-3.5 text-[#D97706] dark:text-[#FBBF24]" aria-hidden="true" />
            <span>
              {activeSizing.label} ({activeSizing.eta})
            </span>
          </span>
          <span className="hidden h-4 w-px bg-black/15 dark:bg-white/15 sm:inline-block" aria-hidden="true" />
          <div className="flex flex-wrap gap-1.5">
            {activeSizing.checks.map((check) => (
              <span
                key={check}
                className="inline-flex items-center gap-1 rounded-full border border-black/14 bg-white/85 px-2.5 py-0.5 text-xs font-semibold text-[#0A0A0A] dark:border-white/20 dark:bg-white/10 dark:text-[#FAFAFA]"
              >
                <Check className="h-3 w-3 text-[#059669] dark:text-[#34D399]" aria-hidden="true" />
                <span>{check}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Horizontal 6-Gate Stepper: Single-row snap-scroll rail on mobile, 6-col grid on lg+ */}
        <div className="relative mt-6 sm:mt-7">
          <div
            className="pointer-events-none absolute top-9 right-10 left-10 hidden h-px bg-gradient-to-r from-transparent via-black/25 to-transparent dark:via-white/30 lg:block"
            aria-hidden="true"
          />

          <div className="no-scrollbar snap-rail -mx-4 flex flex-nowrap gap-2.5 overflow-x-auto px-4 pb-1 sm:-mx-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-6 lg:gap-3 lg:overflow-visible lg:px-0 lg:pb-0">
            {DELIVERY_GATES.map((gate, idx) => {
              const selected = idx === activeIndex;
              const included = activeSizing.activeGates.includes(gate.step);
              const tone = TONE_STYLES[gate.tone];

              return (
                <button
                  key={gate.code}
                  type="button"
                  onClick={() => selectGate(idx)}
                  aria-current={selected ? 'step' : undefined}
                  className={[
                    'blueprint-node-glass snap-item card-interactive relative flex w-[142px] shrink-0 flex-col items-start rounded-3xl border p-3.5 text-left lg:w-auto lg:shrink',
                    selected
                      ? 'border-[#0A0A0A] ring-2 ring-black/25 dark:border-white/75 dark:ring-white/35'
                      : included
                        ? 'border-white/85 dark:border-white/18'
                        : 'border-white/60 opacity-50 hover:opacity-85 dark:border-white/12',
                  ].join(' ')}
                >
                  <div className="flex w-full items-center justify-between">
                    <span
                      className={`glass-orb flex h-10 w-10 items-center justify-center rounded-full border ${tone.tileBg} ${tone.tileBorder}`}
                    >
                      <GateIcon icon={gate.icon} className={`h-5 w-5 ${tone.tileIcon}`} />
                    </span>
                    <span className="font-mono text-xs font-bold text-[#525252] dark:text-[#A3A3A3]">
                      {gate.code}
                    </span>
                  </div>

                  <span className="mt-3 font-display text-base font-bold text-[#0A0A0A] dark:text-[#FAFAFA]">
                    {gate.title}
                  </span>
                  <span className="mt-0.5 w-full truncate text-xs font-medium text-[#525252] dark:text-[#A3A3A3]">
                    {included ? gate.owner : 'Optional in Lean'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Focused Gate Detail Card (Directional AnimatePresence popLayout) */}
        <div className="glass-panel mt-5 overflow-hidden rounded-[28px] p-5 sm:mt-6 sm:rounded-[32px] sm:p-7">
          <AnimatePresence mode="popLayout" custom={direction} initial={false}>
            <motion.div
              key={currentGate.code}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
              className="grid grid-cols-1 gap-5 lg:grid-cols-[1.1fr_1.6fr_1fr] lg:items-center lg:gap-6"
            >
              {/* Gate Identity */}
              <div className="flex items-center gap-4">
                <span
                  className={`glass-orb flex h-14 w-14 shrink-0 items-center justify-center rounded-full border ${currentTone.tileBg} ${currentTone.tileBorder}`}
                >
                  <GateIcon
                    icon={currentGate.icon}
                    className={`h-7 w-7 ${currentTone.tileIcon}`}
                  />
                </span>
                <div>
                  <span className="font-mono text-xs font-bold tracking-wider text-[#525252] uppercase dark:text-[#A3A3A3]">
                    Gate {currentGate.code} of 06
                  </span>
                  <h3 className="font-display text-2xl font-bold text-[#0A0A0A] dark:text-white">
                    {currentGate.title}
                  </h3>
                  <div className="mt-1 flex flex-wrap items-center gap-1.5">
                    <span className="rounded-full bg-[#0A0A0A] px-2.5 py-0.5 text-xs font-semibold text-white dark:bg-white dark:text-[#050505]">
                      {currentGate.owner}
                    </span>
                    <span className="rounded-full bg-white/85 px-2.5 py-0.5 font-mono text-xs font-medium text-[#262626] dark:bg-white/10 dark:text-[#E5E5E5]">
                      {currentGate.model}
                    </span>
                  </div>
                </div>
              </div>

              {/* Compact Visual Checkpoints */}
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {currentGate.checkpoints.map((point) => (
                  <div
                    key={point}
                    className="flex items-center gap-2 rounded-2xl border border-black/10 bg-white/78 px-3.5 py-2.5 shadow-2xs dark:border-white/14 dark:bg-white/7"
                  >
                    <Sparkles
                      className="h-4 w-4 shrink-0 text-[#0A0A0A] dark:text-white"
                      aria-hidden="true"
                    />
                    <span className="text-xs font-semibold leading-snug text-[#0A0A0A] dark:text-[#FAFAFA]">
                      {point}
                    </span>
                  </div>
                ))}
              </div>

              {/* Exit Proof & Step Navigation */}
              <div className="flex items-center justify-between gap-3 lg:flex-col lg:items-end">
                <div className="rounded-2xl border border-black/16 bg-white/88 px-3.5 py-2 text-left dark:border-white/22 dark:bg-white/10 lg:text-right">
                  <span className="block font-mono text-[10px] font-semibold tracking-wider text-[#525252] uppercase dark:text-[#A3A3A3]">
                    Exit Proof
                  </span>
                  <span className="text-xs font-bold text-[#0A0A0A] dark:text-white">
                    {currentGate.exitProof}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      selectGate(
                        activeIndex === 0 ? DELIVERY_GATES.length - 1 : activeIndex - 1,
                      )
                    }
                    aria-label="Previous gate"
                    className="glass-pill btn-tactile inline-flex h-11 w-11 items-center justify-center rounded-full text-[#0A0A0A] hover:border-black/30 dark:text-white dark:hover:border-white/45"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      selectGate((activeIndex + 1) % DELIVERY_GATES.length)
                    }
                    aria-label="Next gate"
                    className="btn-tactile inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#0A0A0A] text-white shadow-md shadow-black/20 hover:bg-[#262626] dark:bg-white dark:text-[#050505] dark:shadow-white/15 dark:hover:bg-[#E5E5E5]"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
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
