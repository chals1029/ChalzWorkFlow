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
      className="mono-band-alt border-t border-black/8 py-14 dark:border-white/10 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Search */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="glass-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 font-mono text-xs font-semibold text-[#0A0A0A] dark:text-white">
              <Sparkles className="h-3.5 w-3.5 text-[#7C3AED] dark:text-[#A78BFA]" aria-hidden="true" />
              <span>Real SKILL.md Library</span>
            </span>
            <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-[#0A0A0A] dark:text-white sm:text-4xl">
              {FULL_SKILLS.length} Curated Skills
            </h2>
            <p className="mt-1.5 text-sm font-medium text-[#525252] dark:text-[#D4D4D4] sm:text-base">
              Tap any card to read, copy, or download the full sanitized SKILL.md.
            </p>
          </div>

          <div className="relative w-full lg:w-80">
            <Search
              className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#525252] dark:text-[#A3A3A3]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              enterKeyHint="search"
              autoCapitalize="none"
              autoCorrect="off"
              placeholder="Filter skills (e.g. animate, swift)..."
              aria-label="Filter skills"
              className="glass-pill h-12 w-full rounded-full pr-11 pl-11 text-base text-[#0A0A0A] placeholder:text-[#525252] focus:border-[#0A0A0A] focus:outline-none dark:text-white dark:placeholder:text-[#A3A3A3] dark:focus:border-white sm:h-11 sm:text-sm"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute top-1/2 right-2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-[#525252] hover:bg-black/6 hover:text-[#0A0A0A] dark:text-[#A3A3A3] dark:hover:bg-white/12 dark:hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : null}
          </div>
        </div>

        {/* Max 2 Skills Routing Strip */}
        <div className="glass-card mt-6 rounded-3xl p-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-[#0A0A0A] px-2.5 py-0.5 font-mono text-[11px] font-bold text-white dark:bg-white dark:text-[#050505]">
                MAX 2 / TASK
              </span>
              <span className="font-display text-sm font-bold text-[#0A0A0A] dark:text-white">
                Strategist Skill Router
              </span>
            </div>
            <span className="text-xs font-medium text-[#525252] dark:text-[#A3A3A3]">
              Tap any routed skill pill to inspect its SKILL.md
            </span>
          </div>

          <div className="no-scrollbar snap-rail -mx-1 flex flex-nowrap gap-2 overflow-x-auto px-1 pb-0.5 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
            {SKILL_ROUTING_RULES.map((rule) => {
              const tone = TONE_STYLES[rule.tone];
              return (
                <div
                  key={rule.task}
                  className="snap-item inline-flex shrink-0 items-center gap-1.5 rounded-full border border-black/10 bg-white/80 px-3 py-1.5 shadow-2xs dark:border-white/14 dark:bg-white/7"
                >
                  <RouteIcon icon={rule.icon} className={`h-3.5 w-3.5 ${tone.tileIcon}`} />
                  <span className="whitespace-nowrap text-xs font-semibold text-[#0A0A0A] dark:text-white">
                    {rule.task}
                  </span>
                  <ArrowRight className="h-3 w-3 text-[#525252] dark:text-[#A3A3A3]" aria-hidden="true" />
                  {rule.skills.map((slug) => (
                    <button
                      key={slug}
                      type="button"
                      onClick={() => openSkillBySlug(slug)}
                      className="btn-tactile whitespace-nowrap rounded-full border border-black/14 bg-[#F5F5F5] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#0A0A0A] transition-colors duration-150 hover:border-[#0A0A0A] hover:bg-white dark:border-white/22 dark:bg-white/12 dark:text-white dark:hover:border-white dark:hover:bg-white/20"
                    >
                      {slug}
                    </button>
                  ))}
                </div>
              );
            })}
          </div>
        </div>

        {/* Category Filter Tabs: Single-row snap-scroll rail on mobile */}
        <div
          className="no-scrollbar snap-rail -mx-4 mt-5 flex flex-nowrap gap-2 overflow-x-auto px-4 py-1 sm:mx-0 sm:mt-6 sm:flex-wrap sm:overflow-visible sm:px-0 sm:py-0"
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
                  'snap-item shrink-0 whitespace-nowrap inline-flex min-h-[40px] items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-colors duration-150',
                  active
                    ? 'border-[#0A0A0A] bg-[#0A0A0A] text-white shadow-md shadow-black/20 dark:border-white dark:bg-white dark:text-[#050505]'
                    : 'border-black/12 bg-white/80 text-[#262626] backdrop-blur-md hover:border-black/30 hover:bg-white dark:border-white/18 dark:bg-white/8 dark:text-[#D4D4D4] dark:hover:border-white/40 dark:hover:bg-white/14 dark:hover:text-white',
                ].join(' ')}
              >
                <CategoryIcon
                  icon={category.icon}
                  className={`h-3.5 w-3.5 ${
                    active ? 'text-white dark:text-[#050505]' : 'text-[#262626] dark:text-[#D4D4D4]'
                  }`}
                />
                <span>{category.label}</span>
                <span
                  className={[
                    'rounded-full px-1.5 py-0.5 font-mono text-[10px] font-bold',
                    active
                      ? 'bg-white/20 text-white dark:bg-black/12 dark:text-[#050505]'
                      : 'bg-black/8 text-[#0A0A0A] dark:bg-white/14 dark:text-white',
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
          <div className="glass-card mt-7 rounded-3xl p-10 text-center">
            <p className="font-display text-base font-bold text-[#0A0A0A] dark:text-white">
              No skills match "{query}"
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedCategory('all');
              }}
              className="btn-tactile mt-3 inline-flex min-h-[42px] items-center rounded-full bg-[#0A0A0A] px-5 py-2 text-xs font-semibold text-white shadow-sm dark:bg-white dark:text-[#050505]"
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
                  className="glass-card card-interactive flex flex-col justify-between rounded-3xl p-4.5"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span
                          className={`glass-orb flex h-10 w-10 shrink-0 items-center justify-center rounded-full border ${tone.tileBg} ${tone.tileBorder}`}
                        >
                          <CategoryIcon
                            icon={catMeta.icon}
                            className={`h-4 w-4 ${tone.tileIcon}`}
                          />
                        </span>
                        <h3 className="truncate font-mono text-sm font-bold text-[#0A0A0A] dark:text-white">
                          {skill.slug}
                        </h3>
                      </div>

                      <span
                        className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${tone.pillBg} ${tone.pillBorder} ${tone.pillText}`}
                      >
                        {catMeta.label}
                      </span>
                    </div>

                    <p className="mt-3 line-clamp-2 text-xs leading-relaxed font-medium text-[#525252] dark:text-[#D4D4D4]">
                      {skill.summary}
                    </p>
                  </div>

                  <div className="mt-4 space-y-2.5 border-t border-black/8 pt-3 dark:border-white/10">
                    <div className="flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-1.5 font-mono text-[11px] text-[#525252] dark:bg-white/8 dark:text-[#D4D4D4]">
                      <FolderOpen
                        className="h-3.5 w-3.5 shrink-0 text-[#0A0A0A] dark:text-white"
                        aria-hidden="true"
                      />
                      <span className="truncate">{skill.installPath}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveSkill(skill)}
                      className="btn-tactile flex min-h-[42px] w-full items-center justify-between rounded-full border border-black/14 bg-white/88 px-4 py-2 text-xs font-semibold text-[#0A0A0A] shadow-2xs hover:border-[#0A0A0A] hover:bg-white dark:border-white/18 dark:bg-white/10 dark:text-white dark:hover:border-white/50 dark:hover:bg-white/16"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <FileText className="h-3.5 w-3.5 text-[#0A0A0A] dark:text-white" aria-hidden="true" />
                        <span>Open SKILL.md</span>
                      </span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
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
