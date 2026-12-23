<p align="center"><img src="docs/assets/chalzworkflow-logo.svg" alt="ChalzWorkFlow logo" width="88" /></p>

<h1 align="center">ChalzWorkFlow</h1>

<p align="center">A multi agent AI operating model, 6 gate delivery pipeline, and 38 skill library built for shipping production software.</p>

<p align="center">
  <a href="https://chalzworkflow.vercel.app"><img src="https://img.shields.io/badge/website-chalzworkflow.vercel.app-09090b.svg" alt="Website: chalzworkflow.vercel.app" /></a>
  <img src="https://img.shields.io/badge/ADE-Zeron-18181b.svg" alt="ADE: Zeron" />
  <img src="https://img.shields.io/badge/skills-38%20curated-2563eb.svg" alt="38 Curated Skills" />
  <img src="https://img.shields.io/badge/react-19-0284c7.svg" alt="React 19" />
  <img src="https://img.shields.io/badge/typescript-5.9-3178c6.svg" alt="TypeScript 5.9" />
  <img src="https://img.shields.io/badge/privacy-zero%20secrets-059669.svg" alt="Zero Secrets" />
</p>

<p align="center">
  <img src="docs/screens/hero.png" alt="ChalzWorkFlow Interactive System Blueprint and Hero" width="100%" />
</p>

- Runs **7 specialized AI agent tiers** across **Antigravity**, **Codex**, and **Cursor** inside Zeron ADE so no single model plans, builds, and approves its own work.
- Enforces a **6 gate delivery pipeline** (`Explore` → `Size` → `Spec` → `Build` → `Gate` → `Ship`) with an independent **read only Release Gatekeeper** before any public push or release.
- Bundles **38 real, sanitized `SKILL.md` instruction files** across UI/UX, Motion, Debugging, Testing, Engineering, Mobile/Swift, and Video with one click copy, download, and portable install paths.
- Pairs **Graphify** (local Tree-sitter AST code graph) with **Obsidian Vault** (async Markdown decisions, lessons, and session logs) under a strict **zero secrets** policy.

---

## Quick Start & Usage

