import { motion, useReducedMotion } from 'motion/react';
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

const OVERVIEW_METRICS = [
  {
    value: '7',
    label: 'Agent Roles',
    detail: 'Chief to Gatekeeper',
    icon: Cpu,
    iconTone: 'text-[#2563EB] dark:text-[#60A5FA]',
  },
  {
    value: '6',
    label: 'Review Gates',
    detail: 'Explore to Ship',
    icon: CheckCircle2,
    iconTone: 'text-[#059669] dark:text-[#34D399]',
  },
  {
    value: String(FULL_SKILLS.length),
    label: 'Curated Skills',
    detail: 'Sanitized SKILL.md',
    icon: Sparkles,
    iconTone: 'text-[#D97706] dark:text-[#FBBF24]',
  },
  {
    value: String(TOTAL_SUB_SEATS),
    label: 'Active Seats',
    detail: 'Graphify + Vault',
    icon: Layers,
    iconTone: 'text-[#7C3AED] dark:text-[#A78BFA]',
  },
];

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="architecture"
      className="bg-[#FFFFFF] py-10 dark:bg-[#09090B] sm:py-14 lg:py-16"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E4E4E7] bg-[#FAFAFA] py-1 pr-3.5 pl-1.5 text-xs font-semibold text-[#09090B] dark:border-[#27272A] dark:bg-[#111114] dark:text-[#FAFAFA]">
            <span className="flex size-5 items-center justify-center rounded-full bg-[#09090B] text-white dark:bg-[#FAFAFA] dark:text-[#09090B]">
              <ZeronLogo className="size-3.5" />
            </span>
            <span>Built on Zeron ADE</span>
            <span className="text-[#A1A1AA]" aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 text-[#3F3F46] dark:text-[#D4D4D8]">
              <BookMarked className="size-3.5 text-[#0284C7] dark:text-[#38BDF8]" aria-hidden="true" />
              <span>Graphify + Obsidian Vault</span>
            </span>
          </div>

          <motion.h1
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="text-balance font-display text-4xl font-bold tracking-tight text-[#09090B] dark:text-[#FAFAFA] sm:text-5xl lg:text-6xl"
          >
            Chalz<span className="text-[#52525B] dark:text-[#A1A1AA]">WorkFlow</span>
          </motion.h1>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.06, ease: 'easeOut' }}
            className="text-pretty mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#3F3F46] dark:text-[#D4D4D8] sm:text-lg"
          >
            A practical multi agent operating system for shipping software with 7 specialized AI
            roles, 6 review gates, and {FULL_SKILLS.length} reusable skills.
          </motion.p>

          <div className="mt-6 flex flex-col items-stretch justify-center gap-2.5 sm:flex-row sm:items-center sm:gap-3">
            <a
              href="#skills"
              className="btn-tactile inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#09090B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#27272A] dark:bg-[#FAFAFA] dark:text-[#09090B] dark:hover:bg-[#E4E4E7]"
            >
              <span>Browse {FULL_SKILLS.length} Skills</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href="#templates"
              className="btn-tactile inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#E4E4E7] bg-[#FFFFFF] px-5 py-2.5 text-sm font-semibold text-[#09090B] hover:border-[#A1A1AA] hover:bg-[#FAFAFA] dark:border-[#27272A] dark:bg-[#111114] dark:text-[#FAFAFA] dark:hover:border-[#52525B]"
            >
              <FileCode2 className="size-4 text-[#0284C7] dark:text-[#38BDF8]" aria-hidden="true" />
              <span>Copy Starter Rules</span>
            </a>
          </div>
        </div>

        {/* Clean 4-Metric Summary Strip */}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 lg:grid-cols-4">
          {OVERVIEW_METRICS.map(({ value, label, detail, icon: Icon, iconTone }) => (
            <div
              key={label}
              className="flex items-center gap-3 rounded-2xl border border-[#E4E4E7] bg-[#FAFAFA] px-4 py-3.5 dark:border-[#27272A] dark:bg-[#111114]"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-[#E4E4E7] bg-[#FFFFFF] dark:border-[#27272A] dark:bg-[#18181B]">
                <Icon className={`size-5 ${iconTone}`} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <div className="flex items-baseline gap-1.5">
                  <span className="font-display text-xl font-bold tabular-nums text-[#09090B] dark:text-[#FAFAFA]">
                    {value}
                  </span>
                  <span className="truncate text-xs font-semibold text-[#09090B] dark:text-[#FAFAFA]">
                    {label}
                  </span>
                </div>
                <span className="block truncate text-xs text-[#52525B] dark:text-[#A1A1AA]">
                  {detail}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Visual Interactive System Blueprint */}
        <div className="mt-8 sm:mt-10">
          <ArchitectureDiagram />
        </div>
      </div>
    </section>
  );
}
