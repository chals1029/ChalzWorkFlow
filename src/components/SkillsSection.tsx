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
      className="arctic-bloom-band-alt border-t border-[#2861FF]/10 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Search */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A6FF]/85 bg-[#F5F0FF] px-3 py-1 font-mono text-xs font-semibold text-[#6D28D9]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Real SKILL.md Library</span>
            </span>
            <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-[#0B132B] sm:text-4xl">
              {FULL_SKILLS.length} Curated Skills
            </h2>
            <p className="mt-1.5 text-sm font-medium text-[#475569] sm:text-base">
              Click any card to read, copy, or download the full sanitized SKILL.md.
            </p>
          </div>

          <div className="relative w-full lg:w-80">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#64748B]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter skills (e.g. animate, swift)..."
              aria-label="Filter skills"
              className="h-11 w-full rounded-xl border border-[#2861FF]/18 bg-white/90 pr-10 pl-10 text-sm text-[#0B132B] placeholder:text-[#64748B] focus:border-[#2861FF] focus:outline-none"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute top-1/2 right-2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-[#64748B] hover:bg-[#EEF3FF] hover:text-[#0B132B]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            ) : null}
          </div>
        </div>

        {/* Max 2 Skills Routing Strip */}
        <div className="glass-card mt-6 rounded-2xl p-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="rounded-lg bg-[#2861FF] px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                MAX 2 / TASK
              </span>
              <span className="font-display text-sm font-bold text-[#0B132B]">
                Strategist Skill Router
              </span>
            </div>
            <span className="text-xs font-medium text-[#64748B]">
              Tap any routed skill pill to inspect its SKILL.md
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {SKILL_ROUTING_RULES.map((rule) => {
              const tone = TONE_STYLES[rule.tone];
              return (
                <div
                  key={rule.task}
                  className="inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-[#2861FF]/12 bg-[#F7FCFF] px-2.5 py-1.5"
                >
                  <RouteIcon icon={rule.icon} className={`h-3.5 w-3.5 ${tone.tileIcon}`} />
                  <span className="text-xs font-semibold text-[#0B132B]">{rule.task}</span>
                  <ArrowRight className="h-3 w-3 text-[#64748B]" aria-hidden="true" />
                  {rule.skills.map((slug) => (
                    <button
                      key={slug}
                      type="button"
                      onClick={() => openSkillBySlug(slug)}
                      className={`rounded-lg border px-2 py-0.5 font-mono text-[11px] font-semibold transition-colors duration-150 hover:border-[#2861FF] hover:bg-white ${tone.pillBg} ${tone.pillBorder} ${tone.pillText}`}
                    >
                      {slug}
                    </button>
                  ))}
                </div>
              );
            })}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="mt-6 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter skills by category"
        >
          {SKILL_CATEGORIES.map((category) => {
            const active = selectedCategory === category.id;
            const tone = TONE_STYLES[category.tone];
            const count = categoryCounts[category.id] ?? 0;

            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category.id)}
                className={[
                  'inline-flex min-h-[40px] items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors duration-150',
                  active
                    ? 'border-[#2861FF] bg-[#2861FF] text-white shadow-sm shadow-[#2861FF]/20'
                    : 'border-[#2861FF]/14 bg-white/85 text-[#334155] hover:border-[#2861FF]/35 hover:bg-white',
                ].join(' ')}
              >
                <CategoryIcon
                  icon={category.icon}
                  className={`h-3.5 w-3.5 ${active ? 'text-white' : tone.tileIcon}`}
                />
                <span>{category.label}</span>
                <span
                  className={[
                    'rounded-full px-1.5 py-0.5 font-mono text-[10px] font-bold',
                    active ? 'bg-white/20 text-white' : 'bg-[#EEF3FF] text-[#2861FF]',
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
          <div className="glass-card mt-8 rounded-2xl p-10 text-center">
            <p className="font-display text-base font-bold text-[#0B132B]">
              No skills match "{query}"
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedCategory('all');
              }}
              className="btn-tactile mt-3 inline-flex min-h-[40px] items-center rounded-xl bg-[#2861FF] px-4 py-2 text-xs font-semibold text-white"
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
                  className="glass-card card-interactive flex flex-col justify-between rounded-2xl p-4"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${tone.tileBg} ${tone.tileBorder}`}
                        >
                          <CategoryIcon
                            icon={catMeta.icon}
                            className={`h-4 w-4 ${tone.tileIcon}`}
                          />
                        </span>
                        <h3 className="truncate font-mono text-sm font-bold text-[#0B132B]">
                          {skill.slug}
                        </h3>
                      </div>

                      <span
                        className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${tone.pillBg} ${tone.pillBorder} ${tone.pillText}`}
                      >
                        {catMeta.label}
                      </span>
                    </div>

                    <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-[#475569]">
                      {skill.summary}
                    </p>
                  </div>

                  <div className="mt-4 space-y-2.5 border-t border-[#2861FF]/10 pt-3">
                    <div className="flex items-center gap-1.5 rounded-lg bg-[#F7FCFF] px-2.5 py-1.5 font-mono text-[11px] text-[#475569]">
                      <FolderOpen
                        className="h-3.5 w-3.5 shrink-0 text-[#2861FF]"
                        aria-hidden="true"
                      />
                      <span className="truncate">{skill.installPath}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveSkill(skill)}
                      className="btn-tactile flex min-h-[40px] w-full items-center justify-between rounded-xl border border-[#2861FF]/20 bg-white px-3.5 py-2 text-xs font-semibold text-[#0B132B] hover:border-[#2861FF] hover:bg-[#EEF3FF]/60 hover:text-[#2861FF]"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <FileText className="h-3.5 w-3.5 text-[#2861FF]" aria-hidden="true" />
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
