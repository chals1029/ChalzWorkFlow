export type TierGroup = 'command' | 'build' | 'governance';

export interface AgentTier {
  id: string;
  name: string;
  shortName: string;
  group: TierGroup;
  groupLabel: string;
  models: string[];
  access: string;
  sandbox: string;
  scope: string;
  responsibilities: string[];
  hardRule: string;
  graphPos: { x: number; y: number };
  edgesTo: string[];
}

export interface DeliveryGate {
  id: string;
  step: string;
  title: string;
  owner: string;
  trigger: string;
  summary: string;
  checklist: string[];
  exitArtifact: string;
  failureRule: string;
}

export interface SizingMode {
  id: 'lean' | 'standard' | 'thorough';
  label: string;
  badge: string;
  estimate: string;
  summary: string;
  activeRoles: string[];
  requiredGates: string[];
  verificationDepth: string;
  bestFor: string;
}

export interface TaskModelAssignment {
  task: string;
  role: string;
  providerModel: string;
  reasoningMode: string;
  guardrail: string;
}

export interface RoutingRule {
  taskType: string;
  primarySkills: string[];
  owner: string;
  rule: string;
}

export type SkillCategory = 'design' | 'motion' | 'engineering' | 'mobile' | 'video';

export interface SkillEntry {
  slug: string;
  category: SkillCategory;
  description: string;
  path: string;
}

export interface VaultFile {
  id: string;
  path: string;
  filename: string;
  actorBadge: 'Read by Chief' | 'Written async by Archivist';
  decisionTag?: 'Fixed by Chalz' | 'Delegated' | 'Unresolved';
  updatedAt: string;
  lines: string[];
}

export interface RuleTemplate {
  id: 'gemini' | 'agents';
  filename: string;
  subtitle: string;
  location: string;
  content: string;
}

export const AGENT_TIERS: AgentTier[] = [
  {
    id: 'chief',
    name: 'Chief',
    shortName: 'Chief',
    group: 'command',
    groupLabel: 'Command & Strategy',
    models: ['antigravity / gemini-4-neon'],
    access: 'access: full-access',
    sandbox: 'workspace-write',
    scope: 'Goal orchestration, Vault startup reads, and specialist dispatch',
    responsibilities: [
      'Reads ~/Vault/Projects/<Project>/Overview.md and Decisions.md at chat start',
      'Drives the 1-question-at-a-time exploration and Sizing Gate sign-off',
      'Dispatches Strategist, Builders, Runners, Archivist, and Gatekeeper via Zeron',
    ],
    hardRule: 'Codex never runs as Chief.',
    graphPos: { x: 320, y: 74 },
    edgesTo: ['strategist', 'builders', 'runners', 'archivist', 'gatekeeper', 'fallback'],
  },
  {
    id: 'strategist',
    name: 'Strategist (+ Skill Routing)',
    shortName: 'Strategist',
    group: 'command',
    groupLabel: 'Command & Strategy',
    models: [
      'antigravity / gemini-4-neon (high) — UI, motion, video',
      'codex / gpt-6.2-astra or gpt-6.2-sol (xhigh) — Systems & backend',
    ],
    access: 'access: full-access',
    sandbox: 'read-only / spec',
    scope: 'Architecture specs, domain benchmarks, and skill routing',
    responsibilities: [
      'Cites domain benchmarks and authors plain-English specs before build starts',
      'Selects at most 2 skills per task from ~/.gemini/config/skills',
      'Resolves precedence: AGENTS.md > Narrow Specialist > Broad Design Skill',
    ],
    hardRule: 'Never uses gemini-4-carbon as Strategist.',
    graphPos: { x: 120, y: 176 },
    edgesTo: ['builders'],
  },
  {
    id: 'builders',
    name: 'Builders',
    shortName: 'Builders',
    group: 'build',
    groupLabel: 'Build & Run',
    models: [
      'antigravity / gemini-4-hydrogen — UI & frontend',
      'codex / gpt-6.2-sol — Systems & backend',
    ],
    access: 'access: full-access',
    sandbox: 'workspace-write',
    scope: 'Parallel spec execution and verified code delivery',
    responsibilities: [
      'Executes signed UI and Systems specs concurrently without scope drift',
      'Runs real builds and tests and pastes exact terminal output as evidence',
      'Follows project AGENTS.md theme, privacy, and code-quality constraints',
    ],
    hardRule: 'UI always stays on Antigravity.',
    graphPos: { x: 320, y: 206 },
    edgesTo: ['gatekeeper', 'archivist'],
  },
  {
    id: 'runners',
    name: 'Runners',
    shortName: 'Runners',
    group: 'build',
    groupLabel: 'Build & Run',
    models: ['antigravity / gemini-3.8-flash', 'codex / gpt-6-luna'],
    access: 'access: full-access',
    sandbox: 'workspace-write',
    scope: 'Fast codebase sweeps, targeted searches, and verification runs',
    responsibilities: [
      'Executes parallel file discovery, grep audits, and fast test checks',
      'Handles routine deterministic toil so Chief and Builders stay clean',
      'Surfaces exact command exit codes and line references without guessing',
    ],
    hardRule: 'Never alters architecture specs or overrides Gatekeeper findings.',
    graphPos: { x: 520, y: 176 },
    edgesTo: ['builders', 'gatekeeper'],
  },
  {
    id: 'archivist',
    name: 'Dedicated Archivist',
    shortName: 'Archivist',
    group: 'governance',
    groupLabel: 'Memory & Gate',
    models: ['antigravity / gemini-3.8-flash (high)', 'codex / gpt-6.2-sol (medium)'],
    access: 'access: full-access',
    sandbox: 'vault-write',
    scope: 'Asynchronous Obsidian vault memory writer under ~/Vault',
    responsibilities: [
      'Maintains Home.md and Projects/<Name>/{Overview,Decisions,Lessons,Session-Log}.md',
      'Tags every decision as Fixed by Chalz, Delegated, or Unresolved with [[wikilinks]]',
      'Runs asynchronously on milestones, "save memory", or "log this" requests',
    ],
    hardRule: 'Never writes API keys, OAuth secrets, passwords, or private tokens to ~/Vault.',
    graphPos: { x: 145, y: 322 },
    edgesTo: ['chief'],
  },
  {
    id: 'gatekeeper',
    name: 'Independent Release Gatekeeper',
    shortName: 'Gatekeeper',
    group: 'governance',
    groupLabel: 'Memory & Gate',
    models: [
      'codex / gpt-6.2-sol (high)',
      'codex / gpt-6.2-astra — Deep auth/security escalation',
    ],
    access: 'access: full-access',
    sandbox: 'sandbox: read-only',
    scope: 'Findings-only pre-push and pre-release safety audit',
    responsibilities: [
      'Scans source, copyable templates, and built artifacts for leaked paths or secrets',
      'Verifies .gitignore, license/privacy accuracy, SHA-256 checksums, and live URLs',
      'Returns strict PASS / BLOCK findings before any public git push or deploy',
    ],
    hardRule: 'Read-only findings only; blocks deploy on any secret, drive path, or failed check.',
    graphPos: { x: 320, y: 332 },
    edgesTo: ['chief'],
  },
  {
    id: 'fallback',
    name: 'Fallback',
    shortName: 'Fallback',
    group: 'governance',
    groupLabel: 'Memory & Gate',
    models: ['cursor / claude-opus-5-5 (medium · Fast off)'],
    access: 'access: full-access',
    sandbox: 'hot-standby',
    scope: 'Quota exhaustion or provider stall continuity',
    responsibilities: [
      'Takes over seamlessly if a primary provider hits quota or stalls mid-turn',
      'Preserves the exact AGENTS.md, Sizing Gate, and privacy constraints',
      'Keeps Fast mode disabled to guarantee deterministic reasoning quality',
    ],
    hardRule: 'Fast off; activates only when primary provider quota or availability fails.',
    graphPos: { x: 495, y: 322 },
    edgesTo: ['chief'],
  },
];

