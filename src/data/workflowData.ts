import type { SkillCategoryId } from './realSkillsRaw';

export type AccentTone = 'cobalt' | 'cyan' | 'violet' | 'emerald' | 'amber' | 'slate';

export interface ToneStyle {
  tileBg: string;
  tileBorder: string;
  tileIcon: string;
  pillBg: string;
  pillBorder: string;
  pillText: string;
  ring: string;
  dot: string;
}

export const TONE_STYLES: Record<AccentTone, ToneStyle> = {
  cobalt: {
    tileBg: 'bg-[#FAFAFA] dark:bg-[#18181B]',
    tileBorder: 'border-[#E4E4E7] dark:border-[#27272A]',
    tileIcon: 'text-[#2563EB] dark:text-[#60A5FA]',
    pillBg: 'bg-[#F4F4F5] dark:bg-[#18181B]',
    pillBorder: 'border-[#E4E4E7] dark:border-[#27272A]',
    pillText: 'text-[#09090B] dark:text-[#FAFAFA]',
    ring: 'ring-[#09090B] dark:ring-[#FAFAFA]',
    dot: 'bg-[#2563EB] dark:bg-[#60A5FA]',
  },
  cyan: {
    tileBg: 'bg-[#FAFAFA] dark:bg-[#18181B]',
    tileBorder: 'border-[#E4E4E7] dark:border-[#27272A]',
    tileIcon: 'text-[#0284C7] dark:text-[#38BDF8]',
    pillBg: 'bg-[#F4F4F5] dark:bg-[#18181B]',
    pillBorder: 'border-[#E4E4E7] dark:border-[#27272A]',
    pillText: 'text-[#09090B] dark:text-[#FAFAFA]',
    ring: 'ring-[#09090B] dark:ring-[#FAFAFA]',
    dot: 'bg-[#0284C7] dark:bg-[#38BDF8]',
  },
  violet: {
    tileBg: 'bg-[#FAFAFA] dark:bg-[#18181B]',
    tileBorder: 'border-[#E4E4E7] dark:border-[#27272A]',
    tileIcon: 'text-[#7C3AED] dark:text-[#A78BFA]',
    pillBg: 'bg-[#F4F4F5] dark:bg-[#18181B]',
    pillBorder: 'border-[#E4E4E7] dark:border-[#27272A]',
    pillText: 'text-[#09090B] dark:text-[#FAFAFA]',
    ring: 'ring-[#09090B] dark:ring-[#FAFAFA]',
    dot: 'bg-[#7C3AED] dark:bg-[#A78BFA]',
  },
  emerald: {
    tileBg: 'bg-[#FAFAFA] dark:bg-[#18181B]',
    tileBorder: 'border-[#E4E4E7] dark:border-[#27272A]',
    tileIcon: 'text-[#059669] dark:text-[#34D399]',
    pillBg: 'bg-[#F4F4F5] dark:bg-[#18181B]',
    pillBorder: 'border-[#E4E4E7] dark:border-[#27272A]',
    pillText: 'text-[#09090B] dark:text-[#FAFAFA]',
    ring: 'ring-[#09090B] dark:ring-[#FAFAFA]',
    dot: 'bg-[#059669] dark:bg-[#34D399]',
  },
  amber: {
    tileBg: 'bg-[#FAFAFA] dark:bg-[#18181B]',
    tileBorder: 'border-[#E4E4E7] dark:border-[#27272A]',
    tileIcon: 'text-[#D97706] dark:text-[#FBBF24]',
    pillBg: 'bg-[#F4F4F5] dark:bg-[#18181B]',
    pillBorder: 'border-[#E4E4E7] dark:border-[#27272A]',
    pillText: 'text-[#09090B] dark:text-[#FAFAFA]',
    ring: 'ring-[#09090B] dark:ring-[#FAFAFA]',
    dot: 'bg-[#D97706] dark:bg-[#FBBF24]',
  },
  slate: {
    tileBg: 'bg-[#FAFAFA] dark:bg-[#18181B]',
    tileBorder: 'border-[#E4E4E7] dark:border-[#27272A]',
    tileIcon: 'text-[#4F46E5] dark:text-[#818CF8]',
    pillBg: 'bg-[#F4F4F5] dark:bg-[#18181B]',
    pillBorder: 'border-[#E4E4E7] dark:border-[#27272A]',
    pillText: 'text-[#09090B] dark:text-[#FAFAFA]',
    ring: 'ring-[#09090B] dark:ring-[#FAFAFA]',
    dot: 'bg-[#4F46E5] dark:bg-[#818CF8]',
  },
};

