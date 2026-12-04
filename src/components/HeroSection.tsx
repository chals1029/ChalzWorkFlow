import { motion } from 'motion/react';
import {
  ArrowRight,
  BookMarked,
  CheckCircle2,
  Cpu,
  FileCode2,
  Sparkles,
} from 'lucide-react';
import { FULL_SKILLS } from '../data/realSkillsRaw';
import { ArchitectureDiagram } from './ArchitectureDiagram';

const HERO_STATS = [
  { icon: Cpu, label: '7 Agent Tiers', tone: 'text-[#2861FF] bg-[#EEF3FF] border-[#2861FF]/20' },
  {
    icon: Sparkles,
    label: `${FULL_SKILLS.length} Real Skills`,
    tone: 'text-[#7C3AED] bg-[#F5F0FF] border-[#C9A6FF]/75',
  },
  {
    icon: CheckCircle2,
    label: '6 Delivery Gates',
    tone: 'text-[#059669] bg-[#ECFDF5] border-[#10B981]/25',
  },
  {
    icon: BookMarked,
    label: 'Async Vault',
    tone: 'text-[#0284C7] bg-[#E6FBFF] border-[#7EE6FF]',
  },
];

export function HeroSection() {
  return (
    <section
      id="architecture"
      className="arctic-bloom-hero relative flex min-h-[calc(100svh-4rem)] items-center py-10 sm:py-14"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Compact Lead Header */}
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.38, ease: [0.23, 1, 0.32, 1] }}
            className="mb-4 flex flex-wrap items-center justify-center gap-2"
          >
            {HERO_STATS.map(({ icon: Icon, label, tone }) => (
              <span
                key={label}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${tone}`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{label}</span>
              </span>
            ))}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.52, ease: [0.23, 1, 0.32, 1] }}
            className="font-display text-4xl font-bold tracking-tight text-[#0B132B] sm:text-5xl lg:text-6xl"
          >
            Chalz<span className="text-[#2861FF]">WorkFlow</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.46, delay: 0.07, ease: [0.23, 1, 0.32, 1] }}
            className="mx-auto mt-3 max-w-2xl text-base font-medium text-[#334155] sm:text-lg"
          >
            How one operator runs 7 specialized AI agents and {FULL_SKILLS.length} curated skills.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.46, delay: 0.11, ease: [0.23, 1, 0.32, 1] }}
            className="mt-5 flex flex-wrap items-center justify-center gap-3"
          >
            <a
              href="#skills"
              className="btn-tactile inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#2861FF] px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#2861FF]/25 hover:bg-[#1E52E6]"
            >
              <span>Browse {FULL_SKILLS.length} Skills</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#templates"
              className="btn-tactile inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#2861FF]/20 bg-white/85 px-5 py-2.5 text-sm font-semibold text-[#0B132B] backdrop-blur-md hover:border-[#2861FF]/40 hover:bg-white"
            >
              <FileCode2 className="h-4 w-4 text-[#2861FF]" aria-hidden="true" />
              <span>Copy Starter Rules</span>
            </a>
          </motion.div>
        </div>

        {/* Visual Interactive Architecture Diagram */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.52, delay: 0.14, ease: [0.23, 1, 0.32, 1] }}
          className="mt-8 sm:mt-10"
        >
          <ArchitectureDiagram />
        </motion.div>
      </div>
    </section>
  );
}