export const DELIVERY_GATES: DeliveryGate[] = [
  {
    id: 'explore',
    step: '01',
    title: 'Explore',
    owner: 'Chief',
    trigger: 'New goal, feature request, or ambiguous bug',
    summary:
      'Clarify intent one question at a time without dumping multi-question forms or premature code.',
    checklist: [
      'Read ~/Vault/Projects/<Name>/Overview.md and Decisions.md first',
      'Ask one sharp, high-leverage question per turn when scope is ambiguous',
      'Flag mistaken assumptions plainly with concrete tradeoffs',
    ],
    exitArtifact: 'Confirmed problem statement & constraint baseline',
    failureRule:
      'Never start building without an explicit go-ahead; mark open calls Unresolved.',
  },
  {
    id: 'sizing',
    step: '02',
    title: 'Sizing Gate',
    owner: 'Chief + Chalz',
    trigger: 'Problem statement agreed',
    summary:
      'Lock execution depth to lean, standard (default), or thorough with explicit scope and time estimates.',
    checklist: [
      'Propose lean / standard / thorough with concrete tradeoffs and ETA',
      'Confirm which agent tiers and verification gates are mandatory',
      'Tag ownership on every call: Fixed by Chalz, Delegated, or Unresolved',
    ],
    exitArtifact: 'Signed Sizing Tier (default: standard)',
    failureRule:
      'Do not escalate scope silently mid-build; re-open Sizing Gate if complexity doubles.',
  },
  {
    id: 'spec',
    step: '03',
    title: 'Benchmarks & Spec',
    owner: 'Strategist',
    trigger: 'Sizing Gate signed',
    summary:
      'Cite real domain benchmarks, pick at most 2 specialist skills, and get plain-English spec sign-off.',
    checklist: [
      'Cite comparable domain benchmarks and verified technical constraints',
      'Route max 2 skills from ~/.gemini/config/skills or ~/.gemini/skills',
      'Deliver plain-English spec with file map, motion timings, and edge cases',
    ],
    exitArtifact: 'Approved Architecture & Choreography Spec',
    failureRule:
      'Max 2 skills per task; never stack overlapping broad taste skills or use gemini-4-carbon.',
  },
  {
    id: 'build',
    step: '04',
    title: 'Parallel Build',
    owner: 'Builders + Runners',
    trigger: 'Plain-English spec approved',
    summary:
      'Execute UI on Antigravity and Systems on Codex in parallel, verified with pasted real command output.',
    checklist: [
      'Keep UI work on antigravity / gemini-4-hydrogen and Systems on codex / gpt-6.2-sol',
      'Run Runners in parallel for grep checks, asset audits, and test sweeps',
      'Paste real compiler, test, and build terminal output after the final edit',
    ],
    exitArtifact: 'Verified working tree + pasted tsc/vite/test output',
    failureRule:
      'Recurring failure rule: on a 2nd repeat, costly miss, or "log this", record exact user quote, root cause, and structural fix in AGENTS.md (max 12 active rules).',
  },
  {
    id: 'gatekeeper',
    step: '05',
    title: 'Release Gatekeeper',
    owner: 'Independent Release Gatekeeper',
    trigger: 'Before any public git push, deploy, or binary release',
    summary:
      'Read-only audit scanning secrets, local usernames, Windows drive paths, .gitignore, licenses, and live URLs.',
    checklist: [
      'Scan source, copyable templates, and dist/ for secrets, emails, or drive paths',
      'Verify .gitignore coverage, privacy/license accuracy, and SHA-256 digests',
      'Confirm live URLs and clean browser rendering with zero console errors',
    ],
    exitArtifact: 'Clean Read-Only Gatekeeper PASS Report',
    failureRule:
      'Any leaked path, token, or unverified claim issues an automatic BLOCK until fixed.',
  },
  {
    id: 'ship',
    step: '06',
    title: 'Ship & Vault Sync',
    owner: 'Chief + Dedicated Archivist',
    trigger: 'Gatekeeper PASS verdict',
    summary:
      'Publish the release and dispatch Dedicated Archivist asynchronously to persist project memory in ~/Vault.',
    checklist: [
      'Deploy verified build or publish tagged release artifact',
      'Dispatch Archivist in background to update Overview, Decisions, Lessons, Session-Log',
      'Link project folder from ~/Vault/Home.md with [[wikilinks]] and #tags',
    ],
    exitArtifact: 'Live deployment + synced ~/Vault project notes',
    failureRule:
      'Archivist never blocks delivery, and never stores secrets, tokens, or credentials in ~/Vault.',
  },
];