export type ArchNodeId =
  | 'operator'
  | 'chief'
  | 'ui-strategist'
  | 'systems-strategist'
  | 'ui-builder'
  | 'systems-builder'
  | 'runners'
  | 'gatekeeper'
  | 'archivist'
  | 'fallback';

export type ArchScenarioId = 'all' | 'ui' | 'systems' | 'gate' | 'vault';

export interface ArchScenario {
  id: ArchScenarioId;
  label: string;
  summary: string;
  activeNodes: ArchNodeId[];
  activeEdges: string[];
  highlightVerdict?: Array<'pass' | 'fail'>;
}

export interface ArchNode {
  id: ArchNodeId;
  stage: 'command' | 'plan' | 'build' | 'gate' | 'rail';
  role: string;
  shortTag: string;
  model: string;
  harness: string;
  access: string;
  subBadge?: string;
  tone: AccentTone;
  icon:
    | 'user'
    | 'crown'
    | 'compass'
    | 'server'
    | 'palette'
    | 'cpu'
    | 'zap'
    | 'shield'
    | 'book'
    | 'life-buoy';
  oneLiner: string;
  handoffFrom: string[];
  handoffTo: string[];
}

export const ARCHITECTURE_NODES: ArchNode[] = [
  {
    id: 'operator',
    stage: 'command',
    role: 'You (Operator)',
    shortTag: 'Human Decision Maker',
    model: 'Decision Maker',
    harness: 'Direct',
    access: 'Approves scope & specs',
    tone: 'slate',
    icon: 'user',
    oneLiner: 'Sets direction, approves plain English specs, and owns every release call.',
    handoffFrom: ['Goals & prompts'],
    handoffTo: ['Chief'],
  },
  {
    id: 'chief',
    stage: 'command',
    role: 'Chief',
    shortTag: 'Dispatch Hub',
    model: 'gemini-4-neon',
    harness: 'antigravity',
    access: 'full-access · Codex never Chief',
    subBadge: 'Dispatch Hub',
    tone: 'cobalt',
    icon: 'crown',
    oneLiner: 'Reads memory at start, delegates work to each specialist tier, and summarizes results.',
    handoffFrom: ['You (Operator)', '~/Vault on start'],
    handoffTo: ['UI Strategist', 'Systems Strategist', 'Runners'],
  },
  {
    id: 'ui-strategist',
    stage: 'plan',
    role: 'UI / Motion Strategist',
    shortTag: 'Design & Motion Spec',
    model: 'gemini-4-neon high',
    harness: 'antigravity',
    access: 'full-access · Never gemini-4-carbon',
    subBadge: 'Owns Max 2 Skills Router',
    tone: 'cyan',
    icon: 'compass',
    oneLiner: 'Plans UI, motion, and video specs and picks at most 2 matching skills for the build.',
    handoffFrom: ['Chief'],
    handoffTo: ['UI Builder'],
  },
  {
    id: 'systems-strategist',
    stage: 'plan',
    role: 'Systems Strategist',
    shortTag: 'Backend & Invariants',
    model: 'gpt-6.3-astra high',
    harness: 'codex',
    access: 'full-access · high reasoning',
    tone: 'cobalt',
    icon: 'server',
    oneLiner: 'Designs backend architecture, API contracts, data models, and safety invariants.',
    handoffFrom: ['Chief'],
    handoffTo: ['Systems Builder'],
  },
  {
    id: 'ui-builder',
    stage: 'build',
    role: 'UI Builder',
    shortTag: 'Frontend & Motion',
    model: 'gemini-4-neon high',
    harness: 'antigravity',
    access: 'full-access · UI always Antigravity',
    tone: 'violet',
    icon: 'palette',
    oneLiner: 'Builds React, Tailwind, and animated interfaces strictly on Antigravity.',
    handoffFrom: ['UI / Motion Strategist', 'Gate FAIL Fix'],
    handoffTo: ['Release Gatekeeper'],
  },
  {
    id: 'systems-builder',
    stage: 'build',
    role: 'Systems Builder',
    shortTag: 'Backend & Rust',
    model: 'gpt-6.3-astra high',
    harness: 'codex',
    access: 'full-access · workspace-write',
    tone: 'cobalt',
    icon: 'cpu',
    oneLiner: 'Implements APIs, Rust crates, build tools, and automated test suites.',
    handoffFrom: ['Systems Strategist', 'Gate FAIL Fix'],
    handoffTo: ['Release Gatekeeper'],
  },
  {
    id: 'runners',
    stage: 'build',
    role: 'Runners',
    shortTag: 'Parallel Sweeps',
    model: 'gemini-3.8-flash / gpt-6.2-sol',
    harness: 'antigravity / codex',
    access: 'full-access · parallel bursts',
    tone: 'amber',
    icon: 'zap',
    oneLiner: 'Run fast codebase sweeps, build verification commands, and parallel read checks.',
    handoffFrom: ['Chief'],
    handoffTo: ['Release Gatekeeper'],
  },
  {
    id: 'gatekeeper',
    stage: 'gate',
    role: 'Release Gatekeeper',
    shortTag: 'Independent Audit',
    model: 'gpt-6.3-astra high',
    harness: 'codex',
    access: 'full-access · sandbox: read-only',
    subBadge: 'Read only · gpt-6.3-astra high',
    tone: 'emerald',
    icon: 'shield',
    oneLiner: 'Runs an independent read only audit. PASS ships and logs memory; FAIL sends fixes back to Builders.',
    handoffFrom: ['UI Builder', 'Systems Builder', 'Runners'],
    handoffTo: ['PASS → Ship + Archivist', 'FAIL ↺ Builders'],
  },
  {
    id: 'archivist',
    stage: 'rail',
    role: 'Dedicated Archivist',
    shortTag: 'Graphify + ~/Vault',
    model: 'gemini-3.8-flash high / gpt-6.3-astra high',
    harness: 'antigravity / codex',
    access: 'full-access · async background',
    subBadge: 'Graphify + Obsidian Combo',
    tone: 'cyan',
    icon: 'book',
    oneLiner: 'Updates the Graphify code report and Obsidian Vault notes asynchronously after milestones.',
    handoffFrom: ['PASS → Ship (async sync)'],
    handoffTo: ['Chief (read on start)'],
  },
  {
    id: 'fallback',
    stage: 'rail',
    role: 'Fallback Standby',
    shortTag: 'Quota / Outage Rail',
    model: 'claude-opus-5-5 med',
    harness: 'cursor',
    access: 'Fast off · standby only',
    subBadge: 'Quota / outage backup only',
    tone: 'amber',
    icon: 'life-buoy',
    oneLiner: 'Stays dormant until primary model quotas or routes hit a limit.',
    handoffFrom: ['Chief (quota / outage)'],
    handoffTo: ['Standby Continuity'],
  },
];

