import { useMemo, useState } from 'react';
import { Filter, GitBranch, Search, ShieldCheck, X } from 'lucide-react';
import {
  ROUTING_MATRIX,
  SKILLS_CATALOG,
  type SkillCategory,
} from '../data/workflowData';

type CategoryFilter = 'all' | SkillCategory;

const CATEGORY_TABS: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: 'All (38)' },
  { id: 'design', label: 'Design & Taste (9)' },
  { id: 'motion', label: 'Motion & Gestures (9)' },
  { id: 'engineering', label: 'Engineering & Audit (10)' },
  { id: 'mobile', label: 'Mobile & Swift (4)' },
  { id: 'video', label: 'HyperFrames Video (6)' },
];

const CATEGORY_BADGE: Record<SkillCategory, { label: string; classes: string }> = {
  design: {
    label: 'Design',
    classes: 'border-[#36D9C6]/45 bg-[#36D9C6]/10 text-[#36D9C6]',
  },
  motion: {
    label: 'Motion',
    classes: 'border-[#7DD3FC]/45 bg-[#7DD3FC]/10 text-[#7DD3FC]',
  },
  engineering: {
    label: 'Engineering',
    classes: 'border-[#0D7F7B] bg-[#0A3960] text-[#D7F9EE]',
  },
  mobile: {
    label: 'Mobile / Swift',
    classes: 'border-[#F4C97A]/40 bg-[#F4C97A]/10 text-[#F4C97A]',
  },
  video: {
    label: 'HyperFrames',
    classes: 'border-[#36D9C6]/35 bg-[#041B30] text-[#B6DCD2]',
  },
};

