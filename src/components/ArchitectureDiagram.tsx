import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  BookMarked,
  Compass,
  Cpu,
  Crown,
  LifeBuoy,
  Palette,
  Pause,
  Play,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Zap,
} from 'lucide-react';
import {
  ARCHITECTURE_NODES,
  TONE_STYLES,
  type ArchNode,
  type ArchNodeId,
} from '../data/workflowData';

function NodeIcon({ icon, className }: { icon: ArchNode['icon']; className?: string }) {
  switch (icon) {
    case 'user':
      return <UserCheck className={className} aria-hidden="true" />;
    case 'crown':
      return <Crown className={className} aria-hidden="true" />;
    case 'compass':
      return <Compass className={className} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={className} aria-hidden="true" />;
    case 'palette':
      return <Palette className={className} aria-hidden="true" />;
    case 'cpu':
      return <Cpu className={className} aria-hidden="true" />;
    case 'zap':
      return <Zap className={className} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'book':
      return <BookMarked className={className} aria-hidden="true" />;
    case 'life-buoy':
      return <LifeBuoy className={className} aria-hidden="true" />;
  }
}

interface NodeTileProps {
  node: ArchNode;
  selected: boolean;
  onSelect: (id: ArchNodeId) => void;
}

function NodeTile({ node, selected, onSelect }: NodeTileProps) {
  const tone = TONE_STYLES[node.tone];

  return (
    <button
      type="button"
      onClick={() => onSelect(node.id)}
      aria-pressed={selected}
      className={[
        'card-interactive group relative flex w-full items-center gap-3 rounded-2xl border p-3 text-left',
        selected
          ? `bg-white border-[#2861FF] ring-2 ${tone.ring} shadow-md shadow-[#2861FF]/12`
          : 'bg-white/85 border-[#2861FF]/14 hover:bg-white',
      ].join(' ')}
    >
      <span
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${tone.tileBg} ${tone.tileBorder}`}
      >
        <NodeIcon icon={node.icon} className={`h-5 w-5 ${tone.tileIcon}`} />
      </span>

      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <span className="truncate font-display text-sm font-bold text-[#0B132B]">
            {node.role}
          </span>
          <span
            className={`h-2 w-2 shrink-0 rounded-full ${selected ? 'bg-[#2861FF]' : tone.dot}`}
            aria-hidden="true"
          />
        </div>
        <p className="mt-0.5 truncate font-mono text-[11px] font-medium text-[#475569]">
          {node.model}
        </p>
      </div>
    </button>
  );
}

function LayerBridge({
  paused,
  branches = 3,
}: {
  paused: boolean;
  branches?: 2 | 3;
}) {
  const beamClass = paused ? 'flow-beam flow-beam-paused' : 'flow-beam';

  return (
    <div className="hidden h-8 w-full items-center justify-center md:flex" aria-hidden="true">
      <svg
        viewBox="0 0 600 36"
        className="h-full w-full max-w-3xl overflow-visible"
        fill="none"
      >
        <defs>
          <linearGradient id="arcticBeam" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#2861FF" />
            <stop offset="50%" stopColor="#0EA5E9" />
            <stop offset="100%" stopColor="#8B5CF6" />
          </linearGradient>
        </defs>
        {branches === 2 ? (
          <>
            <path d="M300 0 V14 H160 V36" stroke="#2861FF" strokeOpacity="0.18" strokeWidth="2" />
            <path d="M300 0 V14 H440 V36" stroke="#2861FF" strokeOpacity="0.18" strokeWidth="2" />
            <path
              d="M300 0 V14 H160 V36"
              stroke="url(#arcticBeam)"
              strokeWidth="2.2"
              strokeLinecap="round"
              className={beamClass}
            />
            <path
              d="M300 0 V14 H440 V36"
              stroke="url(#arcticBeam)"
              strokeWidth="2.2"
              strokeLinecap="round"
              className={beamClass}
            />
          </>
        ) : (
          <>
            <path d="M300 0 V14 H100 V36" stroke="#2861FF" strokeOpacity="0.18" strokeWidth="2" />
            <path d="M300 0 V36" stroke="#2861FF" strokeOpacity="0.18" strokeWidth="2" />
            <path d="M300 0 V14 H500 V36" stroke="#2861FF" strokeOpacity="0.18" strokeWidth="2" />
            <path
              d="M300 0 V14 H100 V36"
              stroke="url(#arcticBeam)"
              strokeWidth="2.2"
              strokeLinecap="round"
              className={beamClass}
            />
            <path
              d="M300 0 V36"
              stroke="url(#arcticBeam)"
              strokeWidth="2.2"
              strokeLinecap="round"
              className={beamClass}
            />
            <path
              d="M300 0 V14 H500 V36"
              stroke="url(#arcticBeam)"
              strokeWidth="2.2"
              strokeLinecap="round"
              className={beamClass}
            />
          </>
        )}
      </svg>
    </div>
  );
}

export function ArchitectureDiagram() {
  const [selectedId, setSelectedId] = useState<ArchNodeId>('chief');
  const [paused, setPaused] = useState(false);

  const layer1 = ARCHITECTURE_NODES.filter((n) => n.layer === 1);
  const layer2 = ARCHITECTURE_NODES.filter((n) => n.layer === 2);
  const layer3 = ARCHITECTURE_NODES.filter((n) => n.layer === 3);
  const layer4 = ARCHITECTURE_NODES.filter((n) => n.layer === 4);

  const activeNode =
    ARCHITECTURE_NODES.find((n) => n.id === selectedId) ?? ARCHITECTURE_NODES[1];
  const activeTone = TONE_STYLES[activeNode.tone];

  return (
    <div className="glass-panel relative overflow-hidden rounded-3xl p-4 sm:p-6">
      {/* Subtle top aurora highlight */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#7EE6FF] via-[#2861FF] to-[#C9A6FF]"
        aria-hidden="true"
      />

      {/* Diagram Header */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[#2861FF]/10 pb-3.5">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-2.5 w-2.5">
            {!paused ? (
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2861FF]/55" />
            ) : null}
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#2861FF]" />
          </span>
          <span className="font-display text-sm font-bold text-[#0B132B]">
            4-Layer Agent Topology
          </span>
          <span className="hidden rounded-full border border-[#7EE6FF] bg-[#E6FBFF] px-2.5 py-0.5 text-[11px] font-semibold text-[#0369A1] sm:inline-flex">
            Click any node to inspect
          </span>
        </div>

        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          className="btn-tactile inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-[#2861FF]/18 bg-white/90 px-3 py-1.5 text-xs font-semibold text-[#0B132B] hover:border-[#2861FF]/35 hover:bg-[#E6FBFF]/60"
        >
          {paused ? (
            <>
              <Play className="h-3.5 w-3.5 text-[#2861FF]" aria-hidden="true" />
              <span>Play Flow</span>
            </>
          ) : (
            <>
              <Pause className="h-3.5 w-3.5 text-[#2861FF]" aria-hidden="true" />
              <span>Pause Flow</span>
            </>
          )}
        </button>
      </div>

      {/* Layer 1: Command */}
      <div className="space-y-3 md:space-y-0">
        <div className="grid grid-cols-1 items-center gap-3 md:grid-cols-[1fr_auto_1fr] md:mx-auto md:max-w-2xl">
          <NodeTile
            node={layer1[0]}
            selected={selectedId === layer1[0].id}
            onSelect={setSelectedId}
          />
          <div className="hidden items-center justify-center md:flex" aria-hidden="true">
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#2861FF]/20 bg-[#EEF3FF] text-[#2861FF]">
              <ArrowRight className="h-4 w-4" />
            </span>
          </div>
          <NodeTile
            node={layer1[1]}
            selected={selectedId === layer1[1].id}
            onSelect={setSelectedId}
          />
        </div>

        <LayerBridge paused={paused} branches={2} />

        {/* Layer 2: Plan & Route */}
        <div className="grid grid-cols-1 gap-3 md:mx-auto md:max-w-3xl md:grid-cols-2">
          {layer2.map((node) => (
            <NodeTile
              key={node.id}
              node={node}
              selected={selectedId === node.id}
              onSelect={setSelectedId}
            />
          ))}
        </div>

        <LayerBridge paused={paused} branches={3} />

        {/* Layer 3: Parallel Execution */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {layer3.map((node) => (
            <NodeTile
              key={node.id}
              node={node}
              selected={selectedId === node.id}
              onSelect={setSelectedId}
            />
          ))}
        </div>

        <LayerBridge paused={paused} branches={3} />

        {/* Layer 4: Verify & Memory */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {layer4.map((node) => (
            <NodeTile
              key={node.id}
              node={node}
              selected={selectedId === node.id}
              onSelect={setSelectedId}
            />
          ))}
        </div>
      </div>

      {/* Bottom Visual Inspector Pill Bar */}
      <div className="mt-5 rounded-2xl border border-[#2861FF]/15 bg-gradient-to-r from-[#E6FBFF]/80 via-white/95 to-[#F5F0FF]/75 p-3.5 sm:p-4">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={activeNode.id}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
            className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between"
          >
            <div className="flex items-center gap-3">
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${activeTone.tileBg} ${activeTone.tileBorder}`}
              >
                <NodeIcon icon={activeNode.icon} className={`h-5 w-5 ${activeTone.tileIcon}`} />
              </span>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-display text-sm font-bold text-[#0B132B]">
                    {activeNode.role}
                  </span>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold ${activeTone.pillBg} ${activeTone.pillBorder} ${activeTone.pillText}`}
                  >
                    {activeNode.harness} · {activeNode.model}
                  </span>
                </div>
                <p className="mt-0.5 text-sm text-[#334155]">{activeNode.oneLiner}</p>
              </div>
            </div>

            <div className="shrink-0">
              <span className="inline-flex items-center rounded-xl border border-[#2861FF]/16 bg-white px-3 py-1.5 font-mono text-xs font-medium text-[#0B132B]">
                {activeNode.access}
              </span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