export const ARCHITECTURE_SCENARIOS: ArchScenario[] = [
  {
    id: 'all',
    label: 'Full System',
    summary: 'Complete prompt to ship flow, read only release review, async memory sync, and backup rail.',
    activeNodes: [
      'operator',
      'chief',
      'ui-strategist',
      'systems-strategist',
      'ui-builder',
      'systems-builder',
      'runners',
      'gatekeeper',
      'archivist',
      'fallback',
    ],
    activeEdges: [
      'op-chief',
      'chief-ui-strat',
      'chief-sys-strat',
      'chief-runners',
      'ui-strat-builder',
      'sys-strat-builder',
      'ui-gate',
      'sys-gate',
      'runners-gate',
      'fail-loop',
      'pass-archivist',
      'archivist-chief',
    ],
    highlightVerdict: ['pass', 'fail'],
  },
  {
    id: 'ui',
    label: 'UI Feature',
    summary: 'Operator → Chief → UI Strategist (Max 2 Skills) → UI Builder (+ Runners) → Release Gatekeeper.',
    activeNodes: ['operator', 'chief', 'ui-strategist', 'ui-builder', 'runners', 'gatekeeper'],
    activeEdges: [
      'op-chief',
      'chief-ui-strat',
      'chief-runners',
      'ui-strat-builder',
      'ui-gate',
      'runners-gate',
    ],
    highlightVerdict: ['pass'],
  },
  {
    id: 'systems',
    label: 'Systems / Rust',
    summary: 'Operator → Chief → Systems Strategist (high) → Systems Builder (+ Runners) → Release Gatekeeper.',
    activeNodes: ['operator', 'chief', 'systems-strategist', 'systems-builder', 'runners', 'gatekeeper'],
    activeEdges: [
      'op-chief',
      'chief-sys-strat',
      'chief-runners',
      'sys-strat-builder',
      'sys-gate',
      'runners-gate',
    ],
    highlightVerdict: ['pass'],
  },
  {
    id: 'gate',
    label: 'Release Gate',
    summary: 'Read only Gatekeeper reviews Builders & Runners. PASS triggers Ship + Archivist; FAIL loops back for fixes.',
    activeNodes: ['ui-builder', 'systems-builder', 'runners', 'gatekeeper', 'archivist'],
    activeEdges: ['ui-gate', 'sys-gate', 'runners-gate', 'fail-loop', 'pass-archivist'],
    highlightVerdict: ['pass', 'fail'],
  },
  {
    id: 'vault',
    label: 'Memory Sync',
    summary: 'Chief reads GRAPH_REPORT.md + Vault at start; Archivist updates both in the background on Ship.',
    activeNodes: ['chief', 'gatekeeper', 'archivist'],
    activeEdges: ['pass-archivist', 'archivist-chief'],
    highlightVerdict: ['pass'],
  },
];

