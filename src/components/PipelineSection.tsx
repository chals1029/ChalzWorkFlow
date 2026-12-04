import { useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Layers,
  ShieldAlert,
  SlidersHorizontal,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { DELIVERY_GATES, SIZING_MODES } from '../data/workflowData';

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const GATE_VARIANTS = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? 20 : -20,
  }),
  center: {
    opacity: 1,
    x: 0,
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? -20 : 20,
  }),
};

export function PipelineSection() {
  const [[gateIndex, direction], setGateState] = useState<[number, number]>([0, 1]);
  const [sizingId, setSizingId] = useState<'lean' | 'standard' | 'thorough'>('standard');

  const activeGate = DELIVERY_GATES[gateIndex];
  const activeSizing =
    SIZING_MODES.find((mode) => mode.id === sizingId) ?? SIZING_MODES[1];

  const selectGate = (nextIndex: number) => {
    if (nextIndex === gateIndex) return;
    const bounded = Math.max(0, Math.min(DELIVERY_GATES.length - 1, nextIndex));
    setGateState([bounded, bounded > gateIndex ? 1 : -1]);
  };

  return (
    <section
      id="pipeline"
      aria-labelledby="pipeline-heading"
      className="border-b border-[#0D7F7B]/25 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl">
          <div className="font-mono text-xs font-medium uppercase tracking-widest text-[#36D9C6]">
            02 · Six-Gate Delivery Loop
          </div>
          <h2
            id="pipeline-heading"
            className="mt-2 font-display text-2xl font-bold tracking-tight text-[#D7F9EE] sm:text-3xl"
          >
            From Ambiguity to Verified Ship Without Skipped Checkpoints
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#B6DCD2]">
            Step through each gate or switch the Sizing Simulator between Lean, Standard, and
            Thorough to see which roles and verification checks activate.
          </p>
        </div>

        {/* 6-Gate Stepper Rail with layoutId pill */}
        <div
          role="tablist"
          aria-label="Six delivery gates"
          className="mt-8 grid grid-cols-2 gap-2 rounded-2xl border border-[#0D7F7B]/40 bg-[#041B30]/90 p-2 sm:grid-cols-3 lg:grid-cols-6"
        >
          {DELIVERY_GATES.map((gate, idx) => {
            const isSelected = idx === gateIndex;
            return (
              <button
                key={gate.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => selectGate(idx)}
                className={`relative flex min-h-[52px] flex-col items-start justify-center rounded-xl px-3.5 py-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#36D9C6] ${
                  isSelected ? 'text-[#031526]' : 'text-[#B6DCD2] hover:text-[#D7F9EE]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="gate-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-xl bg-[#36D9C6]"
                    aria-hidden="true"
                  />
                )}
                <span
                  className={`relative z-10 font-mono text-[11px] font-semibold ${
                    isSelected ? 'text-[#031526]/80' : 'text-[#36D9C6]'
                  }`}
                >
                  GATE {gate.step}
                </span>
                <span className="relative z-10 font-display text-sm font-bold leading-tight">
                  {gate.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Side-by-side: Active Gate Inspector + Sizing Gate Simulator */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left 7 cols: Active Gate Detail Card with directional crossfade */}
          <div className="overflow-hidden rounded-2xl border border-[#0D7F7B]/45 bg-[#072E50] p-6 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#0D7F7B]/35 pb-4">
              <div className="flex items-center gap-2.5">
                <span className="rounded-lg bg-[#0A3960] px-2.5 py-1 font-mono text-xs font-semibold text-[#36D9C6]">
                  {activeGate.step} / 06
                </span>
                <span className="font-mono text-xs text-[#82B5B0]">
                  Owner: <strong className="text-[#D7F9EE]">{activeGate.owner}</strong>
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => selectGate(gateIndex - 1)}
                  disabled={gateIndex === 0}
                  aria-label="Previous delivery gate"
                  className="tactile-btn inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg border border-[#0D7F7B]/50 bg-[#041B30] text-[#D7F9EE] hover:border-[#36D9C6] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => selectGate(gateIndex + 1)}
                  disabled={gateIndex === DELIVERY_GATES.length - 1}
                  aria-label="Next delivery gate"
                  className="tactile-btn inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg border border-[#0D7F7B]/50 bg-[#041B30] text-[#D7F9EE] hover:border-[#36D9C6] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="relative mt-5 min-h-[300px]">
              <AnimatePresence mode="popLayout" custom={direction} initial={false}>
                <motion.div
                  key={activeGate.id}
                  custom={direction}
                  variants={GATE_VARIANTS}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                  className="space-y-5"
                >
                  <div>
                    <div className="font-mono text-xs text-[#82B5B0]">
                      Trigger: <span className="text-[#D7F9EE]">{activeGate.trigger}</span>
                    </div>
                    <h3 className="mt-1.5 font-display text-2xl font-bold text-[#D7F9EE]">
                      {activeGate.step} · {activeGate.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#B6DCD2] sm:text-base">
                      {activeGate.summary}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <div className="font-mono text-[11px] uppercase tracking-wider text-[#82B5B0]">
                      Required Gate Actions
                    </div>
                    {activeGate.checklist.map((item) => (
                      <div
                        key={item}
                        className="flex items-start gap-2.5 rounded-xl border border-[#0D7F7B]/30 bg-[#041B30]/75 px-3.5 py-2.5 text-sm text-[#D7F9EE]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#36D9C6]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-[#36D9C6]/35 bg-[#041B30]/80 p-3.5">
                      <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#36D9C6]">
                        <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Exit Artifact</span>
                      </div>
                      <p className="mt-1.5 text-xs font-medium leading-relaxed text-[#D7F9EE]">
                        {activeGate.exitArtifact}
                      </p>
                    </div>

                    <div className="rounded-xl border border-[#F4C97A]/35 bg-[#031526]/85 p-3.5">
                      <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#F4C97A]">
                        <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Failure / Recurring Rule</span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#F4C97A]">
                        {activeGate.failureRule}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Right 5 cols: Interactive Sizing Gate Simulator */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#0D7F7B]/45 bg-[#062A4A]/72 p-6 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <SlidersHorizontal
                    className="h-4 w-4 text-[#36D9C6]"
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-lg font-bold text-[#D7F9EE]">
                    Sizing Gate Simulator
                  </h3>
                </div>
                <span className="rounded-md border border-[#36D9C6]/40 bg-[#36D9C6]/10 px-2 py-0.5 font-mono text-[11px] text-[#36D9C6]">
                  Default: standard
                </span>
              </div>

              <div
                role="radiogroup"
                aria-label="Select sizing gate mode"
                className="mt-4 grid grid-cols-3 gap-2"
              >
                {SIZING_MODES.map((mode) => {
                  const selected = mode.id === sizingId;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => setSizingId(mode.id)}
                      className={`tactile-btn min-h-[42px] rounded-xl border px-3 py-2 font-display text-sm font-semibold ${
                        selected
                          ? 'border-[#36D9C6] bg-[#36D9C6] text-[#031526]'
                          : 'border-[#0D7F7B]/45 bg-[#041B30] text-[#B6DCD2] hover:border-[#36D9C6]/60 hover:text-[#D7F9EE]'
                      }`}
                    >
                      {mode.label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 rounded-xl border border-[#0D7F7B]/35 bg-[#041B30]/85 p-4">
                <div className="font-mono text-xs font-semibold text-[#36D9C6]">
                  {activeSizing.badge}
                </div>
                <div className="mt-1 font-mono text-xs text-[#82B5B0]">
                  {activeSizing.estimate}
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[#B6DCD2]">
                  {activeSizing.summary}
                </p>
              </div>

              <div className="mt-4 space-y-3">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-[#82B5B0]">
                    Active Roles
                  </div>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {activeSizing.activeRoles.map((role) => (
                      <span
                        key={role}
                        className="rounded-md border border-[#0D7F7B]/45 bg-[#072E50] px-2.5 py-1 font-mono text-[11px] text-[#D7F9EE]"
                      >
                        {role}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-[#82B5B0]">
                    Mandatory Gates
                  </div>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {activeSizing.requiredGates.map((gate) => (
                      <span
                        key={gate}
                        className="rounded-md border border-[#36D9C6]/35 bg-[#031526] px-2.5 py-1 font-mono text-[11px] text-[#36D9C6]"
                      >
                        {gate}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5 space-y-2 border-t border-[#0D7F7B]/30 pt-4 text-xs">
              <div className="flex flex-col gap-0.5">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#82B5B0]">
                  Verification Depth
                </span>
                <span className="text-[#D7F9EE]">{activeSizing.verificationDepth}</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#82B5B0]">
                  Best Fit
                </span>
                <span className="text-[#B6DCD2]">{activeSizing.bestFor}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
