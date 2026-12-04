import { ArrowRight, Copy, Compass } from 'lucide-react';
import { motion } from 'motion/react';
import { HeroCommandGraph } from './AgentCommandGraph';

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100svh-64px)] items-center border-b border-[#0D7F7B]/25 py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto grid w-full max-w-[1200px] grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-10">
        {/* Left 5 cols: Editorial Thesis + CTAs + Telemetry */}
        <div className="lg:col-span-5">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0, ease: EASE_OUT_EXPO }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#0D7F7B]/50 bg-[#072E50]/90 px-3.5 py-1.5 font-mono text-xs font-medium text-[#36D9C6]">
              <Compass className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Zeron Multi-Agent Operating System</span>
            </div>

            <h1 className="mt-5 font-display text-3xl font-bold tracking-tight text-[#D7F9EE] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
              One Chief. Seven Specialized Tiers. Zero Ungated Ships.
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.09, ease: EASE_OUT_EXPO }}
            className="mt-4 text-base leading-relaxed text-[#B6DCD2] sm:text-[17px]"
          >
            ChalzWorkFlow replaces ad-hoc prompting with a deterministic six-gate delivery loop:
            Chief routes strategy, Builders ship UI and Rust/Systems in parallel, Archivist syncs{' '}
            <code className="rounded bg-[#0A3960] px-1.5 py-0.5 font-mono text-xs text-[#36D9C6]">
              ~/Vault
            </code>{' '}
            async, and a read-only Gatekeeper blocks unsafe releases.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.155, ease: EASE_OUT_EXPO }}
            className="mt-7"
          >
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#pipeline"
                className="tactile-btn inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#36D9C6] px-5 py-2.5 text-sm font-semibold text-[#031526] shadow-[0_0_28px_-6px_rgba(54,217,198,0.55)] hover:bg-[#5ce5d5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D7F9EE]"
              >
                <span>Explore Pipeline</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#templates"
                className="tactile-btn inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#0D7F7B]/65 bg-[#072E50]/75 px-5 py-2.5 text-sm font-semibold text-[#D7F9EE] hover:border-[#36D9C6] hover:bg-[#0A3960] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#36D9C6]"
              >
                <Copy className="h-4 w-4 text-[#36D9C6]" aria-hidden="true" />
                <span>Copy Starter Rules</span>
              </a>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-2.5 border-t border-[#0D7F7B]/35 pt-5 sm:grid-cols-3">
              <div className="rounded-lg border border-[#0D7F7B]/30 bg-[#041B30]/75 px-3 py-2.5">
                <div className="font-mono text-sm font-semibold text-[#36D9C6]">7 Agent Roles</div>
                <div className="mt-0.5 font-mono text-[11px] text-[#82B5B0]">
                  Chief to Standby
                </div>
              </div>
              <div className="rounded-lg border border-[#0D7F7B]/30 bg-[#041B30]/75 px-3 py-2.5">
                <div className="font-mono text-sm font-semibold text-[#36D9C6]">
                  Max 2 Skills / Task
                </div>
                <div className="mt-0.5 font-mono text-[11px] text-[#82B5B0]">
                  38 Routed Catalog
                </div>
              </div>
              <div className="rounded-lg border border-[#0D7F7B]/30 bg-[#041B30]/75 px-3 py-2.5">
                <div className="font-mono text-sm font-semibold text-[#36D9C6]">
                  Read-Only Gatekeeper
                </div>
                <div className="mt-0.5 font-mono text-[11px] text-[#82B5B0]">
                  Findings Before Push
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right 7 cols: Interactive Agent Command Graph */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.205, ease: EASE_OUT_EXPO }}
          className="lg:col-span-7"
        >
          <HeroCommandGraph />
        </motion.div>
      </div>
    </section>
  );
}