export function SkillsSection() {
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [query, setQuery] = useState('');

  const filteredSkills = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SKILLS_CATALOG.filter((skill) => {
      const matchesCategory = category === 'all' || skill.category === category;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        skill.slug.toLowerCase().includes(q) ||
        skill.description.toLowerCase().includes(q) ||
        skill.path.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  const resetFilters = () => {
    setCategory('all');
    setQuery('');
  };

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-[#0D7F7B]/25 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="font-mono text-xs font-medium uppercase tracking-widest text-[#36D9C6]">
              03 · Strategist Skill Routing
            </div>
            <h2
              id="skills-heading"
              className="mt-2 font-display text-2xl font-bold tracking-tight text-[#D7F9EE] sm:text-3xl"
            >
              38 Routed Skills Governed by One Strict Priority Ladder
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#B6DCD2]">
              Before UI, motion, audit, or video work starts, Strategist selects the narrowest
              matching skills from{' '}
              <code className="rounded bg-[#0A3960] px-1.5 py-0.5 font-mono text-xs text-[#36D9C6]">
                ~/.gemini/config/skills
              </code>{' '}
              and{' '}
              <code className="rounded bg-[#0A3960] px-1.5 py-0.5 font-mono text-xs text-[#36D9C6]">
                ~/.gemini/skills
              </code>
              .
            </p>
          </div>

          <div className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-[#36D9C6]/50 bg-[#36D9C6]/12 px-4 py-2.5 font-mono text-xs font-semibold text-[#36D9C6]">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>Max 2 Skills Per Task · Never Stack Broad Taste Skills</span>
          </div>
        </div>

        {/* Priority Hierarchy Bar */}
        <div className="mt-8 rounded-2xl border border-[#0D7F7B]/45 bg-[#041B30]/90 p-4 sm:p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#82B5B0]">
              <GitBranch className="h-4 w-4 text-[#36D9C6]" aria-hidden="true" />
              <span>Conflict Resolution Priority</span>
            </div>
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              <span className="rounded-lg border border-[#36D9C6]/60 bg-[#0A3960] px-3 py-1.5 font-semibold text-[#D7F9EE]">
                1. AGENTS.md / DESIGN.md
              </span>
              <span className="text-[#36D9C6]" aria-hidden="true">
                &gt;
              </span>
              <span className="rounded-lg border border-[#0D7F7B]/50 bg-[#072E50] px-3 py-1.5 text-[#D7F9EE]">
                2. Narrow Specialist Skill
              </span>
              <span className="text-[#36D9C6]" aria-hidden="true">
                &gt;
              </span>
              <span className="rounded-lg border border-[#0D7F7B]/40 bg-[#062A4A] px-3 py-1.5 text-[#B6DCD2]">
                3. Broad Design Skill
              </span>
            </div>
          </div>
        </div>

        {/* 7-Row Routing Matrix */}
        <div className="mt-6 overflow-hidden rounded-2xl border border-[#0D7F7B]/40 bg-[#072E50]">
          <div className="border-b border-[#0D7F7B]/35 bg-[#041B30]/75 px-5 py-3">
            <h3 className="font-display text-base font-bold text-[#D7F9EE]">
              7-Rule Task Routing Matrix
            </h3>
          </div>
          <div className="divide-y divide-[#0D7F7B]/25">
            {ROUTING_MATRIX.map((row) => (
              <div
                key={row.taskType}
                className="grid grid-cols-1 gap-2 px-5 py-3.5 md:grid-cols-12 md:items-center md:gap-4"
              >
                <div className="font-medium text-sm text-[#D7F9EE] md:col-span-4">
                  {row.taskType}
                </div>
                <div className="flex flex-wrap gap-1.5 md:col-span-4">
                  {row.primarySkills.map((slug) => (
                    <code
                      key={slug}
                      className="rounded-md border border-[#0D7F7B]/50 bg-[#041B30] px-2 py-0.5 font-mono text-xs text-[#36D9C6]"
                    >
                      {slug}
                    </code>
                  ))}
                </div>
                <div className="text-xs leading-relaxed text-[#B6DCD2] md:col-span-4">
                  <span className="font-mono text-[#82B5B0]">[{row.owner}] </span>
                  {row.rule}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Search + Category Filter Controls */}
        <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Filter 38 skills by category"
            className="flex flex-wrap gap-2"
          >
            {CATEGORY_TABS.map((tab) => {
              const selected = category === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setCategory(tab.id)}
                  className={`tactile-btn min-h-[38px] rounded-xl border px-3 py-1.5 text-xs font-semibold ${
                    selected
                      ? 'border-[#36D9C6] bg-[#36D9C6] text-[#031526]'
                      : 'border-[#0D7F7B]/45 bg-[#072E50] text-[#B6DCD2] hover:border-[#36D9C6]/60 hover:text-[#D7F9EE]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <label htmlFor="skills-search" className="sr-only">
              Search 38 routed skills
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#82B5B0]"
              aria-hidden="true"
            />
            <input
              id="skills-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Filter skills (e.g. choreograph, swift)..."
              className="min-h-[42px] w-full rounded-xl border border-[#0D7F7B]/50 bg-[#041B30] py-2 pr-9 pl-10 text-sm text-[#D7F9EE] placeholder:text-[#82B5B0] focus:border-[#36D9C6] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear skill search"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md p-1 text-[#82B5B0] hover:text-[#D7F9EE]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Results Count */}
        <div className="mt-4 flex items-center justify-between font-mono text-xs text-[#82B5B0]">
          <span className="inline-flex items-center gap-1.5">
            <Filter className="h-3.5 w-3.5 text-[#36D9C6]" aria-hidden="true" />
            Showing <strong className="text-[#D7F9EE]">{filteredSkills.length}</strong> of{' '}
            {SKILLS_CATALOG.length} routed skills
          </span>
          {(category !== 'all' || query !== '') && (
            <button
              type="button"
              onClick={resetFilters}
              className="font-mono text-xs text-[#36D9C6] underline-offset-4 hover:underline"
            >
              Reset filters
            </button>
          )}
        </div>

        {/* 38-Skill Catalog Grid — immediate updates, zero stagger */}
        {filteredSkills.length > 0 ? (
          <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredSkills.map((skill) => {
              const badge = CATEGORY_BADGE[skill.category];
              return (
                <article
                  key={skill.slug}
                  className="surface-card flex flex-col justify-between rounded-xl p-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <code className="font-mono text-sm font-semibold text-[#D7F9EE]">
                        {skill.slug}
                      </code>
                      <span
                        className={`shrink-0 rounded-md border px-2 py-0.5 font-mono text-[10px] font-medium ${badge.classes}`}
                      >
                        {badge.label}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#B6DCD2]">
                      {skill.description}
                    </p>
                  </div>
                  <div className="mt-3 truncate border-t border-[#0D7F7B]/25 pt-2 font-mono text-[11px] text-[#82B5B0]">
                    {skill.path}
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="mt-6 flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#0D7F7B]/50 bg-[#041B30]/60 px-6 py-12 text-center">
            <p className="font-display text-lg font-semibold text-[#D7F9EE]">
              No matching skills found
            </p>
            <p className="mt-1 text-sm text-[#82B5B0]">
              No skill slug, description, or path matched &ldquo;{query}&rdquo;.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="tactile-btn mt-4 min-h-[40px] rounded-xl bg-[#36D9C6] px-4 py-2 text-sm font-semibold text-[#031526] hover:bg-[#5ce5d5]"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