export type HarnessFilter = 'all' | 'antigravity' | 'codex' | 'cursor';

export interface SubscriptionPlan {
  id: 'gemini-pro' | 'gpt-plus' | 'cursor-pro';
  seats: number;
  seatsLabel: string;
  planName: string;
  harnessLabel: 'Antigravity' | 'Codex' | 'Cursor';
  filterKey: Exclude<HarnessFilter, 'all'>;
  provider: 'gemini' | 'openai' | 'cursor';
  summary: string;
}

export const SUBSCRIPTIONS: SubscriptionPlan[] = [
  {
    id: 'gemini-pro',
    seats: 4,
    seatsLabel: '4×',
    planName: 'Gemini Pro',
    harnessLabel: 'Antigravity',
    filterKey: 'antigravity',
    provider: 'gemini',
    summary:
      'Parallel pool powering Chief, UI Strategist, UI Builder, Flash Runners, and Archivist.',
  },
  {
    id: 'gpt-plus',
    seats: 1,
    seatsLabel: '1×',
    planName: 'GPT Plus',
    harnessLabel: 'Codex',
    filterKey: 'codex',
    provider: 'openai',
    summary:
      'Powers Systems Strategist, Systems Builder, Read Only Gatekeeper (gpt-6.3-astra high), and Sol Runners.',
  },
  {
    id: 'cursor-pro',
    seats: 1,
    seatsLabel: '1×',
    planName: 'Cursor Pro',
    harnessLabel: 'Cursor',
    filterKey: 'cursor',
    provider: 'cursor',
    summary:
      'Standby backup rail for Fallback (claude-opus-5-5 medium, Fast off) whenever primary limits hit.',
  },
];