export const SIZING_MODES: SizingMode[] = [
  {
    id: 'lean',
    label: 'Lean',
    badge: '15–30 min · Focused Patch',
    estimate: '1 Builder + Runner · Gates 01, 04, 05',
    summary:
      'Fast surgical fix or small single-component tweak where architecture is already settled.',
    activeRoles: ['Chief', 'UI or Systems Builder', 'Runner', 'Release Gatekeeper'],
    requiredGates: ['01 Explore', '04 Parallel Build', '05 Release Gatekeeper'],
    verificationDepth: 'Targeted typecheck + unit tests + Gatekeeper diff scan',
    bestFor: 'Copy updates, isolated bug fixes, single-file refactors',
  },
  {
    id: 'standard',
    label: 'Standard',
    badge: 'Default · 1–3 hrs · Feature / App',
    estimate: 'Full 6-Gate Loop · Parallel Builders',
    summary:
      'Default operating mode balancing speed with Strategist skill routing, parallel execution, and Vault sync.',
    activeRoles: [
      'Chief',
      'Strategist',
      'Builders (UI + Systems)',
      'Runners',
      'Release Gatekeeper',
      'Dedicated Archivist',
    ],
    requiredGates: [
      '01 Explore',
      '02 Sizing Gate',
      '03 Benchmarks & Spec',
      '04 Parallel Build',
      '05 Release Gatekeeper',
      '06 Ship & Vault Sync',
    ],
    verificationDepth: 'Full tsc + production build + browser inspection + Gatekeeper audit',
    bestFor: 'Web apps, multi-section UI builds, CLI tools, new product features',
  },
  {
    id: 'thorough',
    label: 'Thorough',
    badge: 'Half-day+ · High-Assurance',
    estimate: 'Dual Strategist + Security Escalation',
    summary:
      'Deep architectural sign-off, worst-case UI stress testing, and gpt-6.2-astra security escalation.',
    activeRoles: [
      'Chief',
      'Strategist (UI + Systems)',
      'Parallel Builders',
      'Runners',
      'Gatekeeper + gpt-6.2-astra',
      'Dedicated Archivist',
      'Fallback Standby',
    ],
    requiredGates: [
      '01 Explore',
      '02 Sizing Gate',
      '03 Benchmarks & Spec',
      '04 Parallel Build',
      '05 Release Gatekeeper (+ Security)',
      '06 Ship & Vault Sync',
    ],
    verificationDepth: 'Full build + break-ui stress suite + SHA-256 + security audit',
    bestFor: 'Auth flows, public releases, binary builds, multi-service architecture',
  },
];

