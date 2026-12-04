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
      className="arctic-bloom-band border-t border-[#2861FF]/10 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Sizing Gate Segmented Toggle */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#7EE6FF] bg-[#E6FBFF] px-3 py-1 font-mono text-xs font-semibold text-[#0369A1]">
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>6-Gate Delivery Flow</span>
            </span>
            <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-[#0B132B] sm:text-4xl">
              Explore to Verified Ship
            </h2>
            <p className="mt-1.5 text-sm font-medium text-[#475569] sm:text-base">
              Pick a sizing tier to see which gates and proofs stay active.
            </p>
          </div>

          <div className="glass-card flex flex-wrap items-center gap-2 rounded-2xl p-1.5">
            {SIZING_OPTIONS.map((option) => {
              const selected = sizing === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setSizing(option.id)}
                  aria-pressed={selected}
                  className={[
                    'min-h-[40px] rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors duration-150',
                    selected
                      ? 'bg-[#2861FF] text-white shadow-xs'
                      : 'text-[#334155] hover:bg-[#E6FBFF]/75 hover:text-[#0B132B]',
                  ].join(' ')}
                >
                  <span>{option.label}</span>
                  <span
                    className={`ml-1.5 font-mono text-[10px] ${
                      selected ? 'text-[#E6FBFF]' : 'text-[#64748B]'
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
        <div className="mt-5 flex flex-wrap items-center gap-2 rounded-2xl border border-[#2861FF]/14 bg-white/80 px-4 py-3 backdrop-blur-md">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#2861FF]">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {activeSizing.label} ({activeSizing.eta})
            </span>
          </span>
          <span className="hidden h-4 w-px bg-[#2861FF]/15 sm:inline-block" aria-hidden="true" />
          <div className="flex flex-wrap gap-1.5">
            {activeSizing.checks.map((check) => (
              <span
                key={check}
                className="inline-flex items-center gap-1 rounded-full border border-[#10B981]/25 bg-[#ECFDF5] px-2.5 py-0.5 text-xs font-semibold text-[#047857]"
              >
                <Check className="h-3 w-3" aria-hidden="true" />
                <span>{check}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Horizontal 6-Gate Stepper */}
        <div className="relative mt-7">
          <div
            className="pointer-events-none absolute top-9 right-10 left-10 hidden h-0.5 bg-gradient-to-r from-[#7EE6FF] via-[#2861FF]/45 to-[#C9A6FF] lg:block"
            aria-hidden="true"
          />

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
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
                    'card-interactive relative flex flex-col items-start rounded-2xl border p-3.5 text-left',
                    selected
                      ? 'border-[#2861FF] bg-white ring-2 ring-[#2861FF]/25 shadow-md shadow-[#2861FF]/12'
                      : included
                        ? 'border-[#2861FF]/14 bg-white/85 hover:bg-white'
                        : 'border-slate-200/80 bg-white/45 opacity-60 hover:opacity-90',
                  ].join(' ')}
                >
                  <div className="flex w-full items-center justify-between">
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border ${tone.tileBg} ${tone.tileBorder}`}
                    >
                      <GateIcon icon={gate.icon} className={`h-5 w-5 ${tone.tileIcon}`} />
                    </span>
                    <span className="font-mono text-xs font-bold text-[#64748B]">
                      {gate.code}
                    </span>
                  </div>

                  <span className="mt-3 font-display text-base font-bold text-[#0B132B]">
                    {gate.title}
                  </span>
                  <span className="mt-0.5 truncate text-xs font-medium text-[#64748B]">
                    {included ? gate.owner : 'Optional in Lean'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Focused Gate Detail Card (Directional AnimatePresence popLayout) */}
        <div className="glass-panel mt-6 overflow-hidden rounded-3xl p-5 sm:p-7">
          <AnimatePresence mode="popLayout" custom={direction} initial={false}>
            <motion.div
              key={currentGate.code}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
              className="grid grid-cols-1 gap-6 lg:grid-cols-[1.1fr_1.6fr_1fr] lg:items-center"
            >
              {/* Gate Identity */}
              <div className="flex items-center gap-4">
                <span
                  className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border ${currentTone.tileBg} ${currentTone.tileBorder}`}
                >
                  <GateIcon
                    icon={currentGate.icon}
                    className={`h-7 w-7 ${currentTone.tileIcon}`}
                  />
                </span>
                <div>
                  <span className="font-mono text-xs font-bold tracking-wider text-[#2861FF] uppercase">
                    Gate {currentGate.code} of 06
                  </span>
                  <h3 className="font-display text-2xl font-bold text-[#0B132B]">
                    {currentGate.title}
                  </h3>
                  <div className="mt-1 flex flex-wrap items-center gap-1.5">
                    <span className="rounded-lg bg-[#EEF3FF] px-2 py-0.5 text-xs font-semibold text-[#1E4ED8]">
                      {currentGate.owner}
                    </span>
                    <span className="rounded-lg bg-[#F1F5F9] px-2 py-0.5 font-mono text-xs font-medium text-[#334155]">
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
                    className="flex items-center gap-2 rounded-xl border border-[#2861FF]/12 bg-[#F7FCFF] px-3 py-2.5"
                  >
                    <Sparkles
                      className="h-4 w-4 shrink-0 text-[#2861FF]"
                      aria-hidden="true"
                    />
                    <span className="text-xs font-semibold leading-snug text-[#0B132B]">
                      {point}
                    </span>
                  </div>
                ))}
              </div>

              {/* Exit Proof & Step Navigation */}
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center lg:flex-col lg:items-end">
                <div className="rounded-xl border border-[#10B981]/25 bg-[#ECFDF5] px-3.5 py-2 text-left lg:text-right">
                  <span className="block font-mono text-[10px] font-semibold tracking-wider text-[#059669] uppercase">
                    Exit Proof
                  </span>
                  <span className="text-xs font-bold text-[#065F46]">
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
                    className="btn-tactile inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#2861FF]/18 bg-white text-[#0B132B] hover:border-[#2861FF]/40"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      selectGate((activeIndex + 1) % DELIVERY_GATES.length)
                    }
                    aria-label="Next gate"
                    className="btn-tactile inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#2861FF] text-white shadow-xs hover:bg-[#1E52E6]"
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