export interface ModelTaskAssignment {
  id: string;
  task: string;
  role: string;
  harness: 'antigravity' | 'codex' | 'cursor' | 'antigravity / codex';
  harnessFilter: Array<'antigravity' | 'codex' | 'cursor'>;
  model: string;
  reasoning: string;
  permission: string;
  guardrail: string;
  tone: AccentTone;
  icon:
    | 'crown'
    | 'compass'
    | 'server'
    | 'palette'
    | 'cpu'
    | 'zap'
    | 'book'
    | 'shield'
    | 'lock'
    | 'life-buoy';
}

export const MODEL_TASK_ASSIGNMENTS: ModelTaskAssignment[] = [
  {
    id: 'orchestration',
    task: 'Orchestration & Dispatch',
    role: 'Chief',
    harness: 'antigravity',
    harnessFilter: ['antigravity'],
    model: 'gemini-4-neon',
    reasoning: 'adaptive',
    permission: 'full-access',
    guardrail: 'Codex never runs as Chief',
    tone: 'cobalt',
    icon: 'crown',
  },
  {
    id: 'ui-strategy',
    task: 'UI, Motion & Video Strategy',
    role: 'Strategist',
    harness: 'antigravity',
    harnessFilter: ['antigravity'],
    model: 'gemini-4-neon',
    reasoning: 'high',
    permission: 'full-access',
    guardrail: 'Never use gemini-4-carbon',
    tone: 'cyan',
    icon: 'compass',
  },
  {
    id: 'backend-strategy',
    task: 'Backend & Systems Strategy',
    role: 'Strategist',
    harness: 'codex',
    harnessFilter: ['codex'],
    model: 'gpt-6.3-astra',
    reasoning: 'high',
    permission: 'full-access',
    guardrail: 'Owns invariants & GPT backup',
    tone: 'cobalt',
    icon: 'server',
  },
  {
    id: 'ui-building',
    task: 'UI & Frontend Building',
    role: 'UI Builder',
    harness: 'antigravity',
    harnessFilter: ['antigravity'],
    model: 'gemini-4-neon',
    reasoning: 'high',
    permission: 'full-access',
    guardrail: 'UI always stays on Antigravity',
    tone: 'violet',
    icon: 'palette',
  },
  {
    id: 'systems-building',
    task: 'Backend, Rust & Systems',
    role: 'Systems Builder',
    harness: 'codex',
    harnessFilter: ['codex'],
    model: 'gpt-6.3-astra',
    reasoning: 'high',
    permission: 'full-access',
    guardrail: 'Typed, verified builds required',
    tone: 'cobalt',
    icon: 'cpu',
  },
  {
    id: 'fast-sweeps',
    task: 'Fast Sweeps & Verification',
    role: 'Runners',
    harness: 'antigravity / codex',
    harnessFilter: ['antigravity', 'codex'],
    model: 'gemini-3.8-flash / gpt-6.2-sol',
    reasoning: 'fast / low to med',
    permission: 'full-access',
    guardrail: 'Parallel reads and test runs',
    tone: 'amber',
    icon: 'zap',
  },
  {
    id: 'vault-memory',
    task: 'Graphify + Obsidian Memory',
    role: 'Dedicated Archivist',
    harness: 'antigravity / codex',
    harnessFilter: ['antigravity', 'codex'],
    model: 'gemini-3.8-flash / gpt-6.3-astra',
    reasoning: 'high',
    permission: 'async background',
    guardrail: 'Zero secrets in Vault or graph',
    tone: 'cyan',
    icon: 'book',
  },
  {
    id: 'release-audit',
    task: 'Pre Ship Release Audit',
    role: 'Release Gatekeeper',
    harness: 'codex',
    harnessFilter: ['codex'],
    model: 'gpt-6.3-astra',
    reasoning: 'high',
    permission: 'sandbox: read-only',
    guardrail: 'Findings only, zero code edits',
    tone: 'emerald',
    icon: 'shield',
  },
  {
    id: 'security-audit',
    task: 'Deep Security & Auth Audit',
    role: 'Security Gate',
    harness: 'codex',
    harnessFilter: ['codex'],
    model: 'gpt-6.3-astra',
    reasoning: 'high',
    permission: 'sandbox: read-only',
    guardrail: 'Auth & boundary threat review',
    tone: 'emerald',
    icon: 'lock',
  },
  {
    id: 'fallback-standby',
    task: 'Fallback Standby',
    role: 'Backup Harness',
    harness: 'cursor',
    harnessFilter: ['cursor'],
    model: 'claude-opus-5-5',
    reasoning: 'medium',
    permission: 'standby',
    guardrail: 'Fast off, used only on limits',
    tone: 'amber',
    icon: 'life-buoy',
  },
];