export const TASK_MODEL_ASSIGNMENTS: TaskModelAssignment[] = [
  {
    task: 'Chat orchestration, decisions & specialist dispatch',
    role: 'Chief',
    providerModel: 'antigravity / gemini-4-neon',
    reasoningMode: 'default · full-access',
    guardrail: 'Codex never runs as Chief',
  },
  {
    task: 'UI, motion, video strategy & skill routing',
    role: 'Strategist',
    providerModel: 'antigravity / gemini-4-neon',
    reasoningMode: 'high · read-only',
    guardrail: 'Never uses gemini-4-carbon; max 2 skills',
  },
  {
    task: 'Backend, systems & security architecture',
    role: 'Strategist',
    providerModel: 'codex / gpt-6.2-astra or gpt-6.2-sol',
    reasoningMode: 'xhigh · read-only',
    guardrail: 'Architecture & threat specs before code',
  },
  {
    task: 'Frontend UI, layout, CSS & motion implementation',
    role: 'UI Builder',
    providerModel: 'antigravity / gemini-4-hydrogen',
    reasoningMode: 'full-access · workspace-write',
    guardrail: 'UI work always stays on Antigravity',
  },
  {
    task: 'Rust, Win32, API & systems implementation',
    role: 'Systems Builder',
    providerModel: 'codex / gpt-6.2-sol',
    reasoningMode: 'high · workspace-write',
    guardrail: 'Strict module boundary from UI layer',
  },
  {
    task: 'Fast searches, sweeps & test/build verification',
    role: 'Runners',
    providerModel: 'antigravity / gemini-3.8-flash or codex / gpt-6-luna',
    reasoningMode: 'fast · full-access',
    guardrail: 'High-speed checks without blocking Chief',
  },
  {
    task: 'Obsidian Vault memory sync (background async)',
    role: 'Dedicated Archivist',
    providerModel: 'antigravity / gemini-3.8-flash or codex / gpt-6.2-sol',
    reasoningMode: 'high / medium · async',
    guardrail: 'Never writes secrets, tokens, or passwords',
  },
  {
    task: 'Pre-push code, leak, license & live URL audit',
    role: 'Release Gatekeeper',
    providerModel: 'codex / gpt-6.2-sol',
    reasoningMode: 'high · sandbox: read-only',
    guardrail: 'Findings only; blocks any unsafe release',
  },
  {
    task: 'Deep auth, crypto & security audit escalation',
    role: 'Security Gatekeeper',
    providerModel: 'codex / gpt-6.2-astra',
    reasoningMode: 'high · sandbox: read-only',
    guardrail: 'Mandatory on auth or privileged paths',
  },
  {
    task: 'Quota exhaustion or provider stall recovery',
    role: 'Fallback',
    providerModel: 'cursor / claude-opus-5-5',
    reasoningMode: 'medium · Fast off',
    guardrail: 'Standby only when primary tiers stall',
  },
];

export const ROUTING_MATRIX: RoutingRule[] = [
  {
    taskType: 'New marketing / landing / company site',
    primarySkills: ['taste-skill', 'impeccable'],
    owner: 'Strategist (neon high)',
    rule: 'Pick ONE broad design skill, never stack both simultaneously.',
  },
  {
    taskType: 'Product UI, SaaS flows & anti-slop finish gate',
    primarySkills: ['anti-ui-slop'],
    owner: 'Strategist / UI Builder',
    rule: 'Ground layout in real product UI states and run the pre-ship finish gate.',
  },
  {
    taskType: 'Component polish (hover, press, popovers, tooltips)',
    primarySkills: ['emil-design-eng'],
    owner: 'UI Builder (hydrogen)',
    rule: 'Focus on tactile micro-details, crisp press feedback, and origin-aware transitions.',
  },
  {
    taskType: 'Animation, choreography & motion performance',
    primarySkills: ['animate', 'choreograph', 'gestures', 'animation-performance', 'remove-animations'],
    owner: 'Strategist (neon high)',
    rule: 'Pick the single narrowest motion skill that fits the exact interaction problem.',
  },
  {
    taskType: 'Pre-ship UI / UX / accessibility & stress audit',
    primarySkills: ['web-design-guidelines', 'break-ui'],
    owner: 'Gatekeeper / UI Builder',
    rule: 'Pair guidelines compliance with worst-case data stress testing when needed.',
  },
  {
    taskType: 'Mobile / native web & Swift / Expo feel',
    primarySkills: ['mobile-native', 'apple-design', 'animate-expo', 'write-swift'],
    owner: 'Strategist / UI Builder',
    rule: 'Select the platform-matched native skill; keep reduced-motion fallbacks intact.',
  },
  {
    taskType: 'Promo videos, motion ads & rendered reels',
    primarySkills: ['hyperframes', 'media-use'],
    owner: 'Strategist (neon high)',
    rule: 'Pair HTML-to-video timeline composition with local/licensed media sourcing.',
  },
];

