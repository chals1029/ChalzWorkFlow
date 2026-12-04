import { useEffect, useRef, useState } from 'react';
import { Lock, Pause, Play, ShieldCheck, Cpu } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { AGENT_TIERS, type AgentTier } from '../data/workflowData';

interface EdgeSpec {
  id: string;
  from: string;
  to: string;
  d: string;
  dur: string;
  begin: string;
}

const EDGES: EdgeSpec[] = [
  {
    id: 'chief-strategist',
    from: 'chief',
    to: 'strategist',
    d: 'M 264 88 C 195 100, 148 122, 128 152',
    dur: '3.2s',
    begin: '0s',
  },
  {
    id: 'chief-builders',
    from: 'chief',
    to: 'builders',
    d: 'M 320 98 L 320 180',
    dur: '2.8s',
    begin: '0.4s',
  },
  {
    id: 'chief-runners',
    from: 'chief',
    to: 'runners',
    d: 'M 376 88 C 445 100, 492 122, 512 152',
    dur: '3.2s',
    begin: '0.8s',
  },
  {
    id: 'strategist-builders',
    from: 'strategist',
    to: 'builders',
    d: 'M 176 186 C 214 202, 240 206, 266 206',
    dur: '3.0s',
    begin: '0.2s',
  },
  {
    id: 'runners-builders',
    from: 'runners',
    to: 'builders',
    d: 'M 464 186 C 426 202, 400 206, 374 206',
    dur: '3.0s',
    begin: '1.0s',
  },
  {
    id: 'builders-gatekeeper',
    from: 'builders',
    to: 'gatekeeper',
    d: 'M 320 232 L 320 306',
    dur: '3.2s',
    begin: '0.5s',
  },
  {
    id: 'builders-archivist',
    from: 'builders',
    to: 'archivist',
    d: 'M 284 230 C 236 258, 188 278, 160 298',
    dur: '3.4s',
    begin: '1.1s',
  },
  {
    id: 'runners-gatekeeper',
    from: 'runners',
    to: 'gatekeeper',
    d: 'M 505 200 C 460 264, 408 296, 376 322',
    dur: '3.6s',
    begin: '1.4s',
  },
  {
    id: 'chief-fallback',
    from: 'chief',
    to: 'fallback',
    d: 'M 380 82 C 520 96, 588 214, 534 300',
    dur: '4.0s',
    begin: '1.6s',
  },
  {
    id: 'archivist-chief',
    from: 'archivist',
    to: 'chief',
    d: 'M 106 300 C 52 214, 120 96, 260 82',
    dur: '4.0s',
    begin: '2.0s',
  },
];

const NODE_DIMENSIONS: Record<string, { w: number; h: number }> = {
  chief: { w: 122, h: 48 },
  strategist: { w: 128, h: 48 },
  builders: { w: 122, h: 48 },
  runners: { w: 122, h: 48 },
  archivist: { w: 128, h: 48 },
  gatekeeper: { w: 136, h: 48 },
  fallback: { w: 120, h: 48 },
};

const GROUP_BADGE: Record<AgentTier['group'], string> = {
  command: 'Command',
  build: 'Execution',
  governance: 'Memory & Gate',
};

