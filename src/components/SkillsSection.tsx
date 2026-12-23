import { useMemo, useState } from 'react';
import {
  Activity,
  ArrowRight,
  Boxes,
  Bug,
  Code2,
  FileText,
  Film,
  FlaskConical,
  FolderOpen,
  Layers,
  LayoutTemplate,
  Palette,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Wand2,
  X,
} from 'lucide-react';
import {
  FULL_SKILLS,
  type FullSkillRecord,
  type SkillCategoryId,
} from '../data/realSkillsRaw';
import {
  SKILL_CATEGORIES,
  SKILL_ROUTING_RULES,
  TONE_STYLES,
  type SkillCategoryMeta,
  type SkillRouteRule,
} from '../data/workflowData';
import { SkillDocModal } from './SkillDocModal';

function CategoryIcon({
  icon,
  className,
}: {
  icon: SkillCategoryMeta['icon'];
  className?: string;
}) {
  switch (icon) {
    case 'layers':
      return <Layers className={className} aria-hidden="true" />;
    case 'palette':
      return <Palette className={className} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={className} aria-hidden="true" />;
    case 'bug':
      return <Bug className={className} aria-hidden="true" />;
    case 'flask':
      return <FlaskConical className={className} aria-hidden="true" />;
    case 'code':
      return <Code2 className={className} aria-hidden="true" />;
    case 'smartphone':
      return <Smartphone className={className} aria-hidden="true" />;
    case 'film':
      return <Film className={className} aria-hidden="true" />;
  }
}