export const SKILLS_CATALOG: SkillEntry[] = [
  // Design & Taste (9)
  {
    slug: 'taste-skill',
    category: 'design',
    description: 'Editorial landing-page taste system with equal edges, plain copy, and anti-slop finish gates.',
    path: '~/.gemini/config/skills/taste-skill',
  },
  {
    slug: 'impeccable',
    category: 'design',
    description: 'Comprehensive frontend design critique, hierarchy, typography, and design-system shaping.',
    path: '~/.gemini/config/skills/impeccable',
  },
  {
    slug: 'anti-ui-slop',
    category: 'design',
    description: 'Product UI design contract enforcing real screen patterns, required states, and pre-ship gates.',
    path: '~/.gemini/config/skills/anti-ui-slop',
  },
  {
    slug: 'gemini-frontend-design',
    category: 'design',
    description: 'Structured aesthetic direction and layout architecture for custom web interfaces.',
    path: '~/.gemini/config/skills/gemini-frontend-design',
  },
  {
    slug: 'emil-design-eng',
    category: 'design',
    description: 'Invisible component polish for press states, popover origins, tooltips, and tactile feel.',
    path: '~/.gemini/config/skills/emil-design-eng',
  },
  {
    slug: 'learn-taste',
    category: 'design',
    description: 'Extract and codify visual taste references into reusable tokens and layout rules.',
    path: '~/.gemini/config/skills/learn-taste',
  },
  {
    slug: 'ask-emil',
    category: 'design',
    description: 'Rapid design-engineering Q&A on subtle interaction details and UI restraint.',
    path: '~/.gemini/config/skills/ask-emil',
  },
  {
    slug: 'pick-ui-library',
    category: 'design',
    description: 'Evaluate headless primitives, component kits, and styling tradeoffs before scaffolding.',
    path: '~/.gemini/config/skills/pick-ui-library',
  },
  {
    slug: 'ask-sonner',
    category: 'design',
    description: 'Wire, theme, and troubleshoot Sonner toast stacks, promise toasts, and modal layering.',
    path: '~/.gemini/config/skills/ask-sonner',
  },

  // Motion & Gestures (9)
  {
    slug: 'animate',
    category: 'motion',
    description: 'Build purposeful single-element transitions by choosing curve, duration, and interruptibility.',
    path: '~/.gemini/config/skills/animate',
  },
  {
    slug: 'choreograph',
    category: 'motion',
    description: 'Coordinate multi-part entrances, view swaps, and shrinking staggers into one coherent motion.',
    path: '~/.gemini/config/skills/choreograph',
  },
  {
    slug: 'gestures',
    category: 'motion',
    description: 'Author 1:1 finger-tracking drag, swipe, fling, and snap-point sheet interactions.',
    path: '~/.gemini/config/skills/gestures',
  },
  {
    slug: 'animation-performance',
    category: 'motion',
    description: 'Keep animations inside frame budgets using composite-only transforms and off-main-thread work.',
    path: '~/.gemini/config/skills/animation-performance',
  },
  {
    slug: 'animation-vocabulary',
    category: 'motion',
    description: 'Reverse-lookup glossary turning vague motion descriptions into exact engineering terms.',
    path: '~/.gemini/config/skills/animation-vocabulary',
  },
  {
    slug: 'find-animation-opportunities',
    category: 'motion',
    description: 'Read-only audit identifying high-value state transitions that benefit from motion.',
    path: '~/.gemini/config/skills/find-animation-opportunities',
  },
  {
    slug: 'improve-animations',
    category: 'motion',
    description: 'Survey existing codebase motion and produce prioritized implementation plans.',
    path: '~/.gemini/config/skills/improve-animations',
  },
  {
    slug: 'remove-animations',
    category: 'motion',
    description: 'Strip decorative or high-frequency motion that slows down keyboard and data workflows.',
    path: '~/.gemini/config/skills/remove-animations',
  },
  {
    slug: 'review-animations',
    category: 'motion',
    description: 'Critique motion timing, easing curves, interruption handling, and reduced-motion compliance.',
    path: '~/.gemini/config/skills/review-animations',
  },

  // Engineering & Audit (10)
  {
    slug: 'web-design-guidelines',
    category: 'engineering',
    description: 'Audit interfaces against Web Interface Guidelines for accessibility, semantics, and UX.',
    path: '~/.gemini/config/skills/web-design-guidelines',
  },
  {
    slug: 'break-ui',
    category: 'engineering',
    description: 'Stress-test layouts with worst-case long strings, empty states, CJK/emoji, and extreme counts.',
    path: '~/.gemini/config/skills/break-ui',
  },
  {
    slug: 'frontend-engineering',
    category: 'engineering',
    description: 'Production TypeScript, React architecture, state boundaries, and resilient bundle structure.',
    path: '~/.gemini/config/skills/frontend-engineering',
  },
  {
    slug: 'coding-workflow',
    category: 'engineering',
    description: 'Disciplined edit-verify loop keeping patches minimal, deterministic, and easy to review.',
    path: '~/.gemini/config/skills/coding-workflow',
  },
  {
    slug: 'code-review',
    category: 'engineering',
    description: 'Senior diff review checking correctness, edge cases, duplication, and contract safety.',
    path: '~/.gemini/config/skills/code-review',
  },
  {
    slug: 'debugging',
    category: 'engineering',
    description: 'Root-cause isolation using minimal reproduction, bisecting state, and telemetry checks.',
    path: '~/.gemini/config/skills/debugging',
  },
  {
    slug: 'testing',
    category: 'engineering',
    description: 'Design fast, non-flaky unit and integration tests covering real failure modes.',
    path: '~/.gemini/config/skills/testing',
  },
  {
    slug: 'performance-optimization',
    category: 'engineering',
    description: 'Profile render bottlenecks, memory churn, and bundle bloat with concrete before/after metrics.',
    path: '~/.gemini/config/skills/performance-optimization',
  },
  {
    slug: 'prototype',
    category: 'engineering',
    description: 'Rapid interactive proof-of-concept validation before committing to full production build.',
    path: '~/.gemini/config/skills/prototype',
  },
  {
    slug: 'team-handoff',
    category: 'engineering',
    description: 'Package specs, tokens, and verification artifacts cleanly for downstream builders.',
    path: '~/.gemini/config/skills/team-handoff',
  },

  // Mobile & Swift (4)
  {
    slug: 'apple-design',
    category: 'mobile',
    description: 'Fluid physical springs, spatial consistency, optical typography, and translucent depth on web.',
    path: '~/.gemini/config/skills/apple-design',
  },
  {
    slug: 'mobile-native',
    category: 'mobile',
    description: 'Fix touch highlight flashes, 100svh viewport bugs, notch safe-areas, and tap latency.',
    path: '~/.gemini/config/skills/mobile-native',
  },
  {
    slug: 'animate-expo',
    category: 'mobile',
    description: 'React Native Reanimated, Gesture Handler, and expo-haptics running smoothly on UI thread.',
    path: '~/.gemini/config/skills/animate-expo',
  },
  {
    slug: 'write-swift',
    category: 'mobile',
    description: 'Modern Swift 6 data-race safety, value modeling, @concurrent actors, and Swift Testing.',
    path: '~/.gemini/config/skills/write-swift',
  },

  // HyperFrames Video (6)
  {
    slug: 'hyperframes',
    category: 'video',
    description: 'Author HTML-to-video launch films, explainers, and motion reels under the render contract.',
    path: '~/.gemini/skills/hyperframes',
  },
  {
    slug: 'hyperframes-cli',
    category: 'video',
    description: 'Scaffold projects, inspect frame captures, edit timelines, and render final video outputs.',
    path: '~/.gemini/skills/hyperframes-cli',
  },
  {
    slug: 'hyperframes-registry',
    category: 'video',
    description: 'Search 450+ editable HyperFrames transitions, kinetic type blocks, charts, and 3D overlays.',
    path: '~/.gemini/skills/hyperframes-registry',
  },
  {
    slug: 'media-use',
    category: 'video',
    description: 'Source, generate, color-grade, and mix music, SFX, voiceover, and footage for video.',
    path: '~/.gemini/skills/media-use',
  },
  {
    slug: 'reverse-any-video',
    category: 'video',
    description: 'Rebuild reference videos frame-by-frame as editable HyperFrames HTML compositions.',
    path: '~/.gemini/skills/reverse-any-video',
  },
  {
    slug: 'style-sampling',
    category: 'video',
    description: 'Produce new video episodes matching proven explainer, brand 3D, or editorial styles.',
    path: '~/.gemini/skills/style-sampling',
  },
];

