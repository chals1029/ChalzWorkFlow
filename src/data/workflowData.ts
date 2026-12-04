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
    tileBg: 'bg-[#EEF3FF] dark:bg-[#2861FF]/22',
    tileBorder: 'border-[#2861FF]/20 dark:border-[#7EE6FF]/30',
    tileIcon: 'text-[#2861FF] dark:text-[#7EE6FF]',
    pillBg: 'bg-[#EEF3FF] dark:bg-[#2861FF]/22',
    pillBorder: 'border-[#2861FF]/25 dark:border-[#7EE6FF]/30',
    pillText: 'text-[#1E4ED8] dark:text-[#BFD7FF]',
    ring: 'ring-[#2861FF]/35 dark:ring-[#7EE6FF]/45',
    dot: 'bg-[#2861FF] dark:bg-[#7EE6FF]',
  },
  cyan: {
    tileBg: 'bg-[#E6FBFF] dark:bg-[#7EE6FF]/16',
    tileBorder: 'border-[#7EE6FF]/80 dark:border-[#7EE6FF]/35',
    tileIcon: 'text-[#0284C7] dark:text-[#7EE6FF]',
    pillBg: 'bg-[#E6FBFF] dark:bg-[#7EE6FF]/16',
    pillBorder: 'border-[#7EE6FF] dark:border-[#7EE6FF]/35',
    pillText: 'text-[#0369A1] dark:text-[#E6FBFF]',
    ring: 'ring-[#0EA5E9]/35 dark:ring-[#7EE6FF]/45',
    dot: 'bg-[#0EA5E9] dark:bg-[#7EE6FF]',
  },
  violet: {
    tileBg: 'bg-[#F5F0FF] dark:bg-[#C9A6FF]/18',
    tileBorder: 'border-[#C9A6FF]/75 dark:border-[#C9A6FF]/38',
    tileIcon: 'text-[#7C3AED] dark:text-[#D8BFFF]',
    pillBg: 'bg-[#F5F0FF] dark:bg-[#C9A6FF]/18',
    pillBorder: 'border-[#C9A6FF]/85 dark:border-[#C9A6FF]/35',
    pillText: 'text-[#6D28D9] dark:text-[#E5D4FF]',
    ring: 'ring-[#8B5CF6]/35 dark:ring-[#C9A6FF]/45',
    dot: 'bg-[#8B5CF6] dark:bg-[#C9A6FF]',
  },
  emerald: {
    tileBg: 'bg-[#ECFDF5] dark:bg-[#10B981]/18',
    tileBorder: 'border-[#10B981]/25 dark:border-[#34D399]/35',
    tileIcon: 'text-[#059669] dark:text-[#6EE7B7]',
    pillBg: 'bg-[#ECFDF5] dark:bg-[#10B981]/18',
    pillBorder: 'border-[#10B981]/30 dark:border-[#34D399]/35',
    pillText: 'text-[#047857] dark:text-[#A7F3D0]',
    ring: 'ring-[#10B981]/35 dark:ring-[#34D399]/45',
    dot: 'bg-[#10B981] dark:bg-[#34D399]',
  },
  amber: {
    tileBg: 'bg-[#FFFBEB] dark:bg-[#F59E0B]/18',
    tileBorder: 'border-[#F59E0B]/30 dark:border-[#FBBF24]/35',
    tileIcon: 'text-[#D97706] dark:text-[#FCD34D]',
    pillBg: 'bg-[#FFFBEB] dark:bg-[#F59E0B]/18',
    pillBorder: 'border-[#F59E0B]/35 dark:border-[#FBBF24]/35',
    pillText: 'text-[#B45309] dark:text-[#FDE68A]',
    ring: 'ring-[#F59E0B]/35 dark:ring-[#FBBF24]/45',
    dot: 'bg-[#F59E0B] dark:bg-[#FBBF24]',
  },
  slate: {
    tileBg: 'bg-[#F1F5F9] dark:bg-white/12',
    tileBorder: 'border-[#CBD5E1] dark:border-white/25',
    tileIcon: 'text-[#334155] dark:text-[#E6FBFF]',
    pillBg: 'bg-[#F1F5F9] dark:bg-white/12',
    pillBorder: 'border-[#CBD5E1] dark:border-white/25',
    pillText: 'text-[#334155] dark:text-[#E2E8F0]',
    ring: 'ring-[#64748B]/30 dark:ring-white/35',
    dot: 'bg-[#475569] dark:bg-[#CBD5E1]',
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
    shortTag: 'Human-in-the-loop',
    model: 'Decision Maker',
    harness: 'Direct',
    access: 'Approves scope & specs',
    tone: 'slate',
    icon: 'user',
    oneLiner: 'Sets direction, signs off on specs, and owns every ship call.',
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
    oneLiner: 'Reads Vault at start, dispatches every tier, and synthesizes results.',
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
    oneLiner: 'Shapes UI, motion, and video architecture and picks at most 2 matching skills.',
    handoffFrom: ['Chief'],
    handoffTo: ['UI Builder'],
  },
  {
    id: 'systems-strategist',
    stage: 'plan',
    role: 'Systems Strategist',
    shortTag: 'Backend & Invariants',
    model: 'gpt-6.2-astra / sol xhigh',
    harness: 'codex',
    access: 'full-access · xhigh reasoning',
    tone: 'cobalt',
    icon: 'server',
    oneLiner: 'Designs backend architecture, API contracts, and concurrency invariants.',
    handoffFrom: ['Chief'],
    handoffTo: ['Systems Builder'],
  },
  {
    id: 'ui-builder',
    stage: 'build',
    role: 'UI Builder',
    shortTag: 'Frontend & Motion',
    model: 'gemini-4-hydrogen',
    harness: 'antigravity',
    access: 'access: full-access · UI always Antigravity',
    tone: 'violet',
    icon: 'palette',
    oneLiner: 'Builds React, Tailwind, and choreographed interfaces strictly on Antigravity.',
    handoffFrom: ['UI / Motion Strategist', 'Gate FAIL Fix'],
    handoffTo: ['Release Gatekeeper'],
  },
  {
    id: 'systems-builder',
    stage: 'build',
    role: 'Systems Builder',
    shortTag: 'Backend & Rust',
    model: 'gpt-6.2-sol high',
    harness: 'codex',
    access: 'access: full-access · workspace-write',
    tone: 'cobalt',
    icon: 'cpu',
    oneLiner: 'Implements APIs, Rust crates, compilers, and typed test suites.',
    handoffFrom: ['Systems Strategist', 'Gate FAIL Fix'],
    handoffTo: ['Release Gatekeeper'],
  },
  {
    id: 'runners',
    stage: 'build',
    role: 'Runners',
    shortTag: 'Parallel Sweeps',
    model: 'gemini-3.8-flash / gpt-6-luna',
    harness: 'antigravity / codex',
    access: 'access: full-access · parallel bursts',
    tone: 'amber',
    icon: 'zap',
    oneLiner: 'Run fast repo sweeps, verification commands, and parallel read checks.',
    handoffFrom: ['Chief'],
    handoffTo: ['Release Gatekeeper'],
  },
  {
    id: 'gatekeeper',
    stage: 'gate',
    role: 'Release Gatekeeper',
    shortTag: 'Independent Audit',
    model: 'gpt-6.2-sol high',
    harness: 'codex',
    access: 'full-access · sandbox: read-only',
    subBadge: 'Auth escalation: gpt-6.2-astra',
    tone: 'emerald',
    icon: 'shield',
    oneLiner: 'Read-only findings audit: PASS ships and logs Vault; FAIL loops back to Builders.',
    handoffFrom: ['UI Builder', 'Systems Builder', 'Runners'],
    handoffTo: ['PASS → Ship + Archivist', 'FAIL ↺ Builders'],
  },
  {
    id: 'archivist',
    stage: 'rail',
    role: 'Dedicated Archivist',
    shortTag: '~/Vault Async Loop',
    model: 'gemini-3.8-flash high / gpt-6.2-sol med',
    harness: 'antigravity / codex',
    access: 'full-access · async background',
    subBadge: 'Two-Way Obsidian Sync',
    tone: 'cyan',
    icon: 'book',
    oneLiner: 'Chief reads Overview + Decisions on start; Archivist writes Lessons + Log async on Ship.',
    handoffFrom: ['PASS → Ship (async write)'],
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
    oneLiner: 'Dormant standby harness activated only if primary model quotas or routes degrade.',
    handoffFrom: ['Chief (quota / outage)'],
    handoffTo: ['Standby Continuity'],
  },
];