export type SizingTier = 'lean' | 'standard' | 'thorough';

export interface SizingOption {
  id: SizingTier;
  label: string;
  eta: string;
  badge: string;
  activeGates: number[];
  checks: string[];
}

export const SIZING_OPTIONS: SizingOption[] = [
  {
    id: 'lean',
    label: 'Lean',
    eta: '15 to 30 min',
    badge: 'Quick fix',
    activeGates: [1, 2, 4, 6],
    checks: ['Direct Builder', 'Build proof', 'Fast ship'],
  },
  {
    id: 'standard',
    label: 'Standard',
    eta: '1 to 3 hrs',
    badge: 'Default',
    activeGates: [1, 2, 3, 4, 5, 6],
    checks: ['Strategist + 2 Skills', 'Spec sign off', 'Read only Gatekeeper', 'Async Vault'],
  },
  {
    id: 'thorough',
    label: 'Thorough',
    eta: 'Half day+',
    badge: 'High stakes',
    activeGates: [1, 2, 3, 4, 5, 6],
    checks: ['Domain benchmarks', 'GPT-6.3-Astra security audit', 'Stress tests', 'Full Vault log'],
  },
];

export interface DeliveryGate {
  step: number;
  code: string;
  title: string;
  owner: string;
  model: string;
  tone: AccentTone;
  icon: 'compass' | 'sliders' | 'file-check' | 'blocks' | 'shield-check' | 'rocket';
  checkpoints: string[];
  exitProof: string;
}

export const DELIVERY_GATES: DeliveryGate[] = [
  {
    step: 1,
    code: '01',
    title: 'Explore',
    owner: 'Chief',
    model: 'gemini-4-neon',
    tone: 'cyan',
    icon: 'compass',
    checkpoints: ['Read AGENTS.md & Vault notes', 'Ask one clarifying question at a time', 'Flag unknowns openly'],
    exitProof: 'Confirmed intent',
  },
  {
    step: 2,
    code: '02',
    title: 'Size',
    owner: 'Chief + Operator',
    model: 'Sizing Gate',
    tone: 'cobalt',
    icon: 'sliders',
    checkpoints: ['Pick Lean, Standard, or Thorough', 'Lock scope and time estimate', 'Cite real domain benchmarks'],
    exitProof: 'Locked tier & scope',
  },
  {
    step: 3,
    code: '03',
    title: 'Spec',
    owner: 'Strategist',
    model: 'neon high / astra high',
    tone: 'violet',
    icon: 'file-check',
    checkpoints: ['Select at most 2 specialist skills', 'Write a plain English build spec', 'Get explicit operator go ahead'],
    exitProof: 'Approved build spec',
  },
  {
    step: 4,
    code: '04',
    title: 'Build',
    owner: 'UI / Systems Builders',
    model: 'neon high / gpt-6.3-astra',
    tone: 'cobalt',
    icon: 'blocks',
    checkpoints: ['Keep UI work on Antigravity', 'Run parallel Runner verification sweeps', 'Paste real command output as proof'],
    exitProof: 'Green build + tests',
  },
  {
    step: 5,
    code: '05',
    title: 'Gate',
    owner: 'Release Gatekeeper',
    model: 'gpt-6.3-astra read-only',
    tone: 'emerald',
    icon: 'shield-check',
    checkpoints: ['Scan secrets, tokens, and personal paths', 'Verify visual layout and diff accuracy', 'Review auth and boundary threats'],
    exitProof: 'Zero blocker findings',
  },
  {
    step: 6,
    code: '06',
    title: 'Ship',
    owner: 'Chief + Archivist',
    model: 'flash high (async)',
    tone: 'amber',
    icon: 'rocket',
    checkpoints: ['Deploy or push when requested', 'Verify live URLs and release hashes', 'Sync ~/Vault in the background'],
    exitProof: 'Verified release + Vault',
  },
];