export const VAULT_FILES: VaultFile[] = [
  {
    id: 'home',
    path: '~/Vault/Home.md',
    filename: 'Home.md',
    actorBadge: 'Read by Chief',
    updatedAt: 'Synced by Dedicated Archivist',
    lines: [
      '# ChalzVault Index',
      '',
      'Root operating memory for all active engineering projects. #index #operating-model',
      '',
      '## Active Projects',
      '- [[Projects/OxiDIR/Overview]] — Pure Rust + Win32 never-freeze file explorer (9.22 MiB EXE) #rust #win32 #shipped',
      '- [[Projects/OxiDIR/Decisions]] — Signed architecture & release calls #decisions',
      '- [[Projects/OxiDIR/Lessons]] — Structural fixes from recurring misses #lessons',
      '- [[Projects/OxiDIR/Session-Log]] — Milestone history & Gatekeeper verdicts #log',
      '',
      '## Memory Contract',
      '- Chief reads `Overview.md` and `Decisions.md` at session start.',
      '- Dedicated Archivist writes async after milestones or `"save memory"`.',
      '- Zero credentials, API keys, or local machine paths ever stored.',
    ],
  },
  {
    id: 'overview',
    path: '~/Vault/Projects/OxiDIR/Overview.md',
    filename: 'Overview.md',
    actorBadge: 'Read by Chief',
    decisionTag: 'Fixed by Chalz',
    updatedAt: 'OxiDIR v0.1.0-beta Shipped',
    lines: [
      '# OxiDIR — Project Overview',
      '',
      'Never-freeze native Windows file explorer written in pure Rust + direct Win32 APIs.',
      'Links: [[Home]] · [[Projects/OxiDIR/Decisions]] · [[Projects/OxiDIR/Lessons]]',
      '',
      '## Verified Metrics',
      '- Binary footprint: `9.22 MiB` single portable executable #rust #performance',
      '- Automated test suite: `103/103` passing tests (`GPL-3.0-only`) #testing',
      '- Web landing & docs: `https://oxidir.vercel.app` #shipped',
      '',
      '## Active Stack',
      '- Core engine: Rust workspace + Win32 `FindFirstFileExW` & `IFileOperation`',
      '- Showcase site: React 19 + Vite 7 + Tailwind CSS v4',
    ],
  },
  {
    id: 'decisions',
    path: '~/Vault/Projects/OxiDIR/Decisions.md',
    filename: 'Decisions.md',
    actorBadge: 'Read by Chief',
    decisionTag: 'Delegated',
    updatedAt: 'Gate 02 & 03 Lock',
    lines: [
      '# OxiDIR — Architecture Decisions',
      '',
      'Linked from [[Projects/OxiDIR/Overview]] · Tag status explicitly on every row. #decisions',
      '',
      '| Call | Status | Owner | Rationale |',
      '| :--- | :--- | :--- | :--- |',
      '| Single portable Win32 binary | [Fixed by Chalz] | Chalz | Zero Electron or .NET runtime overhead |',
      '| Rust + Win32 file engine | [Delegated] | Strategist (gpt-6.2-sol) | Off-thread FindFirstFileExW + Recycle-Bin-only delete |',
      '| Custom obsidian glass shell & properties | [Fixed by Chalz] | UI Builder (gemini-4-hydrogen) | Match app theme across context menus & dialogs |',
      '| Code-signing certificate | [Unresolved] | Chalz | Deferred for public v0.1.0-beta channel |',
    ],
  },
  {
    id: 'lessons',
    path: '~/Vault/Projects/OxiDIR/Lessons.md',
    filename: 'Lessons.md',
    actorBadge: 'Written async by Archivist',
    decisionTag: 'Fixed by Chalz',
    updatedAt: 'Rule #4 Logged',
    lines: [
      '# OxiDIR — Lessons & Structural Fixes',
      '',
      'Triggered on 2nd repeat, costly miss, or `"log this"`. #lessons #gatekeeper',
      '',
      '## 2026-04 — Pre-Push Path Hygiene',
      '- **Chalz Quote:** "Never let local user paths leak into public templates or build output."',
      '- **Root Cause:** Example snippet copied raw config paths instead of `~/Vault`.',
      '- **Structural Fix:** Independent Release Gatekeeper (`sandbox: read-only`) greps `src/`, `index.html`, and `dist/` before any public push. #privacy',
      '- **Cross-link:** Enforced in [[Projects/OxiDIR/Session-Log]] and `AGENTS.md`.',
    ],
  },
  {
    id: 'session-log',
    path: '~/Vault/Projects/OxiDIR/Session-Log.md',
    filename: 'Session-Log.md',
    actorBadge: 'Written async by Archivist',
    decisionTag: 'Fixed by Chalz',
    updatedAt: 'Gate 06 Complete',
    lines: [
      '# OxiDIR — Session Log',
      '',
      'Chronological milestone log linked to [[Projects/OxiDIR/Overview]]. #session-log #shipped',
      '',
      '## Milestone: v0.1.0-beta Public Release',
      '- **01 Explore & 02 Sizing:** Locked `standard` mode with 6-gate sign-off.',
      '- **04 Parallel Build:** `cargo test` reported `103 passed; 0 failed` (`9.22 MiB` release EXE).',
      '- **05 Release Gatekeeper:** `codex / gpt-6.2-sol high` (`sandbox: read-only`) verified SHA-256 checksum, `.gitignore`, zero leaked paths, and live `https://oxidir.vercel.app`.',
      '- **06 Vault Sync:** Archived asynchronously by Dedicated Archivist. #verified',
    ],
  },
];