1. Browse the live interactive showcase at **[chalzworkflow.vercel.app](https://chalzworkflow.vercel.app)** to trace scenarios, inspect role handoffs, and copy any of the 38 `SKILL.md` files.
2. Copy the starter `GEMINI.md` (global rules at `~/.gemini/GEMINI.md`) and `AGENTS.md` (per repo rules at `<repo-root>/AGENTS.md`) directly from the **Templates** section.

| Capability | Runtime / Requirement |
| :--- | :--- |
| **Interactive Blueprint, Model Matrix, 6 Gate Pipeline, 38 Skill Viewer &amp; Starter Configs** | **100% Static Client App** with zero backend, zero accounts, and zero telemetry. |
| **Skill Installation (`~/.gemini/config/skills` &amp; `~/.gemini/skills`)** | **Portable Markdown Files** usable across Antigravity, Codex, Cursor, and Claude Code. |
| **Graphify + Obsidian Vault Memory (`graphify-out/` &amp; `~/Vault/`)** | **100% Local First** with zero vector database and zero cloud lock in. |

---

## Visual Showcase

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/screens/models.png" alt="ChalzWorkFlow Model Matrix and Active Subscriptions" width="100%" />
      <br />
      <sub><b>Model Matrix &amp; Active Subscriptions</b>: Filter all 10 task assignments across Antigravity (4x Gemini Pro), Codex (1x GPT Plus), and Cursor (1x Cursor Pro) with exact reasoning tiers and guardrails.</sub>
    </td>
    <td width="50%" valign="top">
      <img src="docs/screens/pipeline.png" alt="ChalzWorkFlow 6 Gate Delivery Pipeline" width="100%" />
      <br />
      <sub><b>6 Gate Delivery Pipeline</b>: Switch between Lean, Standard, and Thorough sizing tiers to inspect required checkpoints, owners, and exit proofs from first question to verified ship.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/screens/skills.png" alt="ChalzWorkFlow 38 Curated Skills Library and Router" width="100%" />
      <br />
      <sub><b>38 Curated Skills &amp; Max 2 Router</b>: Search and filter sanitized <code>SKILL.md</code> guides across 7 categories with one click copy, download, and portable install paths.</sub>
    </td>
    <td width="50%" valign="top">
      <img src="docs/screens/memory.png" alt="Graphify and Obsidian Vault Two Layer Memory" width="100%" />
      <br />
      <sub><b>Two Layer Memory (Graphify + Obsidian Vault)</b>: Local Tree-sitter code structure graph paired with async Markdown decisions, lessons, and a strict zero secrets shield.</sub>
    </td>
  </tr>
</table>

---

## Agent Tiers & Model Matrix

| Task | Role | Harness | Model | Reasoning | Access | Guardrail |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Orchestration &amp; Dispatch** | Chief | `antigravity` | `gemini-4-neon` | `adaptive` | `full-access` | Codex never runs as Chief |
| **UI, Motion &amp; Video Strategy** | Strategist | `antigravity` | `gemini-4-neon` | `high` | `full-access` | Never use `gemini-4-carbon` |
| **Backend &amp; Systems Strategy** | Strategist | `codex` | `gpt-6.3-astra` | `high` | `full-access` | Owns invariants &amp; GPT backup |
| **UI &amp; Frontend Building** | UI Builder | `antigravity` | `gemini-4-hydrogen` | `default` | `full-access` | UI always stays on Antigravity |
| **Backend, Rust &amp; Systems** | Systems Builder | `codex` | `gpt-6.3-astra` | `high` | `full-access` | Typed, verified builds required |
| **Fast Sweeps &amp; Verification** | Runners | `antigravity / codex` | `gemini-3.8-flash` / `gpt-6.2-sol` | `fast / low to med` | `full-access` | Parallel reads and test runs |
| **Graphify + Obsidian Memory** | Dedicated Archivist | `antigravity / codex` | `gemini-3.8-flash` / `gpt-6.3-astra` | `high` | `async background` | Zero secrets in Vault or graph |
| **Pre Ship Release Audit** | Release Gatekeeper | `codex` | `gpt-6.3-astra` | `high` | `sandbox: read-only` | Findings only, zero code edits |
| **Deep Security &amp; Auth Audit** | Security Gate | `codex` | `gpt-6.3-astra` | `high` | `sandbox: read-only` | Auth &amp; boundary threat review |
| **Fallback Standby** | Backup Harness | `cursor` | `claude-opus-5-5` | `medium` | `standby` | Fast off, used only on limits |

<details>
<summary>Active subscription pool (6 seats)</summary>

| Seats | Plan | Harness | Primary Responsibility |
| :--- | :--- | :--- | :--- |
| **4x** | Gemini Pro | `Antigravity` | Parallel pool powering Chief, UI Strategist, UI Builder, Flash Runners, and Archivist. |
| **1x** | GPT Plus | `Codex` | Powers Systems Strategist, Systems Builder, Read Only Gatekeeper (`gpt-6.3-astra high`), and Sol Runners. |
| **1x** | Cursor Pro | `Cursor` | Standby backup rail for Fallback (`claude-opus-5-5 medium`, Fast off) whenever primary limits hit. |

</details>

---

## 6 Gate Delivery Pipeline & Skill Routing

| Sizing Tier | Typical ETA | Active Gates | Required Checks |
| :--- | :--- | :--- | :--- |
| **Lean** | `15 to 30 min` | `01, 02, 04, 06` | Direct Builder, real build proof, fast ship |
| **Standard (Default)** | `1 to 3 hrs` | `01 to 06` | Strategist + max 2 skills, plain English spec sign off, read only Gatekeeper, async Vault |
| **Thorough** | `Half day+` | `01 to 06` | Domain benchmarks, `gpt-6.3-astra` security audit, stress tests, full Vault log |

<details>
<summary>Complete 6 gate checklist &amp; Strategist Max 2 skill routing table</summary>

### 6 Delivery Gates

| Gate | Stage | Owner | Exit Proof |
| :--- | :--- | :--- | :--- |
| **01** | **Explore** | Chief (`gemini-4-neon`) | Confirmed intent after reading `AGENTS.md` and Vault |
| **02** | **Size** | Chief + Operator | Locked sizing tier, scope, ETA, and benchmarks |
| **03** | **Spec** | Strategist (`neon high` / `astra high`) | Approved plain English spec with max 2 routed skills |
| **04** | **Build** | UI / Systems Builders | Green build and test output pasted verbatim |
| **05** | **Gate** | Release Gatekeeper (`gpt-6.3-astra read-only`) | Zero blocker findings across secrets, paths, diffs, and auth |
| **06** | **Ship** | Chief + Archivist (`flash high` async) | Verified live URLs, release hashes, and updated `~/Vault` |

### Strategist Skill Routing (Max 2 Per Task)

| Task Type | Routed Skills |
| :--- | :--- |
| **Landing / Company Site** | `taste-skill` OR `impeccable` (pick one, never both) |
| **Product UI &amp; Required States** | `anti-ui-slop` |
| **Component Polish** | `emil-design-eng` |
| **Motion &amp; Sequence** | `animate`, `choreograph` (narrowest match) |
| **Pre Ship Audit** | `web-design-guidelines`, `break-ui` |
| **Mobile &amp; Swift** | `mobile-native`, `write-swift` |
| **Promo Video** | `hyperframes`, `media-use` |

</details>

---

## Two Layer Memory Architecture

| Layer | Location | What It Stores | Lifecycle |
| :--- | :--- | :--- | :--- |
| **Layer 1: Graphify** | `graphify-out/` | Tree-sitter AST code graph (`graph.json`) and cluster summary (`GRAPH_REPORT.md`) | Chief reads on start; queried via `graphify explain` and `graphify path` |
| **Layer 2: Obsidian Vault** | `~/Vault/Projects/<AppName>/` | `Overview.md`, `Decisions.md`, `Lessons.md`, `Session-Log.md` with `[[wikilinks]]` and `#tags` | Chief reads Overview &amp; Decisions on start; Archivist writes async on Ship |

<details>
<summary>Memory &amp; decision tracking layout</summary>

```text
Workspace + Persistent Memory
 ├── graphify-out/
 │    ├── graph.json          -> Tree-sitter AST CALLS & IMPORTS edges (0 Vector DB)
 │    └── GRAPH_REPORT.md     -> Architecture clusters & blast radius summary
 └── ~/Vault/
      ├── Home.md             -> Global project index
      └── Projects/<AppName>/
           ├── Overview.md    -> Current state, stack, live URLs (Chief reads on start)
           ├── Decisions.md   -> Fixed by Operator / Delegated / Unresolved calls
           ├── Lessons.md     -> Root causes & structural fixes (Archivist writes async)
           └── Session-Log.md -> Verified milestones, commits & deploy IDs
```

</details>

---

## Star History

<a href="https://www.star-history.com/?repos=chals1029%2FChalzWorkFlow&type=date&legend=top-left">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=chals1029/ChalzWorkFlow&type=date&theme=dark&legend=top-left" />
    <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=chals1029/ChalzWorkFlow&type=date&legend=top-left" />
    <img alt="Star History Chart" src="https://api.star-history.com/chart?repos=chals1029/ChalzWorkFlow&type=date&legend=top-left" />
  </picture>
</a>

---

## Local Development & Architecture

```bash
# Install dependencies (Node.js 20+ recommended)
npm install

# Run local Vite dev server
npm run dev

# Typecheck and create optimized production bundle
npm run build
npm run preview
```

<details>
<summary>Project structure &amp; stack</summary>

```text
ChalzWorkFlow (React 19 + TypeScript 5.9 + Vite 7 + Tailwind CSS v4 + Motion)
 ├── index.html                          -> Metadata, Google Fonts, zero FOUC theme init
 ├── src/
 │    ├── App.tsx                        -> Single page editorial layout
 │    ├── index.css                      -> Crisp flat B&W tokens, dot grid, focus rings
 │    ├── hooks/useTheme.ts              -> Default Light Mode + Dark Mode toggle sync
 │    ├── data/
 │    │    ├── workflowData.ts           -> Agent tiers, models, 6 gates, routing & templates
 │    │    └── realSkillsRaw.ts          -> 38 sanitized SKILL.md instruction records
 │    └── components/
 │         ├── Navbar.tsx & Footer.tsx   -> Flat navigation, theme toggle, GitHub & social links
 │         ├── HeroSection.tsx           -> Lead summary, 4 metric strip & ArchitectureDiagram
 │         ├── ArchitectureDiagram.tsx   -> Interactive SVG bezier blueprint & scenario tracer
 │         ├── ModelsSection.tsx         -> Subscription filter & spacious 3 col model matrix
 │         ├── PipelineSection.tsx       -> Sizing tier toggle & 6 gate checkpoint stepper
 │         ├── SkillsSection.tsx         -> Search, Max 2 skill router & category library
 │         ├── SkillDocModal.tsx         -> High contrast Markdown viewer with copy & download
 │         ├── VaultSection.tsx          -> Side by side Graphify + Obsidian Vault explorer
 │         └── TemplatesSection.tsx      -> Copy/download GEMINI.md & AGENTS.md starter studio
 └── docs/
      ├── assets/chalzworkflow-logo.svg  -> Monochrome vector brand mark
      └── screens/                       -> Live showcase captures (hero, models, pipeline, skills, memory)
```

</details>

---

## Privacy & Safety

- **Zero secrets &amp; portable paths:** All bundled `SKILL.md` files, starter templates, and source modules are sanitized to exclude API keys, OAuth tokens, local usernames, personal emails, and OS drive paths (`~/Vault`, `~/.gemini/config/skills`, `~/.gemini/skills`).
- **Zero telemetry:** Static frontend served via Vercel with no tracking pixels, analytics cookies, or third party sign in requirements.
- **Built by:** [Charles Samontañez (Chalz)](https://chalz.xyz) · [GitHub (@chals1029)](https://github.com/chals1029) · [YouTube (@imnotchalz)](https://www.youtube.com/@imnotchalz)