export interface SkillCategoryMeta {
  id: 'all' | SkillCategoryId;
  label: string;
  tone: AccentTone;
  icon: 'layers' | 'palette' | 'sparkles' | 'bug' | 'flask' | 'code' | 'smartphone' | 'film';
}

export const SKILL_CATEGORIES: SkillCategoryMeta[] = [
  { id: 'all', label: 'All', tone: 'cobalt', icon: 'layers' },
  { id: 'ui-ux', label: 'UI/UX', tone: 'cobalt', icon: 'palette' },
  { id: 'motion', label: 'Motion', tone: 'cyan', icon: 'sparkles' },
  { id: 'debugging', label: 'Debugging', tone: 'amber', icon: 'bug' },
  { id: 'testing', label: 'Testing', tone: 'emerald', icon: 'flask' },
  { id: 'engineering', label: 'Engineering', tone: 'slate', icon: 'code' },
  { id: 'mobile', label: 'Mobile & Swift', tone: 'violet', icon: 'smartphone' },
  { id: 'video', label: 'Video', tone: 'violet', icon: 'film' },
];

export interface SkillRouteRule {
  task: string;
  skills: string[];
  tone: AccentTone;
  icon: 'layout' | 'boxes' | 'wand' | 'activity' | 'shield' | 'smartphone' | 'film';
}

export const SKILL_ROUTING_RULES: SkillRouteRule[] = [
  {
    task: 'Landing / Site',
    skills: ['taste-skill', 'impeccable'],
    tone: 'cobalt',
    icon: 'layout',
  },
  {
    task: 'Product UI & States',
    skills: ['anti-ui-slop'],
    tone: 'cyan',
    icon: 'boxes',
  },
  {
    task: 'Component Polish',
    skills: ['emil-design-eng'],
    tone: 'violet',
    icon: 'wand',
  },
  {
    task: 'Motion & Sequence',
    skills: ['animate', 'choreograph'],
    tone: 'cyan',
    icon: 'activity',
  },
  {
    task: 'Pre Ship Audit',
    skills: ['web-design-guidelines', 'break-ui'],
    tone: 'emerald',
    icon: 'shield',
  },
  {
    task: 'Mobile & Swift',
    skills: ['mobile-native', 'write-swift'],
    tone: 'violet',
    icon: 'smartphone',
  },
  {
    task: 'Promo Video',
    skills: ['hyperframes', 'media-use'],
    tone: 'amber',
    icon: 'film',
  },
];

export const STARTER_TEMPLATES: Record<
  'gemini' | 'agents',
  { filename: string; subtitle: string; location: string; content: string }