export const RULE_TEMPLATES: RuleTemplate[] = [
  {
    id: 'gemini',
    filename: 'GEMINI.md',
    subtitle: 'Global Operating Model & Skill Routing Rules',
    location: '~/.gemini/GEMINI.md',
    content: `# Chalz Global Operating Rules

Applies across every workspace unless project \`AGENTS.md\` sets a stricter rule.

## Communication & Decision Flow
- Stay concise; lead with outcome, key tradeoffs, and what needs a call.
- Answer what was asked, then stop. Never build without explicit go-ahead.
- Explore one question at a time -> Sizing Gate (\`lean\` / \`standard\` / \`thorough\`, default \`standard\`).
- Mark decisions explicitly: \`Fixed by Chalz\`, \`Delegated\`, or \`Unresolved\`.

## Agent Tiers (Zeron)
- **Access:** Always spawn subagents with \`access: full-access\` (pair read-only roles with \`sandbox: read-only\`).
- **Chief:** \`antigravity / gemini-4-neon\` (Codex never runs as Chief).
- **Strategist (+ Skill Routing):** \`antigravity / gemini-4-neon\` (high) for UI/motion/video, or \`codex / gpt-6.2-astra\` / \`gpt-6.2-sol\` (xhigh) for systems. Never use \`gemini-4-carbon\`.
- **Builders:** \`antigravity / gemini-4-hydrogen\` (UI always stays on Antigravity) or \`codex / gpt-6.2-sol\` (systems).
- **Runners:** \`antigravity / gemini-3.8-flash\` or \`codex / gpt-6-luna\`.
- **Dedicated Archivist:** \`antigravity / gemini-3.8-flash\` (high) or \`codex / gpt-6.2-sol\` (medium) -> writes async to \`~/Vault\`.
- **Independent Release Gatekeeper:** \`codex / gpt-6.2-sol\` (high, \`sandbox: read-only\`; escalate security audits to \`gpt-6.2-astra\`).
- **Fallback:** \`cursor / claude-opus-5-5\` (medium, Fast off).

## Skill Routing (Max 2 Skills Per Task)
- Select at most 2 matching skills from \`~/.gemini/config/skills\` or \`~/.gemini/skills\`.
- Priority: \`AGENTS.md\` / \`DESIGN.md\` > Narrow Specialist Skill > Broad Design Skill.
- Never stack overlapping broad taste skills on the same task.

## Obsidian Vault Memory (\`~/Vault\`)
- Read \`~/Vault/Projects/<Project>/Overview.md\` and \`Decisions.md\` at chat start.
- Dispatch Dedicated Archivist asynchronously on milestones, \`"save memory"\`, or \`"log this"\`.
- NEVER store API keys, OAuth secrets, passwords, or private tokens in \`~/Vault\`.`,
  },
  {
    id: 'agents',
    filename: 'AGENTS.md',
    subtitle: 'Project-Local Rules Starter (Overrides Global on Conflict)',
    location: './AGENTS.md',
    content: `# Project Rules Starter

- **Stack:** React 19 + TypeScript + Vite 7 + Tailwind CSS v4 + \`motion\` + \`lucide-react\`.
- **Visual Theme:** **Ocean Depths** (\`#062A4A\` Abyss Navy, \`#0D7F7B\` Deep Teal, \`#36D9C6\` Bioluminescent Aqua, \`#D7F9EE\` Mint Ice).
- **Quality & Motion:** Zero purple/violet gradients, zero raw emoji, zero \`whileInView\` scroll fade-ins.
- **Privacy & Safety (Hard Gate):** Public repo — NEVER include local usernames, Windows drive paths, emails, or tokens in source, templates, or build output. Always use \`~/Vault\` and \`~/.gemini/config/skills\`.
- **Recurring Failures:** On a 2nd repeat or \`"log this"\`, record exact user quote, root cause, and structural fix here (max 12 active rules).
- **Verification:** Must pass \`npm run build\` (\`tsc -b && vite build\`), live browser inspection, and read-only Release Gatekeeper audit before deploy.`,
  },
];

