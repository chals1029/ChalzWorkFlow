import { motion } from 'motion/react';
import {
  ArrowRight,
  BookMarked,
  CheckCircle2,
  Cpu,
  FileCode2,
  Layers,
  Sparkles,
} from 'lucide-react';
import { FULL_SKILLS } from '../data/realSkillsRaw';
import { SUBSCRIPTIONS } from '../data/workflowData';
import { ArchitectureDiagram } from './ArchitectureDiagram';
import { ZeronLogo } from './BrandIcons';

const TOTAL_SUB_SEATS = SUBSCRIPTIONS.reduce((sum, s) => sum + s.seats, 0);

const HERO_STATS = [
  { icon: Cpu, label: '7 Agent Tiers', iconTone: 'text-[#2563EB] dark:text-[#60A5FA]' },
  { icon: Layers, label: `${TOTAL_SUB_SEATS} Active Subs`, iconTone: 'text-[#7C3AED] dark:text-[#A78BFA]' },
  { icon: Sparkles, label: `${FULL_SKILLS.length} Real Skills`, iconTone: 'text-[#D97706] dark:text-[#FBBF24]' },
  { icon: CheckCircle2, label: '6 Delivery Gates', iconTone: 'text-[#059669] dark:text-[#34D399]' },
  { icon: BookMarked, label: 'Graphify + Vault', iconTone: 'text-[#0284C7] dark:text-[#38BDF8]' },
];

export function HeroSection() {
  return (
    <section
      id="architecture"
      className="mono-hero relative flex min-h-[calc(100svh-4rem)] items-center py-8 sm:py-12 lg:py-14"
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
            {/* ADE · Zeron authentic dot-matrix pill */}
            <span className="glass-pill inline-flex items-center gap-1.5 rounded-full py-1 pr-3 pl-1.5 text-xs font-semibold text-[#0A0A0A] dark:text-[#FAFAFA]">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#0A0A0A] text-white dark:bg-white dark:text-[#050505]">
                <ZeronLogo className="h-3.5 w-3.5" />
              </span>
              <span>ADE · Zeron</span>
            </span>

            {HERO_STATS.map(({ icon: Icon, label, iconTone }) => (
              <span
                key={label}
                className="glass-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold text-[#0A0A0A] dark:text-[#FAFAFA]"
              >
                <Icon className={`h-3.5 w-3.5 ${iconTone}`} aria-hidden="true" />
                <span>{label}</span>
              </span>
            ))}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.52, ease: [0.23, 1, 0.32, 1] }}
            className="font-display text-4xl font-bold tracking-tight text-[#0A0A0A] dark:text-white sm:text-5xl lg:text-6xl"
          >
            Chalz<span className="text-[#525252] dark:text-[#A3A3A3]">WorkFlow</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.46, delay: 0.07, ease: [0.23, 1, 0.32, 1] }}
            className="mx-auto mt-3 max-w-2xl text-base font-medium text-[#262626] dark:text-[#D4D4D4] sm:text-lg"
          >
            How one operator runs 7 specialized AI agents and {FULL_SKILLS.length} curated skills.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.46, delay: 0.11, ease: [0.23, 1, 0.32, 1] }}
            className="mt-5 flex flex-col items-stretch justify-center gap-2.5 sm:flex-row sm:items-center sm:gap-3"
          >
            <a
              href="#skills"
              className="btn-tactile inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#0A0A0A] px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-black/20 hover:bg-[#262626] dark:bg-white dark:text-[#050505] dark:shadow-white/15 dark:hover:bg-[#E5E5E5]"
            >
              <span>Browse {FULL_SKILLS.length} Skills</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#templates"
              className="glass-pill btn-tactile inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold text-[#0A0A0A] hover:border-black/30 dark:text-white dark:hover:border-white/45"
            >
              <FileCode2 className="h-4 w-4 text-[#0284C7] dark:text-[#38BDF8]" aria-hidden="true" />
              <span>Copy Starter Rules</span>
            </a>
          </motion.div>
        </div>

        {/* Visual Interactive Architecture Diagram */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.52, delay: 0.14, ease: [0.23, 1, 0.32, 1] }}
          className="mt-7 sm:mt-10"
        >
          <ArchitectureDiagram />
        </motion.div>
      </div>
    </section>
  );
}