export function HeroCommandGraph() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState<string>('chief');
  const [isPlaying, setIsPlaying] = useState<boolean>(!prefersReducedMotion);
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion) {
      setIsPlaying(false);
    }
  }, [prefersReducedMotion]);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || typeof svg.pauseAnimations !== 'function') return;
    if (isPlaying && !prefersReducedMotion) {
      svg.unpauseAnimations();
    } else {
      svg.pauseAnimations();
    }
  }, [isPlaying, prefersReducedMotion]);

  const selectedTier =
    AGENT_TIERS.find((tier) => tier.id === selectedId) ?? AGENT_TIERS[0];

  const animatePackets = isPlaying && !prefersReducedMotion;

  return (
    <div className="overflow-hidden rounded-2xl border border-[#0D7F7B]/45 bg-[#062A4A]/72 shadow-[0_24px_64px_-24px_rgba(3,21,38,0.95)] backdrop-blur-md">
      {/* Top Toolbar */}
      <div className="flex items-center justify-between border-b border-[#0D7F7B]/35 bg-[#041B30]/75 px-4 py-2.5">
        <div className="flex items-center gap-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#36D9C6]" aria-hidden="true" />
          <span className="font-mono text-xs font-medium tracking-wide text-[#D7F9EE]">
            ZERON TOPOLOGY · 7 AGENT TIERS
          </span>
        </div>

        <button
          type="button"
          onClick={() => setIsPlaying((prev) => !prev)}
          disabled={Boolean(prefersReducedMotion)}
          aria-pressed={!isPlaying}
          title={
            prefersReducedMotion
              ? 'Motion paused (prefers-reduced-motion active)'
              : isPlaying
                ? 'Pause live signal packets'
                : 'Play live signal packets'
          }
          className="tactile-btn inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#0D7F7B]/50 bg-[#072E50] px-3 py-1.5 font-mono text-xs font-medium text-[#D7F9EE] hover:border-[#36D9C6] hover:text-[#36D9C6] disabled:cursor-not-allowed disabled:opacity-55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#36D9C6]"
        >
          {isPlaying && !prefersReducedMotion ? (
            <>
              <Pause className="h-3.5 w-3.5 text-[#36D9C6]" aria-hidden="true" />
              <span>Pause</span>
            </>
          ) : (
            <>
              <Play className="h-3.5 w-3.5 text-[#36D9C6]" aria-hidden="true" />
              <span>Play</span>
            </>
          )}
        </button>
      </div>

      {/* Desktop / Tablet Interactive SVG Topology (>=640px) */}
      <div className="hidden sm:block bg-[#031526]/55 px-3 pt-2 pb-1">
        <svg
          ref={svgRef}
          viewBox="0 0 640 400"
          className="h-auto w-full select-none"
          role="img"
          aria-label="Interactive multi-agent command topology showing Chief, Strategist, Builders, Runners, Dedicated Archivist, Independent Release Gatekeeper, and Fallback."
        >
          <defs>
            <radialGradient id="nodeGlow" cx="50%" cy="50%" r="60%">
              <stop offset="0%" stopColor="#36D9C6" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#36D9C6" stopOpacity="0" />
            </radialGradient>
            <filter id="packetGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Subtle ambient depth ring */}
          <circle
            cx="320"
            cy="206"
            r="168"
            fill="none"
            stroke="#0D7F7B"
            strokeOpacity="0.16"
            strokeDasharray="4 6"
          />

          {/* Edges + Signal Packets */}
          {EDGES.map((edge) => {
            const isHighlighted =
              edge.from === selectedId || edge.to === selectedId;
            return (
              <g key={edge.id}>
                <path
                  id={`edge-${edge.id}`}
                  d={edge.d}
                  fill="none"
                  stroke={isHighlighted ? '#36D9C6' : '#0D7F7B'}
                  strokeWidth={isHighlighted ? 2.2 : 1.35}
                  strokeOpacity={isHighlighted ? 0.92 : 0.48}
                />
                {animatePackets && (
                  <circle
                    r={isHighlighted ? 3.5 : 2.5}
                    fill="#36D9C6"
                    fillOpacity={isHighlighted ? 1 : 0.72}
                    filter="url(#packetGlow)"
                  >
                    <animateMotion
                      dur={edge.dur}
                      begin={edge.begin}
                      repeatCount="indefinite"
                      path={edge.d}
                    />
                  </circle>
                )}
              </g>
            );
          })}

          {/* Interactive Nodes */}
          {AGENT_TIERS.map((tier) => {
            const dim = NODE_DIMENSIONS[tier.id] ?? { w: 124, h: 48 };
            const x = tier.graphPos.x - dim.w / 2;
            const y = tier.graphPos.y - dim.h / 2;
            const isSelected = tier.id === selectedId;
            const isGatekeeper = tier.id === 'gatekeeper';

            return (
              <g
                key={tier.id}
                role="button"
                tabIndex={0}
                aria-pressed={isSelected}
                aria-label={`Inspect ${tier.name} role`}
                onClick={() => setSelectedId(tier.id)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    setSelectedId(tier.id);
                  }
                }}
                className="cursor-pointer focus:outline-none"
              >
                {isSelected && (
                  <ellipse
                    cx={tier.graphPos.x}
                    cy={tier.graphPos.y}
                    rx={dim.w * 0.65}
                    ry={dim.h * 0.8}
                    fill="url(#nodeGlow)"
                  />
                )}
                <rect
                  x={x}
                  y={y}
                  width={dim.w}
                  height={dim.h}
                  rx={10}
                  fill={isSelected ? '#0A3960' : '#072E50'}
                  stroke={isSelected ? '#36D9C6' : '#0D7F7B'}
                  strokeWidth={isSelected ? 2 : 1.25}
                />
                <text
                  x={tier.graphPos.x}
                  y={tier.graphPos.y - 3}
                  textAnchor="middle"
                  fill="#D7F9EE"
                  fontSize="12.5"
                  fontWeight="600"
                  fontFamily="Space Grotesk, sans-serif"
                >
                  {tier.shortName}
                </text>
                <text
                  x={tier.graphPos.x}
                  y={tier.graphPos.y + 13}
                  textAnchor="middle"
                  fill={isSelected ? '#36D9C6' : '#82B5B0'}
                  fontSize="9.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {isGatekeeper ? 'sandbox: read-only' : GROUP_BADGE[tier.group]}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Mobile Stacked Selector (<640px) */}
      <div className="grid grid-cols-2 gap-2 bg-[#031526]/55 p-3.5 sm:hidden">
        {AGENT_TIERS.map((tier) => {
          const isSelected = tier.id === selectedId;
          return (
            <button
              key={tier.id}
              type="button"
              onClick={() => setSelectedId(tier.id)}
              aria-pressed={isSelected}
              className={`tactile-btn flex min-h-[48px] flex-col items-start justify-center rounded-xl border px-3 py-2 text-left ${
                tier.id === 'chief' ? 'col-span-2' : ''
              } ${
                isSelected
                  ? 'border-[#36D9C6] bg-[#0A3960] text-[#D7F9EE]'
                  : 'border-[#0D7F7B]/40 bg-[#072E50] text-[#B6DCD2]'
              }`}
            >
              <span className="font-display text-sm font-semibold">{tier.shortName}</span>
              <span className="font-mono text-[11px] text-[#82B5B0]">
                {tier.id === 'gatekeeper' ? 'sandbox: read-only' : GROUP_BADGE[tier.group]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Docked Node Inspector Bar */}
      <div className="border-t border-[#0D7F7B]/40 bg-[#041B30]/90 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Cpu className="h-4 w-4 shrink-0 text-[#36D9C6]" aria-hidden="true" />
            <span className="font-display text-base font-bold text-[#D7F9EE]">
              {selectedTier.name}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1 rounded-md border border-[#0D7F7B]/50 bg-[#072E50] px-2 py-0.5 font-mono text-[11px] text-[#36D9C6]">
              <ShieldCheck className="h-3 w-3" aria-hidden="true" />
              {selectedTier.access}
            </span>
            <span className="inline-flex items-center gap-1 rounded-md border border-[#0D7F7B]/40 bg-[#062A4A] px-2 py-0.5 font-mono text-[11px] text-[#B6DCD2]">
              <Lock className="h-3 w-3 text-[#82B5B0]" aria-hidden="true" />
              {selectedTier.sandbox}
            </span>
          </div>
        </div>

        <p className="mt-2 text-sm leading-relaxed text-[#B6DCD2]">{selectedTier.scope}</p>

        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          <div className="rounded-lg border border-[#0D7F7B]/30 bg-[#031526]/70 px-3 py-2">
            <div className="font-mono text-[10px] uppercase tracking-wider text-[#82B5B0]">
              Assigned Model(s)
            </div>
            <div className="mt-1 space-y-0.5 font-mono text-xs text-[#D7F9EE]">
              {selectedTier.models.map((model) => (
                <div key={model} className="truncate" title={model}>
                  {model}
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-lg border border-[#0D7F7B]/30 bg-[#031526]/70 px-3 py-2">
            <div className="font-mono text-[10px] uppercase tracking-wider text-[#82B5B0]">
              Hard Rule
            </div>
            <div className="mt-1 text-xs font-medium leading-snug text-[#F4C97A]">
              {selectedTier.hardRule}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