> = {
  gemini: {
    filename: 'GEMINI.md',
    subtitle: 'Global Operating Rules',
    location: '~/.gemini/GEMINI.md',
    content: `# Global AI Operating Rules

## Communication
- Keep responses concise (under 150 words unless detail is requested).
- Answer what was asked, then stop. Never build without explicit go ahead.
- Pair options with clear tradeoffs and a recommendation; the operator decides.
- Read files before describing them; flag unknowns openly.

## Agent Tiers (Zeron)
- Always spawn subagents with \`access: full-access\` (pair read only roles with \`sandbox: read-only\`).
- Chief: \`antigravity / gemini-4-neon\` (Codex never runs as Chief).
- Strategist (+ Skill Routing): \`antigravity / gemini-4-neon\` (\`high\`, UI/motion/video) or \`codex / gpt-6.3-astra\` (\`high\`, backend/systems & GPT backup). Never \`gemini-4-carbon\`.
- UI Builder: \`antigravity / gemini-4-neon\` (\`high\`, UI stays on Antigravity).
- Systems Builder: \`codex / gpt-6.3-astra\` (\`high\`).
- Runners: \`antigravity / gemini-3.8-flash\` or \`codex / gpt-6.2-sol\`.
- Dedicated Archivist: \`antigravity / gemini-3.8-flash\` (\`high\`) or \`codex / gpt-6.3-astra\` (\`high\`).
- Release Gatekeeper: \`codex / gpt-6.3-astra\` (\`high\`, \`sandbox: read-only\`).
- Fallback: \`cursor / claude-opus-5-5\` (\`medium\`, Fast off).

## Skill Routing (Max 2 Per Task)
- Landing / marketing site: \`taste-skill\` OR \`impeccable\` (never both).
- Product UI & finish gate: \`anti-ui-slop\`.
- Component polish: \`emil-design-eng\`.
- Motion: narrowest match (\`animate\`, \`choreograph\`, \`gestures\`, \`animation-performance\`, \`remove-animations\`).
- Pre ship audit: \`web-design-guidelines\` + \`break-ui\`.
- Mobile / native: \`mobile-native\`, \`apple-design\`, or \`animate-expo\`.
- Video: \`hyperframes\` + \`media-use\`.

## Graphify + Obsidian Vault Memory
- **Graphify (Code Structure):** Local Tree-sitter AST graph at \`graphify-out/graph.json\` + \`graphify-out/GRAPH_REPORT.md\`. Query via \`graphify explain "<node>"\` and \`graphify path "A" "B"\` instead of blind directory scanning.
- **Obsidian Vault (Persistent Memory):** \`~/Vault/Home.md\` + \`~/Vault/Projects/<AppName>/\` (\`Overview.md\`, \`Decisions.md\`, \`Lessons.md\`, \`Session-Log.md\`).
- Chief reads \`GRAPH_REPORT.md\` + Vault \`Overview.md\` & \`Decisions.md\` at chat start.
- Archivist refreshes graph notes and updates \`~/Vault\` asynchronously on milestones or "save memory".
- Never write API keys, tokens, passwords, or private paths into any note or graph export.
`,
  },
  agents: {
    filename: 'AGENTS.md',
    subtitle: 'Per Project Rules Template',
    location: '<repo-root>/AGENTS.md',
    content: `# <AppName> Project Rules

## Stack & Conventions
- Framework: React 19 + TypeScript + Vite + Tailwind CSS v4 + Motion + Lucide icons.
- Design tokens live in \`src/index.css\`; keep visual hierarchy crisp and consistent.

## Scope & Guardrails
- Keep repo public safe: zero local usernames, OS drive paths, secrets, or tokens.
- Use portable paths (\`~/Vault\`, \`~/.gemini/config/skills\`, \`~/.gemini/skills\`).
- Mark every key call as \`Fixed by Operator\`, \`Delegated\`, or \`Unresolved\`.

## Required Verification Before Ship
1. Run \`npm run build\` (\`tsc -b && vite build\`) and paste real output.
2. Inspect desktop and mobile layouts visually; confirm zero overflow or broken contrast.
3. Run Independent Release Gatekeeper (\`codex / gpt-6.3-astra\` \`high\`, \`sandbox: read-only\`) before any public push or deploy.
4. Dispatch Archivist to update \`~/Vault/Projects/<AppName>/\` and refresh \`graphify-out/\` asynchronously.
`,
  },
};