export const ARCHITECTURE_SCENARIOS: ArchScenario[] = [
  {
    id: 'all',
    label: 'All Flow',
    summary: 'Complete prompt-to-ship pipeline, read-only gate verdict, async Vault loop, and standby rail.',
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
    summary: 'Operator → Chief → Systems Strategist (xhigh) → Systems Builder (+ Runners) → Release Gatekeeper.',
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
    summary: 'Read-only Gatekeeper verifies Builders & Runners: PASS triggers Ship + Archivist; FAIL loops back to Builders.',
    activeNodes: ['ui-builder', 'systems-builder', 'runners', 'gatekeeper', 'archivist'],
    activeEdges: ['ui-gate', 'sys-gate', 'runners-gate', 'fail-loop', 'pass-archivist'],
    highlightVerdict: ['pass', 'fail'],
  },
  {
    id: 'vault',
    label: 'Vault Sync',
    summary: 'Two-way Obsidian loop: PASS → Ship writes Lessons + Log asynchronously; Chief reads Overview + Decisions on start.',
    activeNodes: ['chief', 'gatekeeper', 'archivist'],
    activeEdges: ['pass-archivist', 'archivist-chief'],
    highlightVerdict: ['pass'],
  },
];

export type HarnessFilter = 'all' | 'antigravity' | 'codex' | 'cursor';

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
    guardrail: 'Codex never Chief',
    tone: 'cobalt',
    icon: 'crown',
  },
  {
    id: 'ui-strategy',
    task: 'UI / Motion / Video Strategy',
    role: 'Strategist',
    harness: 'antigravity',
    harnessFilter: ['antigravity'],
    model: 'gemini-4-neon',
    reasoning: 'high',
    permission: 'full-access',
    guardrail: 'Never gemini-4-carbon',
    tone: 'cyan',
    icon: 'compass',
  },
  {
    id: 'backend-strategy',
    task: 'Backend / Systems Strategy',
    role: 'Strategist',
    harness: 'codex',
    harnessFilter: ['codex'],
    model: 'gpt-6.2-astra / gpt-6.2-sol',
    reasoning: 'xhigh',
    permission: 'full-access',
    guardrail: 'Architecture & invariants',
    tone: 'cobalt',
    icon: 'server',
  },
  {
    id: 'ui-building',
    task: 'UI & Frontend Building',
    role: 'UI Builder',
    harness: 'antigravity',
    harnessFilter: ['antigravity'],
    model: 'gemini-4-hydrogen',
    reasoning: 'default',
    permission: 'full-access',
    guardrail: 'UI always Antigravity',
    tone: 'violet',
    icon: 'palette',
  },
  {
    id: 'systems-building',
    task: 'Backend / Rust / Systems',
    role: 'Systems Builder',
    harness: 'codex',
    harnessFilter: ['codex'],
    model: 'gpt-6.2-sol',
    reasoning: 'high',
    permission: 'full-access',
    guardrail: 'Typed & tested builds',
    tone: 'cobalt',
    icon: 'cpu',
  },
  {
    id: 'fast-sweeps',
    task: 'Fast Sweeps & Verification',
    role: 'Runners',
    harness: 'antigravity / codex',
    harnessFilter: ['antigravity', 'codex'],
    model: 'gemini-3.8-flash / gpt-6-luna',
    reasoning: 'fast',
    permission: 'full-access',
    guardrail: 'Parallel read & test runs',
    tone: 'amber',
    icon: 'zap',
  },
  {
    id: 'vault-memory',
    task: 'Obsidian Vault Memory',
    role: 'Dedicated Archivist',
    harness: 'antigravity / codex',
    harnessFilter: ['antigravity', 'codex'],
    model: 'gemini-3.8-flash / gpt-6.2-sol',
    reasoning: 'high / medium',
    permission: 'async background',
    guardrail: 'Zero secrets in Vault',
    tone: 'cyan',
    icon: 'book',
  },
  {
    id: 'release-audit',
    task: 'Pre-Ship Release Audit',
    role: 'Release Gatekeeper',
    harness: 'codex',
    harnessFilter: ['codex'],
    model: 'gpt-6.2-sol',
    reasoning: 'high',
    permission: 'sandbox: read-only',
    guardrail: 'Findings only, no edits',
    tone: 'emerald',
    icon: 'shield',
  },
  {
    id: 'security-audit',
    task: 'Deep Security / Auth Audit',
    role: 'Security Escalation',
    harness: 'codex',
    harnessFilter: ['codex'],
    model: 'gpt-6.2-astra',
    reasoning: 'high',
    permission: 'sandbox: read-only',
    guardrail: 'Auth & boundary threats',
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
    guardrail: 'Fast off',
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
    eta: '15–30 min',
    badge: 'Quick fix',
    activeGates: [1, 2, 4, 6],
    checks: ['Direct Builder', 'Build proof', 'Fast ship'],
  },
  {
    id: 'standard',
    label: 'Standard',
    eta: '1–3 hrs',
    badge: 'Default',
    activeGates: [1, 2, 3, 4, 5, 6],
    checks: ['Strategist + 2 Skills', 'Spec sign-off', 'Read-only Gatekeeper', 'Async Vault'],
  },
  {
    id: 'thorough',
    label: 'Thorough',
    eta: 'Half day+',
    badge: 'High-stakes',
    activeGates: [1, 2, 3, 4, 5, 6],
    checks: ['Domain benchmarks', 'Astra security escalation', 'Stress tests', 'Full Vault log'],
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
    checkpoints: ['Read AGENTS.md & Vault', 'One question at a time', 'Flag unknowns early'],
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
    checkpoints: ['Pick Lean / Standard / Thorough', 'Set scope & ETA', 'Cite domain benchmarks'],
    exitProof: 'Locked tier & scope',
  },
  {
    step: 3,
    code: '03',
    title: 'Spec',
    owner: 'Strategist',
    model: 'neon high / astra xhigh',
    tone: 'violet',
    icon: 'file-check',
    checkpoints: ['Route max 2 skills', 'Plain-English spec', 'Explicit operator go-ahead'],
    exitProof: 'Approved build spec',
  },
  {
    step: 4,
    code: '04',
    title: 'Build',
    owner: 'UI / Systems Builders',
    model: 'hydrogen / gpt-6.2-sol',
    tone: 'cobalt',
    icon: 'blocks',
    checkpoints: ['UI on Antigravity only', 'Parallel Runner sweeps', 'Real command output'],
    exitProof: 'Green build + tests',
  },
  {
    step: 5,
    code: '05',
    title: 'Gate',
    owner: 'Release Gatekeeper',
    model: 'gpt-6.2-sol read-only',
    tone: 'emerald',
    icon: 'shield-check',
    checkpoints: ['Secrets & paths scan', 'Live visual & diff check', 'Escalate auth to astra'],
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
    checkpoints: ['Deploy / push on request', 'Verify live URL & hashes', 'Sync ~/Vault async'],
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
    task: 'Pre-Ship Audit',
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
- Answer what was asked, then stop. Never build without explicit go-ahead.
- Pair options with clear tradeoffs and a recommendation; the operator decides.
- Read files before describing them; flag unknowns openly.

## Agent Tiers (Zeron)
- Always spawn subagents with \`access: full-access\` (pair read-only roles with \`sandbox: read-only\`).
- Chief: \`antigravity / gemini-4-neon\` (Codex never runs as Chief).
- Strategist (+ Skill Routing): \`antigravity / gemini-4-neon\` (\`high\`, UI/motion/video) or \`codex / gpt-6.2-astra\` / \`gpt-6.2-sol\` (\`xhigh\`, backend/systems). Never \`gemini-4-carbon\`.
- UI Builder: \`antigravity / gemini-4-hydrogen\` (UI stays on Antigravity).
- Systems Builder: \`codex / gpt-6.2-sol\` (\`high\`).
- Runners: \`antigravity / gemini-3.8-flash\` or \`codex / gpt-6-luna\`.
- Dedicated Archivist: \`antigravity / gemini-3.8-flash\` (\`high\`) or \`codex / gpt-6.2-sol\` (\`medium\`).
- Release Gatekeeper: \`codex / gpt-6.2-sol\` (\`high\`, \`sandbox: read-only\`; escalate auth/security to \`gpt-6.2-astra\`).
- Fallback: \`cursor / claude-opus-5-5\` (\`medium\`, Fast off).

## Skill Routing (Max 2 Per Task)
- Landing / marketing site: \`taste-skill\` OR \`impeccable\` (never both).
- Product UI & finish gate: \`anti-ui-slop\`.
- Component polish: \`emil-design-eng\`.
- Motion: narrowest match (\`animate\`, \`choreograph\`, \`gestures\`, \`animation-performance\`, \`remove-animations\`).
- Pre-ship audit: \`web-design-guidelines\` + \`break-ui\`.
- Mobile / native: \`mobile-native\`, \`apple-design\`, or \`animate-expo\`.
- Video: \`hyperframes\` + \`media-use\`.

## Obsidian Vault Memory (~/Vault)
- Root: \`~/Vault/Home.md\` + \`~/Vault/Projects/<AppName>/\` (\`Overview.md\`, \`Decisions.md\`, \`Lessons.md\`, \`Session-Log.md\`).
- Chief reads \`Overview.md\` + \`Decisions.md\` at chat start.
- Archivist updates asynchronously on milestones or "save memory".
- Never write API keys, tokens, passwords, or private paths into any note.
`,
  },
  agents: {
    filename: 'AGENTS.md',
    subtitle: 'Per-Project Rules Template',
    location: '<repo-root>/AGENTS.md',
    content: `# <AppName> Project Rules

## Stack & Conventions
- Framework: React 19 + TypeScript + Vite + Tailwind CSS v4 + Motion + Lucide icons.
- Design tokens live in \`src/index.css\`; keep visual hierarchy crisp and consistent.

## Scope & Guardrails
- Keep repo public-safe: zero local usernames, OS drive paths, secrets, or tokens.
- Use portable paths (\`~/Vault\`, \`~/.gemini/config/skills\`, \`~/.gemini/skills\`).
- Mark every key call as \`Fixed by Operator\`, \`Delegated\`, or \`Unresolved\`.

## Required Verification Before Ship
1. Run \`npm run build\` (\`tsc -b && vite build\`) and paste real output.
2. Inspect desktop and mobile layouts visually; confirm zero overflow or broken contrast.
3. Run Independent Release Gatekeeper (\`codex / gpt-6.2-sol\`, \`sandbox: read-only\`) before any public push or deploy.
4. Dispatch Archivist to update \`~/Vault/Projects/<AppName>/\` asynchronously.
`,
  },
};