export const PROOF_PROJECT = {
  name: 'OxiDIR',
  tagline: 'Shipped via the 6-Gate ChalzWorkFlow Loop',
  summary:
    'A never-freeze native Windows file explorer engineered in pure Rust, GPU-accelerated UI, and direct Win32 APIs, audited by the read-only Release Gatekeeper before public launch.',
  liveUrl: 'https://oxidir.vercel.app',
  repoUrl: 'https://github.com/chals1029/OxiDIR',
  metrics: [
    { label: 'Core Stack', value: 'Pure Rust + Native Win32' },
    { label: 'Portable Binary', value: '9.22 MiB single EXE' },
    { label: 'Automated Tests', value: '103 / 103 passing' },
    { label: 'Release License', value: 'GPL-3.0-only · v0.1.0-beta' },
  ],
  gatekeeperChecks: [
    {
      label: 'Secrets & Path Hygiene',
      detail: 'Zero local usernames, drive letters, emails, or tokens across source and dist/',
    },
    {
      label: 'Repository & License Guard',
      detail: '.gitignore verified; GPL-3.0-only and offline privacy claims match public binary',
    },
    {
      label: 'Deterministic Verification',
      detail: 'SHA-256 release binary digest published alongside pasted cargo test output',
    },
    {
      label: 'Live Endpoint Check',
      detail: 'oxidir.vercel.app and GitHub v0.1.0-beta release verified live prior to Vault sync',
    },
  ],
};