function RouteIcon({
  icon,
  className,
}: {
  icon: SkillRouteRule['icon'];
  className?: string;
}) {
  switch (icon) {
    case 'layout':
      return <LayoutTemplate className={className} aria-hidden="true" />;
    case 'boxes':
      return <Boxes className={className} aria-hidden="true" />;
    case 'wand':
      return <Wand2 className={className} aria-hidden="true" />;
    case 'activity':
      return <Activity className={className} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'smartphone':
      return <Smartphone className={className} aria-hidden="true" />;
    case 'film':
      return <Film className={className} aria-hidden="true" />;
  }
}

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | SkillCategoryId>('all');
  const [query, setQuery] = useState('');
  const [activeSkill, setActiveSkill] = useState<FullSkillRecord | null>(null);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: FULL_SKILLS.length };
    for (const skill of FULL_SKILLS) {
      counts[skill.category] = (counts[skill.category] ?? 0) + 1;
    }
    return counts;
  }, []);

  const skillMap = useMemo(() => {
    const map = new Map<string, FullSkillRecord>();
    for (const skill of FULL_SKILLS) {
      map.set(skill.slug, skill);
    }
    return map;
  }, []);

  const filteredSkills = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FULL_SKILLS.filter((skill) => {
      if (selectedCategory !== 'all' && skill.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      return (
        skill.slug.toLowerCase().includes(q) ||
        skill.summary.toLowerCase().includes(q) ||
        skill.category.toLowerCase().includes(q) ||
        skill.installPath.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, query]);

  function openSkillBySlug(slug: string) {
    const found = skillMap.get(slug);
    if (found) {
      setActiveSkill(found);
    }
  }

  return (
    <section
      id="skills"
      className="border-t border-[#E4E4E7] bg-[#FAFAFA] py-16 dark:border-[#27272A] dark:bg-[#0D0D10] sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header + Search */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-md border border-[#E4E4E7] bg-[#FFFFFF] px-2.5 py-1 font-mono text-xs font-semibold text-[#09090B] dark:border-[#27272A] dark:bg-[#111114] dark:text-[#FAFAFA]">
              <Sparkles className="size-3.5 text-[#7C3AED] dark:text-[#A78BFA]" aria-hidden="true" />
              <span>Real SKILL.md Library</span>
            </span>
            <h2 className="text-balance mt-3 font-display text-3xl font-bold tracking-tight text-[#09090B] dark:text-[#FAFAFA] sm:text-4xl">
              {FULL_SKILLS.length} Curated Skills
            </h2>
            <p className="text-pretty mt-2 max-w-2xl text-sm leading-relaxed text-[#3F3F46] dark:text-[#D4D4D8] sm:text-base">
              Click any card to read, copy, or download the full sanitized SKILL.md instruction file.
            </p>
          </div>

          <div className="relative w-full lg:w-80">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-[#52525B] dark:text-[#A1A1AA]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              enterKeyHint="search"
              autoCapitalize="none"
              autoCorrect="off"
              placeholder="Search skills (e.g. animate, swift)..."
              aria-label="Filter skills"
              className="h-11 w-full rounded-xl border border-[#E4E4E7] bg-[#FFFFFF] pr-10 pl-10 text-base text-[#09090B] placeholder:text-[#52525B] focus:border-[#09090B] focus:outline-none dark:border-[#27272A] dark:bg-[#111114] dark:text-[#FAFAFA] dark:placeholder:text-[#A1A1AA] dark:focus:border-[#FAFAFA] sm:text-sm"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute top-1/2 right-2 flex size-8 -translate-y-1/2 items-center justify-center rounded-lg text-[#52525B] hover:bg-[#F4F4F5] hover:text-[#09090B] dark:text-[#A1A1AA] dark:hover:bg-[#18181B] dark:hover:text-[#FAFAFA]"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            ) : null}
          </div>
        </div>

        {/* Clean Structured Skill Routing Grid (Max 2 Per Task) */}
        <div className="mt-7 rounded-2xl border border-[#E4E4E7] bg-[#FFFFFF] p-5 dark:border-[#27272A] dark:bg-[#111114]">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="rounded-md bg-[#09090B] px-2.5 py-0.5 font-mono text-[11px] font-bold text-white dark:bg-[#FAFAFA] dark:text-[#09090B]">
                MAX 2 / TASK
              </span>
              <h3 className="font-display text-sm font-bold text-[#09090B] dark:text-[#FAFAFA]">
                Strategist Skill Routing Guide
              </h3>
            </div>
            <span className="text-xs text-[#52525B] dark:text-[#A1A1AA]">
              Click any skill badge to open its SKILL.md
            </span>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {SKILL_ROUTING_RULES.map((rule) => {
              const tone = TONE_STYLES[rule.tone];
              return (
                <div
                  key={rule.task}
                  className="flex items-center justify-between gap-2 rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] px-3 py-2.5 dark:border-[#27272A] dark:bg-[#18181B]"
                >
                  <div className="flex min-w-0 items-center gap-2">
                    <RouteIcon icon={rule.icon} className={`size-4 shrink-0 ${tone.tileIcon}`} />
                    <span className="truncate text-xs font-semibold text-[#09090B] dark:text-[#FAFAFA]">
                      {rule.task}
                    </span>
                  </div>
                  <div className="flex shrink-0 flex-wrap items-center gap-1">
                    {rule.skills.map((slug) => (
                      <button
                        key={slug}
                        type="button"
                        onClick={() => openSkillBySlug(slug)}
                        className="btn-tactile rounded-md border border-[#E4E4E7] bg-[#FFFFFF] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#09090B] hover:border-[#09090B] dark:border-[#3F3F46] dark:bg-[#111114] dark:text-[#FAFAFA] dark:hover:border-[#FAFAFA]"
                      >
                        {slug}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="no-scrollbar snap-rail -mx-4 mt-6 flex flex-nowrap gap-2 overflow-x-auto px-4 py-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:py-0"
          role="tablist"
          aria-label="Filter skills by category"
        >
          {SKILL_CATEGORIES.map((category) => {
            const active = selectedCategory === category.id;
            const count = categoryCounts[category.id] ?? 0;

            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category.id)}
                className={[
                  'snap-item shrink-0 whitespace-nowrap inline-flex min-h-[38px] items-center gap-2 rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150',
                  active
                    ? 'border-[#09090B] bg-[#09090B] text-white dark:border-[#FAFAFA] dark:bg-[#FAFAFA] dark:text-[#09090B]'
                    : 'border-[#E4E4E7] bg-[#FFFFFF] text-[#3F3F46] hover:border-[#A1A1AA] hover:text-[#09090B] dark:border-[#27272A] dark:bg-[#111114] dark:text-[#D4D4D8] dark:hover:border-[#52525B] dark:hover:text-[#FAFAFA]',
                ].join(' ')}
              >
                <CategoryIcon
                  icon={category.icon}
                  className={`size-3.5 ${
                    active ? 'text-white dark:text-[#09090B]' : TONE_STYLES[category.tone].tileIcon
                  }`}
                />
                <span>{category.label}</span>
                <span
                  className={[
                    'rounded px-1.5 py-0.5 font-mono text-[10px] font-bold tabular-nums',
                    active
                      ? 'bg-white/20 text-white dark:bg-black/15 dark:text-[#09090B]'
                      : 'bg-[#F4F4F5] text-[#09090B] dark:bg-[#18181B] dark:text-[#FAFAFA]',
                  ].join(' ')}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        {filteredSkills.length === 0 ? (
          <div className="mt-7 rounded-2xl border border-[#E4E4E7] bg-[#FFFFFF] p-10 text-center dark:border-[#27272A] dark:bg-[#111114]">
            <p className="font-display text-base font-bold text-[#09090B] dark:text-[#FAFAFA]">
              No skills match &ldquo;{query}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedCategory('all');
              }}
              className="btn-tactile mt-3 inline-flex min-h-[40px] items-center rounded-lg bg-[#09090B] px-4 py-2 text-xs font-semibold text-white dark:bg-[#FAFAFA] dark:text-[#09090B]"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredSkills.map((skill) => {
              const catMeta =
                SKILL_CATEGORIES.find((c) => c.id === skill.category) ?? SKILL_CATEGORIES[0];
              const tone = TONE_STYLES[catMeta.tone];

              return (
                <article
                  key={skill.slug}
                  className="card-interactive flex flex-col justify-between rounded-2xl border border-[#E4E4E7] bg-[#FFFFFF] p-5 dark:border-[#27272A] dark:bg-[#111114]"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span
                          className={`flex size-9 shrink-0 items-center justify-center rounded-xl border ${tone.tileBg} ${tone.tileBorder}`}
                        >
                          <CategoryIcon icon={catMeta.icon} className={`size-4 ${tone.tileIcon}`} />
                        </span>
                        <h3 className="truncate font-mono text-sm font-bold text-[#09090B] dark:text-[#FAFAFA]">
                          {skill.slug}
                        </h3>
                      </div>

                      <span className="shrink-0 rounded-md border border-[#E4E4E7] bg-[#FAFAFA] px-2 py-0.5 text-[11px] font-semibold text-[#52525B] dark:border-[#27272A] dark:bg-[#18181B] dark:text-[#A1A1AA]">
                        {catMeta.label}
                      </span>
                    </div>

                    <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-[#3F3F46] dark:text-[#D4D4D8]">
                      {skill.summary}
                    </p>
                  </div>

                  <div className="mt-4 space-y-2.5 border-t border-[#E4E4E7] pt-3.5 dark:border-[#27272A]">
                    <div className="flex items-center gap-1.5 rounded-lg bg-[#FAFAFA] px-2.5 py-1.5 font-mono text-[11px] text-[#52525B] dark:bg-[#18181B] dark:text-[#A1A1AA]">
                      <FolderOpen className="size-3.5 shrink-0 text-[#09090B] dark:text-[#FAFAFA]" aria-hidden="true" />
                      <span className="truncate">{skill.installPath}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveSkill(skill)}
                      className="btn-tactile flex min-h-[40px] w-full items-center justify-between rounded-lg border border-[#E4E4E7] bg-[#FFFFFF] px-3.5 py-2 text-xs font-semibold text-[#09090B] hover:border-[#09090B] hover:bg-[#FAFAFA] dark:border-[#27272A] dark:bg-[#18181B] dark:text-[#FAFAFA] dark:hover:border-[#FAFAFA]"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <FileText className="size-3.5" aria-hidden="true" />
                        <span>Open SKILL.md</span>
                      </span>
                      <ArrowRight className="size-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      <SkillDocModal skill={activeSkill} onClose={() => setActiveSkill(null)} />
    </section>
  );
}
