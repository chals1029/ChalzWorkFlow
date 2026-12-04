import {
  type KeyboardEvent,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpDown,
  BookMarked,
  CheckCircle2,
  ChevronDown,
  Compass,
  Cpu,
  Crown,
  LifeBuoy,
  Lock,
  Palette,
  Pause,
  Play,
  RotateCcw,
  Server,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Zap,
} from 'lucide-react';
import {
  ARCHITECTURE_NODES,
  ARCHITECTURE_SCENARIOS,
  TONE_STYLES,
  type ArchNode,
  type ArchNodeId,
  type ArchScenarioId,
} from '../data/workflowData';
import { useTheme } from '../hooks/useTheme';
import { ZeronLogo } from './BrandIcons';

type PortRefKey =
  | ArchNodeId
  | 'build-zone'
  | 'pass-pill'
  | 'fail-pill';

interface RectBox {
  left: number;
  top: number;
  right: number;
  bottom: number;
  width: number;
  height: number;
}

interface ComputedEdge {
  id: string;
  d: string;
  color: 'cobalt' | 'cyan' | 'violet' | 'emerald' | 'amber';
  dashed?: boolean;
  start: { x: number; y: number };
  end: { x: number; y: number };
  label?: { text: string; x: number; y: number };
}

const EDGE_PALETTE: Record<
  ComputedEdge['color'],
  {
    base: string;
    darkBase: string;
    pulse: string;
    darkPulse: string;
    marker: string;
    pillBg: string;
    pillText: string;
    darkPillBg: string;
    darkPillText: string;
  }
> = {
  cobalt: {
    base: 'rgba(40, 97, 255, 0.28)',
    darkBase: 'rgba(126, 230, 255, 0.26)',
    pulse: '#2861FF',
    darkPulse: '#5B8BFF',
    marker: 'url(#arrow-cobalt)',
    pillBg: '#EEF3FF',
    pillText: '#1E4ED8',
    darkPillBg: 'rgba(10, 16, 32, 0.92)',
    darkPillText: '#BFD7FF',
  },
  cyan: {
    base: 'rgba(14, 165, 233, 0.30)',
    darkBase: 'rgba(126, 230, 255, 0.30)',
    pulse: '#0EA5E9',
    darkPulse: '#7EE6FF',
    marker: 'url(#arrow-cyan)',
    pillBg: '#E6FBFF',
    pillText: '#0369A1',
    darkPillBg: 'rgba(8, 16, 28, 0.92)',
    darkPillText: '#7EE6FF',
  },
  violet: {
    base: 'rgba(139, 92, 246, 0.30)',
    darkBase: 'rgba(201, 166, 255, 0.32)',
    pulse: '#8B5CF6',
    darkPulse: '#C9A6FF',
    marker: 'url(#arrow-violet)',
    pillBg: '#F5F0FF',
    pillText: '#6D28D9',
    darkPillBg: 'rgba(16, 12, 30, 0.92)',
    darkPillText: '#E5D4FF',
  },
  emerald: {
    base: 'rgba(16, 185, 129, 0.32)',
    darkBase: 'rgba(52, 211, 153, 0.30)',
    pulse: '#10B981',
    darkPulse: '#34D399',
    marker: 'url(#arrow-emerald)',
    pillBg: '#ECFDF5',
    pillText: '#047857',
    darkPillBg: 'rgba(7, 22, 18, 0.92)',
    darkPillText: '#6EE7B7',
  },
  amber: {
    base: 'rgba(245, 158, 11, 0.36)',
    darkBase: 'rgba(251, 191, 36, 0.32)',
    pulse: '#F59E0B',
    darkPulse: '#FBBF24',
    marker: 'url(#arrow-amber)',
    pillBg: '#FFFBEB',
    pillText: '#B45309',
    darkPillBg: 'rgba(24, 18, 8, 0.92)',
    darkPillText: '#FDE68A',
  },
};

function NodeIcon({ icon, className }: { icon: ArchNode['icon']; className?: string }) {
  switch (icon) {
    case 'user':
      return <UserCheck className={className} aria-hidden="true" />;
    case 'crown':
      return <Crown className={className} aria-hidden="true" />;
    case 'compass':
      return <Compass className={className} aria-hidden="true" />;
    case 'server':
      return <Server className={className} aria-hidden="true" />;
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

function getPort(
  rect: RectBox,
  side: 'left' | 'right' | 'top' | 'bottom',
  fraction = 0.5,
): { x: number; y: number } {
  switch (side) {
    case 'left':
      return { x: rect.left, y: rect.top + rect.height * fraction };
    case 'right':
      return { x: rect.right, y: rect.top + rect.height * fraction };
    case 'top':
      return { x: rect.left + rect.width * fraction, y: rect.top };
    case 'bottom':
      return { x: rect.left + rect.width * fraction, y: rect.bottom };
  }
}

function horizontalCurve(
  a: { x: number; y: number },
  b: { x: number; y: number },
): string {
  const dx = Math.max(24, Math.abs(b.x - a.x) * 0.5);
  return `M ${a.x} ${a.y} C ${a.x + dx} ${a.y}, ${b.x - dx} ${b.y}, ${b.x} ${b.y}`;
}

function verticalCurve(
  a: { x: number; y: number },
  b: { x: number; y: number },
): string {
  const dy = Math.max(20, Math.abs(b.y - a.y) * 0.52);
  const sign = b.y >= a.y ? 1 : -1;
  return `M ${a.x} ${a.y} C ${a.x} ${a.y + dy * sign}, ${b.x} ${b.y - dy * sign}, ${b.x} ${b.y}`;
}

interface BlueprintCardProps {
  node: ArchNode;
  selected: boolean;
  dimmed: boolean;
  featured?: boolean;
  dashedStandby?: boolean;
  inlineDetails?: boolean;
  onSelect: (id: ArchNodeId) => void;
  setNodeRef?: (el: HTMLButtonElement | null) => void;
  children?: React.ReactNode;
}

function BlueprintCard({
  node,
  selected,
  dimmed,
  featured = false,
  dashedStandby = false,
  inlineDetails = false,
  onSelect,
  setNodeRef,
  children,
}: BlueprintCardProps) {
  const tone = TONE_STYLES[node.tone];

  return (
    <button
      ref={setNodeRef}
      type="button"
      onClick={() => onSelect(node.id)}
      aria-pressed={selected}
      aria-expanded={inlineDetails ? selected : undefined}
      className={[
        'blueprint-node-glass card-interactive group relative z-10 flex w-full flex-col rounded-2xl p-3 text-left transition-opacity duration-200',
        dashedStandby ? 'border border-dashed' : 'border',
        featured
          ? selected
            ? 'border-[#2861FF] ring-2 ring-[#2861FF]/35 dark:border-[#7EE6FF]/70 dark:ring-[#7EE6FF]/35'
            : 'border-[#2861FF]/45 dark:border-[#7EE6FF]/40'
          : dashedStandby
            ? selected
              ? 'border-[#F59E0B] ring-2 ring-[#F59E0B]/35 dark:border-[#FBBF24]/75 dark:ring-[#FBBF24]/35'
              : 'border-[#F59E0B]/55 dark:border-[#FBBF24]/40'
            : selected
              ? `border-[#2861FF] ring-2 ${tone.ring} dark:border-[#7EE6FF]/65`
              : 'border-white/80 dark:border-white/18',
        dimmed ? 'opacity-38' : 'opacity-100',
      ].join(' ')}
    >
      <div className="flex items-center gap-2.5">
        <span
          className={`glass-orb flex h-9 w-9 shrink-0 items-center justify-center rounded-full border ${tone.tileBg} ${tone.tileBorder}`}
        >
          <NodeIcon icon={node.icon} className={`h-4.5 w-4.5 ${tone.tileIcon}`} />
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-1.5">
            <span className="truncate font-display text-[13px] font-bold leading-tight text-[#0B132B] dark:text-[#F8FAFC]">
              {node.role}
            </span>
            {featured ? (
              <span className="shrink-0 rounded-full bg-[#2861FF] px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wide text-white">
                Hub
              </span>
            ) : inlineDetails ? (
              <ChevronDown
                className={[
                  'h-4 w-4 shrink-0 text-[#475569] transition-transform duration-150 dark:text-[#94A3B8]',
                  selected ? 'rotate-180 text-[#2861FF] dark:text-[#7EE6FF]' : '',
                ].join(' ')}
                aria-hidden="true"
              />
            ) : (
              <span
                className={`h-2 w-2 shrink-0 rounded-full ${selected ? 'bg-[#2861FF] dark:bg-[#7EE6FF]' : tone.dot}`}
                aria-hidden="true"
              />
            )}
          </div>
          <p className="mt-0.5 truncate font-mono text-[10.5px] font-medium text-[#334155] dark:text-[#CBD5E1]">
            {node.model}
          </p>
        </div>
      </div>

      {children}

      {/* Mobile-only inline inspector accordion so users inspect right where they tap */}
      {inlineDetails && selected ? (
        <div className="mt-3 space-y-2.5 border-t border-[#2861FF]/14 pt-2.5 dark:border-white/12">
          <div className="flex flex-wrap items-center gap-1.5">
            <span
              className={`rounded-full border px-2 py-0.5 font-mono text-[10px] font-semibold ${tone.pillBg} ${tone.pillBorder} ${tone.pillText}`}
            >
              {node.harness} · {node.model}
            </span>
            <span className="rounded-full border border-[#2861FF]/16 bg-white/90 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#0B132B] dark:border-white/18 dark:bg-white/10 dark:text-[#F8FAFC]">
              {node.access}
            </span>
          </div>

          <p className="text-xs font-medium leading-relaxed text-[#1E293B] dark:text-[#CBD5E1]">
            {node.oneLiner}
          </p>

          <div className="flex flex-wrap items-center gap-1.5 text-[10.5px]">
            <span className="font-mono font-bold uppercase text-[#475569] dark:text-[#94A3B8]">
              From:
            </span>
            {node.handoffFrom.map((src) => (
              <span
                key={src}
                className="rounded-full border border-[#2861FF]/14 bg-white/90 px-2 py-0.5 font-mono font-semibold text-[#1E293B] dark:border-white/16 dark:bg-white/10 dark:text-[#E2E8F0]"
              >
                {src}
              </span>
            ))}
            <ArrowRight className="h-3 w-3 text-[#2861FF] dark:text-[#7EE6FF]" aria-hidden="true" />
            <span className="font-mono font-bold uppercase text-[#475569] dark:text-[#94A3B8]">
              To:
            </span>
            {node.handoffTo.map((dst) => (
              <span
                key={dst}
                className="rounded-full border border-[#7EE6FF] bg-[#E6FBFF] px-2 py-0.5 font-mono font-semibold text-[#0369A1] dark:border-[#7EE6FF]/35 dark:bg-[#7EE6FF]/15 dark:text-[#E6FBFF]"
              >
                {dst}
              </span>
            ))}
          </div>
        </div>
      ) : null}
    </button>
  );
}

export function ArchitectureDiagram() {
  const { isDark } = useTheme();
  const [selectedId, setSelectedId] = useState<ArchNodeId>('chief');
  const [scenarioId, setScenarioId] = useState<ArchScenarioId>('all');
  const [paused, setPaused] = useState(false);

  const canvasRef = useRef<HTMLDivElement | null>(null);
  const portRefs = useRef<Partial<Record<PortRefKey, HTMLElement | null>>>({});
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const [canvasSize, setCanvasSize] = useState({ width: 0, height: 0 });
  const [edges, setEdges] = useState<ComputedEdge[]>([]);

  const nodeMap = useMemo(() => {
    const map = {} as Record<ArchNodeId, ArchNode>;
    for (const n of ARCHITECTURE_NODES) {
      map[n.id] = n;
    }
    return map;
  }, []);

  const activeScenario = useMemo(
    () =>
      ARCHITECTURE_SCENARIOS.find((s) => s.id === scenarioId) ??
      ARCHITECTURE_SCENARIOS[0],
    [scenarioId],
  );

  const activeNodeSet = useMemo(
    () => new Set<ArchNodeId>(activeScenario.activeNodes),
    [activeScenario],
  );

  const activeEdgeSet = useMemo(
    () => new Set<string>(activeScenario.activeEdges),
    [activeScenario],
  );

  const registerRef = useCallback(
    (key: PortRefKey) => (el: HTMLElement | null) => {
      portRefs.current[key] = el;
    },
    [],
  );

  const computeGeometry = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const canvasRect = canvas.getBoundingClientRect();
    if (canvasRect.width < 100 || canvasRect.height < 100) return;

    setCanvasSize({ width: canvasRect.width, height: canvasRect.height });

    const rects: Partial<Record<PortRefKey, RectBox>> = {};
    const keys: PortRefKey[] = [
      'operator',
      'chief',
      'ui-strategist',
      'systems-strategist',
      'ui-builder',
      'systems-builder',
      'runners',
      'build-zone',
      'gatekeeper',
      'pass-pill',
      'fail-pill',
      'archivist',
      'fallback',
    ];

    for (const k of keys) {
      const el = portRefs.current[k];
      if (!el) continue;
      const r = el.getBoundingClientRect();
      if (r.width === 0 && r.height === 0) continue;
      rects[k] = {
        left: r.left - canvasRect.left,
        top: r.top - canvasRect.top,
        right: r.right - canvasRect.left,
        bottom: r.bottom - canvasRect.top,
        width: r.width,
        height: r.height,
      };
    }

    const nextEdges: ComputedEdge[] = [];

    // 1. Operator -> Chief (vertical inside Col 1)
    if (rects.operator && rects.chief) {
      const start = getPort(rects.operator, 'bottom', 0.5);
      const end = getPort(rects.chief, 'top', 0.5);
      nextEdges.push({
        id: 'op-chief',
        d: `M ${start.x} ${start.y} L ${end.x} ${end.y - 3}`,
        color: 'cobalt',
        start,
        end: { x: end.x, y: end.y - 3 },
      });
    }

    // 2. Chief -> UI Strategist
    if (rects.chief && rects['ui-strategist']) {
      const start = getPort(rects.chief, 'right', 0.28);
      const end = getPort(rects['ui-strategist'], 'left', 0.5);
      nextEdges.push({
        id: 'chief-ui-strat',
        d: horizontalCurve(start, { x: end.x - 4, y: end.y }),
        color: 'cyan',
        start,
        end: { x: end.x - 4, y: end.y },
      });
    }

    // 3. Chief -> Systems Strategist
    if (rects.chief && rects['systems-strategist']) {
      const start = getPort(rects.chief, 'right', 0.56);
      const end = getPort(rects['systems-strategist'], 'left', 0.5);
      nextEdges.push({
        id: 'chief-sys-strat',
        d: horizontalCurve(start, { x: end.x - 4, y: end.y }),
        color: 'cobalt',
        start,
        end: { x: end.x - 4, y: end.y },
      });
    }

    // 4. Chief -> Runners (graceful lower channel beneath Systems Strategist)
    if (rects.chief && rects.runners) {
      const start = getPort(rects.chief, 'right', 0.84);
      const end = getPort(rects.runners, 'left', 0.54);
      const sysBottom = rects['systems-strategist']
        ? rects['systems-strategist'].bottom
        : start.y + 40;
      const channelY = Math.max(end.y, sysBottom + 20);
      const midX = (start.x + end.x) / 2;
      const d = `M ${start.x} ${start.y} C ${start.x + 42} ${start.y}, ${start.x + 28} ${channelY}, ${midX} ${channelY} S ${end.x - 36} ${end.y}, ${end.x - 4} ${end.y}`;
      nextEdges.push({
        id: 'chief-runners',
        d,
        color: 'amber',
        start,
        end: { x: end.x - 4, y: end.y },
      });
    }

    // 5. UI Strategist -> UI Builder
    if (rects['ui-strategist'] && rects['ui-builder']) {
      const start = getPort(rects['ui-strategist'], 'right', 0.5);
      const end = getPort(rects['ui-builder'], 'left', 0.5);
      nextEdges.push({
        id: 'ui-strat-builder',
        d: horizontalCurve(start, { x: end.x - 4, y: end.y }),
        color: 'violet',
        start,
        end: { x: end.x - 4, y: end.y },
      });
    }

    // 6. Systems Strategist -> Systems Builder
    if (rects['systems-strategist'] && rects['systems-builder']) {
      const start = getPort(rects['systems-strategist'], 'right', 0.5);
      const end = getPort(rects['systems-builder'], 'left', 0.5);
      nextEdges.push({
        id: 'sys-strat-builder',
        d: horizontalCurve(start, { x: end.x - 4, y: end.y }),
        color: 'cobalt',
        start,
        end: { x: end.x - 4, y: end.y },
      });
    }

    // 7. UI Builder -> Release Gatekeeper
    if (rects['ui-builder'] && rects.gatekeeper) {
      const start = getPort(rects['ui-builder'], 'right', 0.5);
      const end = getPort(rects.gatekeeper, 'left', 0.25);
      nextEdges.push({
        id: 'ui-gate',
        d: horizontalCurve(start, { x: end.x - 4, y: end.y }),
        color: 'emerald',
        start,
        end: { x: end.x - 4, y: end.y },
      });
    }

    // 8. Systems Builder -> Release Gatekeeper
    if (rects['systems-builder'] && rects.gatekeeper) {
      const start = getPort(rects['systems-builder'], 'right', 0.5);
      const end = getPort(rects.gatekeeper, 'left', 0.5);
      nextEdges.push({
        id: 'sys-gate',
        d: horizontalCurve(start, { x: end.x - 4, y: end.y }),
        color: 'emerald',
        start,
        end: { x: end.x - 4, y: end.y },
      });
    }

    // 9. Runners -> Release Gatekeeper
    if (rects.runners && rects.gatekeeper) {
      const start = getPort(rects.runners, 'right', 0.5);
      const end = getPort(rects.gatekeeper, 'left', 0.78);
      nextEdges.push({
        id: 'runners-gate',
        d: horizontalCurve(start, { x: end.x - 4, y: end.y }),
        color: 'emerald',
        start,
        end: { x: end.x - 4, y: end.y },
      });
    }

    // 10. FAIL Verdict -> Build Zone loop back (amber dashed)
    if (rects['fail-pill'] && rects['build-zone']) {
      const start = getPort(rects['fail-pill'], 'left', 0.5);
      const end = getPort(rects['build-zone'], 'right', 0.88);
      const ctrlX = (start.x + end.x) / 2;
      const dipY = Math.max(start.y, end.y) + 18;
      const d = `M ${start.x} ${start.y} C ${ctrlX + 12} ${dipY}, ${ctrlX - 12} ${dipY}, ${end.x + 5} ${end.y}`;
      nextEdges.push({
        id: 'fail-loop',
        d,
        color: 'amber',
        dashed: true,
        start,
        end: { x: end.x + 5, y: end.y },
      });
    }

    // 11. PASS Verdict -> Dedicated Archivist (async write routed cleanly through open corridor)
    if (rects['pass-pill'] && rects.archivist) {
      const start = getPort(rects['pass-pill'], 'bottom', 0.5);
      const end = getPort(rects.archivist, 'top', 0.9);
      const buildBottom = rects['build-zone'] ? rects['build-zone'].bottom : start.y;
      const corridorY = Math.max(buildBottom, start.y) + 26;
      const d = `M ${start.x} ${start.y} C ${start.x} ${corridorY}, ${start.x - 16} ${corridorY}, ${(start.x + end.x) / 2} ${corridorY} S ${end.x} ${corridorY}, ${end.x} ${end.y - 4}`;
      nextEdges.push({
        id: 'pass-archivist',
        d,
        color: 'emerald',
        dashed: true,
        start,
        end: { x: end.x, y: end.y - 4 },
        label: {
          text: 'async write on Ship',
          x: (start.x + end.x) / 2 + 24,
          y: corridorY,
        },
      });
    }

    // 12. Dedicated Archivist -> Chief (read on start)
    if (rects.archivist && rects.chief) {
      const start = getPort(rects.archivist, 'top', 0.16);
      const end = getPort(rects.chief, 'bottom', 0.5);
      const labelY = end.y + (start.y - end.y) * 0.38;
      nextEdges.push({
        id: 'archivist-chief',
        d: verticalCurve(start, { x: end.x, y: end.y + 4 }),
        color: 'cyan',
        dashed: true,
        start,
        end: { x: end.x, y: end.y + 4 },
        label: {
          text: 'read on start',
          x: (start.x + end.x) / 2,
          y: labelY,
        },
      });
    }

    setEdges(nextEdges);
  }, []);

  useLayoutEffect(() => {
    computeGeometry();
  }, [computeGeometry]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rafId = window.requestAnimationFrame(computeGeometry);
    const observer = new ResizeObserver(() => {
      computeGeometry();
    });
    observer.observe(canvas);
    window.addEventListener('resize', computeGeometry);

    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(() => computeGeometry()).catch(() => {});
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', computeGeometry);
    };
  }, [computeGeometry]);

  const activeNode = nodeMap[selectedId] ?? nodeMap.chief;
  const activeTone = TONE_STYLES[activeNode.tone];

  function handleSelectScenario(nextId: ArchScenarioId) {
    setScenarioId(nextId);
    const nextScenario = ARCHITECTURE_SCENARIOS.find((s) => s.id === nextId);
    if (nextScenario && !nextScenario.activeNodes.includes(selectedId)) {
      setSelectedId(nextScenario.activeNodes[0]);
    }
  }

  function handleScenarioKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    const count = ARCHITECTURE_SCENARIOS.length;
    let nextIndex: number | null = null;
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % count;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + count) % count;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = count - 1;
    }
    if (nextIndex !== null) {
      event.preventDefault();
      const target = ARCHITECTURE_SCENARIOS[nextIndex];
      handleSelectScenario(target.id);
      tabRefs.current[nextIndex]?.focus();
    }
  }

  const isNodeDimmed = (id: ArchNodeId) =>
    scenarioId !== 'all' && !activeNodeSet.has(id);

  const passHighlighted = activeScenario.highlightVerdict?.includes('pass') ?? true;
  const failHighlighted = activeScenario.highlightVerdict?.includes('fail') ?? true;

  return (
    <div className="glass-panel relative overflow-hidden rounded-[28px] p-4 sm:rounded-[32px] sm:p-6">
      {/* Top Arctic Bloom hairline */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#7EE6FF] via-[#2861FF] to-[#C9A6FF]"
        aria-hidden="true"
      />

      {/* Top Header: Title + Zeron ADE pill + Scenario Tabs + Pause/Play */}
      <div className="mb-4 flex flex-col gap-3 border-b border-[#2861FF]/12 pb-3.5 dark:border-white/12 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center lg:gap-3">
          {/* Mobile row 1: Title + Zeron ADE + Pause/Play side-by-side */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  {!paused ? (
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2861FF]/55 dark:bg-[#7EE6FF]/60" />
                  ) : null}
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#2861FF] dark:bg-[#7EE6FF]" />
                </span>
                <span className="whitespace-nowrap font-display text-sm font-bold text-[#0B132B] dark:text-[#F8FAFC]">
                  System Blueprint
                </span>
              </span>

              <span className="glass-pill hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full py-0.5 pr-2.5 pl-1 font-mono text-[10.5px] font-semibold text-[#0B132B] dark:text-[#E6FBFF] sm:inline-flex">
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#0B132B] text-[#E6FBFF] dark:bg-[#E6FBFF] dark:text-[#050608]">
                  <ZeronLogo className="h-2.5 w-2.5" />
                </span>
                <span>Zeron ADE</span>
              </span>
            </div>

            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-pressed={paused}
              className="glass-pill btn-tactile inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold text-[#0B132B] dark:text-[#F8FAFC] lg:hidden"
            >
              {paused ? (
                <>
                  <Play className="h-3.5 w-3.5 text-[#2861FF] dark:text-[#7EE6FF]" aria-hidden="true" />
                  <span>Play</span>
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5 text-[#2861FF] dark:text-[#7EE6FF]" aria-hidden="true" />
                  <span>Pause</span>
                </>
              )}
            </button>
          </div>

          {/* Scenario Tracer Tabs: Single-row snap-scroll glass rail on mobile, clean inline row on lg+ */}
          <div
            className="no-scrollbar snap-rail -mx-1 flex flex-nowrap gap-1.5 overflow-x-auto px-1 py-0.5 lg:mx-0 lg:overflow-visible lg:p-0"
            role="tablist"
            aria-label="Trace architecture workflow scenarios"
          >
            {ARCHITECTURE_SCENARIOS.map((scenario, idx) => {
              const active = scenarioId === scenario.id;
              return (
                <button
                  key={scenario.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  id={`scenario-tab-${scenario.id}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls="blueprint-scenario-panel"
                  tabIndex={active ? 0 : -1}
                  onClick={() => handleSelectScenario(scenario.id)}
                  onKeyDown={(e) => handleScenarioKeyDown(e, idx)}
                  className={[
                    'snap-item shrink-0 whitespace-nowrap min-h-[36px] rounded-full border px-3.5 py-1 text-xs font-semibold transition-colors duration-150',
                    active
                      ? 'border-[#2861FF] bg-[#2861FF] text-white shadow-sm shadow-[#2861FF]/30'
                      : 'border-white/80 bg-white/70 text-[#1E293B] hover:border-[#2861FF]/35 hover:bg-white/95 hover:text-[#0B132B] dark:border-white/18 dark:bg-white/8 dark:text-[#CBD5E1] dark:hover:border-[#7EE6FF]/45 dark:hover:bg-white/14 dark:hover:text-white',
                  ].join(' ')}
                >
                  {scenario.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Desktop Pause/Play + Hint */}
        <div className="hidden items-center justify-end gap-2.5 lg:flex">
          <span className="hidden text-xs font-medium text-[#475569] dark:text-[#94A3B8] xl:inline">
            Click any node to inspect
          </span>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-pressed={paused}
            className="glass-pill btn-tactile inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-[#0B132B] hover:border-[#2861FF]/40 dark:text-[#F8FAFC] dark:hover:border-[#7EE6FF]/45"
          >
            {paused ? (
              <>
                <Play className="h-3.5 w-3.5 text-[#2861FF] dark:text-[#7EE6FF]" aria-hidden="true" />
                <span>Play Flow</span>
              </>
            ) : (
              <>
                <Pause className="h-3.5 w-3.5 text-[#2861FF] dark:text-[#7EE6FF]" aria-hidden="true" />
                <span>Pause Flow</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Tabpanel wrapping the active scenario banner, spatial blueprint, mobile flow, and inspector */}
      <div
        id="blueprint-scenario-panel"
        role="tabpanel"
        aria-labelledby={`scenario-tab-${scenarioId}`}
      >
        {/* Active Scenario Micro-Banner */}
        <div className="mb-4 flex items-center gap-2 rounded-2xl border border-white/80 bg-[#E6FBFF]/65 px-3.5 py-2 text-xs font-medium text-[#0B132B] backdrop-blur-md dark:border-white/16 dark:bg-white/6 dark:text-[#E2E8F0]">
          <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#2861FF] dark:text-[#7EE6FF]" aria-hidden="true" />
          <span>
            <strong className="font-semibold text-[#0B132B] dark:text-[#F8FAFC]">
              {activeScenario.label}:
            </strong>{' '}
            {activeScenario.summary}
          </span>
        </div>

        {/* DESKTOP (lg+): True Left-to-Right Spatial Blueprint on Dot-Grid Canvas */}
        <div
          ref={canvasRef}
          className="arctic-blueprint-grid relative hidden rounded-3xl border border-white/75 p-5 dark:border-white/16 lg:block xl:p-6"
        >
          {/* Pixel-Accurate SVG Bezier Connector Layer */}
          {canvasSize.width > 0 && canvasSize.height > 0 ? (
            <svg
              width={canvasSize.width}
              height={canvasSize.height}
              viewBox={`0 0 ${canvasSize.width} ${canvasSize.height}`}
              className="pointer-events-none absolute inset-0 z-0 overflow-visible"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                {(
                  [
                    ['cobalt', isDark ? '#5B8BFF' : '#2861FF'],
                    ['cyan', isDark ? '#7EE6FF' : '#0EA5E9'],
                    ['violet', isDark ? '#C9A6FF' : '#8B5CF6'],
                    ['emerald', isDark ? '#34D399' : '#10B981'],
                    ['amber', isDark ? '#FBBF24' : '#F59E0B'],
                  ] as const
                ).map(([name, fill]) => (
                  <marker
                    key={name}
                    id={`arrow-${name}`}
                    viewBox="0 0 10 10"
                    refX="7.5"
                    refY="5"
                    markerWidth="6.5"
                    markerHeight="6.5"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1.2 L 8.5 5 L 0 8.8 z" fill={fill} />
                  </marker>
                ))}
              </defs>

              {edges.map((edge) => {
                const isEdgeActive = activeEdgeSet.has(edge.id);
                const palette = EDGE_PALETTE[edge.color];
                const strokeBase = isDark ? palette.darkBase : palette.base;
                const strokePulse = isDark ? palette.darkPulse : palette.pulse;
                const labelFill = isDark ? palette.darkPillBg : palette.pillBg;
                const labelText = isDark ? palette.darkPillText : palette.pillText;
                const pulseClass = paused
                  ? 'flow-beam flow-beam-paused'
                  : edge.dashed
                    ? 'flow-beam-slow'
                    : 'flow-beam';

                return (
                  <g
                    key={edge.id}
                    style={{ opacity: isEdgeActive ? 1 : 0.16 }}
                    className="transition-opacity duration-200"
                  >
                    {/* Base guide curve */}
                    <path
                      d={edge.d}
                      stroke={strokeBase}
                      strokeWidth={isEdgeActive ? 2.2 : 1.5}
                      strokeDasharray={edge.dashed ? '4 5' : undefined}
                      strokeLinecap="round"
                      markerEnd={palette.marker}
                    />

                    {/* Glowing animated flow pulse */}
                    {isEdgeActive ? (
                      <path
                        d={edge.d}
                        stroke={strokePulse}
                        strokeWidth="2.3"
                        strokeLinecap="round"
                        className={pulseClass}
                      />
                    ) : null}

                    {/* Source port dot */}
                    <circle
                      cx={edge.start.x}
                      cy={edge.start.y}
                      r={isEdgeActive ? 3.2 : 2.2}
                      fill={isDark ? '#06080D' : '#FFFFFF'}
                      stroke={strokePulse}
                      strokeWidth="1.8"
                    />

                    {/* Optional curved pill label for Vault read/write loop */}
                    {edge.label ? (
                      <g transform={`translate(${edge.label.x}, ${edge.label.y})`}>
                        <rect
                          x={-(edge.label.text.length * 3.4 + 10)}
                          y="-10"
                          width={edge.label.text.length * 6.8 + 20}
                          height="20"
                          rx="10"
                          fill={labelFill}
                          stroke={strokePulse}
                          strokeOpacity={isDark ? '0.52' : '0.38'}
                          strokeWidth="1"
                        />
                        <text
                          x="0"
                          y="3.5"
                          textAnchor="middle"
                          fill={labelText}
                          fontSize="10"
                          fontWeight="700"
                          fontFamily="JetBrains Mono, monospace"
                        >
                          {edge.label.text}
                        </text>
                      </g>
                    ) : null}
                  </g>
                );
              })}
            </svg>
          ) : null}

          {/* 4-Column Main Pipeline Grid */}
          <div className="relative z-10 grid grid-cols-[minmax(0,0.94fr)_minmax(0,1.02fr)_minmax(0,1.12fr)_minmax(0,0.98fr)] items-stretch gap-x-7 xl:gap-x-9">
            {/* COL 1: 01 COMMAND */}
            <div className="flex min-w-0 flex-col">
              <div className="mb-3 flex items-center gap-1.5">
                <span className="rounded-full bg-[#EEF3FF] px-2 py-0.5 font-mono text-[10px] font-bold text-[#2861FF] dark:bg-[#2861FF]/25 dark:text-[#7EE6FF]">
                  01
                </span>
                <span className="font-mono text-[11px] font-bold tracking-wider text-[#1E293B] uppercase dark:text-[#CBD5E1]">
                  Command
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-center gap-7 pb-6">
                <BlueprintCard
                  node={nodeMap.operator}
                  selected={selectedId === 'operator'}
                  dimmed={isNodeDimmed('operator')}
                  onSelect={setSelectedId}
                  setNodeRef={registerRef('operator')}
                />

                <BlueprintCard
                  node={nodeMap.chief}
                  selected={selectedId === 'chief'}
                  dimmed={isNodeDimmed('chief')}
                  featured
                  onSelect={setSelectedId}
                  setNodeRef={registerRef('chief')}
                >
                  <div className="mt-2.5 flex flex-wrap items-center gap-1.5 border-t border-[#2861FF]/14 pt-2 dark:border-white/12">
                    <span className="rounded-full bg-[#2861FF]/12 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#1E4ED8] dark:bg-[#2861FF]/30 dark:text-[#BFD7FF]">
                      Dispatch Hub
                    </span>
                    <span className="rounded-full bg-white/90 px-2 py-0.5 font-mono text-[10px] font-medium text-[#334155] dark:bg-white/10 dark:text-[#CBD5E1]">
                      Codex never Chief
                    </span>
                  </div>
                </BlueprintCard>
              </div>
            </div>

            {/* COL 2: 02 PLAN & ROUTE */}
            <div className="flex min-w-0 flex-col">
              <div className="mb-3 flex items-center gap-1.5">
                <span className="rounded-full bg-[#E6FBFF] px-2 py-0.5 font-mono text-[10px] font-bold text-[#0284C7] dark:bg-[#7EE6FF]/18 dark:text-[#7EE6FF]">
                  02
                </span>
                <span className="font-mono text-[11px] font-bold tracking-wider text-[#1E293B] uppercase dark:text-[#CBD5E1]">
                  Plan &amp; Route
                </span>
              </div>

              <div className="flex flex-1 flex-col gap-4 pb-12">
                <BlueprintCard
                  node={nodeMap['ui-strategist']}
                  selected={selectedId === 'ui-strategist'}
                  dimmed={isNodeDimmed('ui-strategist')}
                  onSelect={setSelectedId}
                  setNodeRef={registerRef('ui-strategist')}
                >
                  <div className="mt-2.5 flex items-center gap-1.5 rounded-full border border-[#C9A6FF]/85 bg-[#F5F0FF]/90 px-2.5 py-1 dark:border-[#C9A6FF]/38 dark:bg-[#C9A6FF]/16">
                    <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#7C3AED] dark:text-[#D8BFFF]" aria-hidden="true" />
                    <span className="truncate font-mono text-[10px] font-bold text-[#6D28D9] dark:text-[#E5D4FF]">
                      Owns Max 2 Skills Router
                    </span>
                  </div>
                </BlueprintCard>

                <BlueprintCard
                  node={nodeMap['systems-strategist']}
                  selected={selectedId === 'systems-strategist'}
                  dimmed={isNodeDimmed('systems-strategist')}
                  onSelect={setSelectedId}
                  setNodeRef={registerRef('systems-strategist')}
                />
              </div>
            </div>

            {/* COL 3: 03 BUILD & VERIFY (access: full-access dashed blue zone) */}
            <div className="flex min-w-0 flex-col">
              <div className="mb-3 flex items-center justify-between gap-1.5">
                <div className="flex items-center gap-1.5">
                  <span className="rounded-full bg-[#EEF3FF] px-2 py-0.5 font-mono text-[10px] font-bold text-[#2861FF] dark:bg-[#2861FF]/25 dark:text-[#7EE6FF]">
                    03
                  </span>
                  <span className="font-mono text-[11px] font-bold tracking-wider text-[#1E293B] uppercase dark:text-[#CBD5E1]">
                    Build &amp; Verify
                  </span>
                </div>
                <span className="rounded-full border border-[#2861FF]/25 bg-white/80 px-2 py-0.5 font-mono text-[9.5px] font-semibold text-[#1E4ED8] dark:border-[#7EE6FF]/30 dark:bg-[#2861FF]/20 dark:text-[#BFD7FF]">
                  access: full-access
                </span>
              </div>

              <div
                ref={registerRef('build-zone')}
                className="flex flex-1 flex-col justify-between gap-3 rounded-3xl border border-dashed border-[#2861FF]/35 bg-[#EEF3FF]/45 p-3 backdrop-blur-sm dark:border-[#7EE6FF]/28 dark:bg-[#2861FF]/8"
              >
                <BlueprintCard
                  node={nodeMap['ui-builder']}
                  selected={selectedId === 'ui-builder'}
                  dimmed={isNodeDimmed('ui-builder')}
                  onSelect={setSelectedId}
                  setNodeRef={registerRef('ui-builder')}
                />
                <BlueprintCard
                  node={nodeMap['systems-builder']}
                  selected={selectedId === 'systems-builder'}
                  dimmed={isNodeDimmed('systems-builder')}
                  onSelect={setSelectedId}
                  setNodeRef={registerRef('systems-builder')}
                />
                <BlueprintCard
                  node={nodeMap.runners}
                  selected={selectedId === 'runners'}
                  dimmed={isNodeDimmed('runners')}
                  onSelect={setSelectedId}
                  setNodeRef={registerRef('runners')}
                />
              </div>
            </div>

            {/* COL 4: 04 GATE & SHIP (sandbox: read-only dashed emerald zone) */}
            <div className="flex min-w-0 flex-col">
              <div className="mb-3 flex items-center justify-between gap-1.5">
                <div className="flex items-center gap-1.5">
                  <span className="rounded-full bg-[#ECFDF5] px-2 py-0.5 font-mono text-[10px] font-bold text-[#059669] dark:bg-[#10B981]/22 dark:text-[#6EE7B7]">
                    04
                  </span>
                  <span className="font-mono text-[11px] font-bold tracking-wider text-[#1E293B] uppercase dark:text-[#CBD5E1]">
                    Gate &amp; Ship
                  </span>
                </div>
                <span className="rounded-full border border-[#10B981]/35 bg-white/80 px-2 py-0.5 font-mono text-[9.5px] font-semibold text-[#047857] dark:border-[#34D399]/35 dark:bg-[#10B981]/18 dark:text-[#A7F3D0]">
                  sandbox: read-only
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-center gap-3 rounded-3xl border border-dashed border-[#10B981]/40 bg-[#ECFDF5]/45 p-3 backdrop-blur-sm dark:border-[#34D399]/32 dark:bg-[#10B981]/8">
                <BlueprintCard
                  node={nodeMap.gatekeeper}
                  selected={selectedId === 'gatekeeper'}
                  dimmed={isNodeDimmed('gatekeeper')}
                  onSelect={setSelectedId}
                  setNodeRef={registerRef('gatekeeper')}
                >
                  <div className="mt-2.5 flex items-center gap-1.5 rounded-full border border-[#10B981]/25 bg-[#ECFDF5]/95 px-2.5 py-1 dark:border-[#34D399]/32 dark:bg-[#10B981]/18">
                    <Lock className="h-3 w-3 shrink-0 text-[#059669] dark:text-[#6EE7B7]" aria-hidden="true" />
                    <span className="truncate font-mono text-[9.5px] font-semibold text-[#047857] dark:text-[#A7F3D0]">
                      Auth escalation: gpt-6.2-astra
                    </span>
                  </div>
                </BlueprintCard>

                {/* Clean Verdict Split directly beneath Gatekeeper */}
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <div
                    ref={registerRef('fail-pill')}
                    className={[
                      'flex items-center justify-center gap-1 rounded-full border px-2 py-2 font-mono text-[10.5px] font-bold transition-opacity duration-200',
                      'border-[#F59E0B]/45 bg-[#FFFBEB]/95 text-[#B45309] dark:border-[#FBBF24]/40 dark:bg-[#F59E0B]/18 dark:text-[#FDE68A]',
                      failHighlighted ? 'opacity-100 shadow-xs' : 'opacity-35',
                    ].join(' ')}
                  >
                    <RotateCcw className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>FAIL Fix</span>
                  </div>

                  <div
                    ref={registerRef('pass-pill')}
                    className={[
                      'flex items-center justify-center gap-1 rounded-full border px-2 py-2 font-mono text-[10.5px] font-bold transition-opacity duration-200',
                      'border-[#10B981]/45 bg-[#ECFDF5]/95 text-[#047857] dark:border-[#34D399]/40 dark:bg-[#10B981]/18 dark:text-[#A7F3D0]',
                      passHighlighted ? 'opacity-100 shadow-xs' : 'opacity-35',
                    ].join(' ')}
                  >
                    <CheckCircle2 className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>PASS Ship</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* BOTTOM HORIZONTAL RAIL: ASYNC MEMORY & SAFETY RAILS */}
          <div className="relative z-10 mt-14 border-t border-dashed border-[#2861FF]/22 pt-5 dark:border-white/18">
            <div className="pointer-events-none absolute -top-3 left-56">
              <span className="glass-pill inline-flex items-center gap-1.5 rounded-full px-3 py-0.5 font-mono text-[10px] font-bold tracking-wider text-[#334155] uppercase dark:text-[#CBD5E1]">
                Async Memory &amp; Safety Rails
              </span>
            </div>

            <div className="grid grid-cols-12 gap-5">
              {/* Dedicated Archivist <-> ~/Vault */}
              <div className="col-span-8 min-w-0">
                <BlueprintCard
                  node={nodeMap.archivist}
                  selected={selectedId === 'archivist'}
                  dimmed={isNodeDimmed('archivist')}
                  onSelect={setSelectedId}
                  setNodeRef={registerRef('archivist')}
                >
                  <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-[#7EE6FF]/70 pt-2 dark:border-white/12">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6FBFF] px-2.5 py-1 font-mono text-[10px] font-semibold text-[#0369A1] dark:bg-[#7EE6FF]/15 dark:text-[#E6FBFF]">
                      <ArrowUpDown className="h-3 w-3 shrink-0" aria-hidden="true" />
                      <span>Chief reads Overview + Decisions on start</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF5] px-2.5 py-1 font-mono text-[10px] font-semibold text-[#047857] dark:bg-[#10B981]/18 dark:text-[#A7F3D0]">
                      <BookMarked className="h-3 w-3 shrink-0" aria-hidden="true" />
                      <span>Archivist writes ~/Vault Lessons + Log async on Ship</span>
                    </span>
                  </div>
                </BlueprintCard>
              </div>

              {/* Fallback Standby (dashed amber backup rail) */}
              <div className="col-span-4 min-w-0">
                <BlueprintCard
                  node={nodeMap.fallback}
                  selected={selectedId === 'fallback'}
                  dimmed={isNodeDimmed('fallback')}
                  dashedStandby
                  onSelect={setSelectedId}
                  setNodeRef={registerRef('fallback')}
                >
                  <div className="mt-2.5 flex items-center justify-between gap-1.5 border-t border-dashed border-[#F59E0B]/40 pt-2 dark:border-[#FBBF24]/30">
                    <span className="font-mono text-[10px] font-semibold text-[#B45309] dark:text-[#FDE68A]">
                      Quota / outage backup only
                    </span>
                    <span className="rounded-full bg-white/95 px-2 py-0.5 font-mono text-[9.5px] font-bold text-[#B45309] dark:bg-[#F59E0B]/20 dark:text-[#FDE68A]">
                      Fast off
                    </span>
                  </div>
                </BlueprintCard>
              </div>
            </div>
          </div>
        </div>

        {/* MOBILE / TABLET (<lg): Compact, Breathable 4-Stage Flow with Inline Tap-to-Expand Inspector */}
        <div className="arctic-blueprint-grid space-y-3 rounded-3xl border border-white/80 p-3 dark:border-white/16 sm:p-4 lg:hidden">
          <p className="px-1 font-mono text-[10.5px] font-semibold text-[#475569] dark:text-[#94A3B8]">
            Tap any agent card to inspect model, permissions &amp; handoffs inline
          </p>

          {/* Stage 01: Command */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 px-1">
              <span className="rounded-full bg-[#EEF3FF] px-2 py-0.5 font-mono text-[10px] font-bold text-[#2861FF] dark:bg-[#2861FF]/25 dark:text-[#7EE6FF]">
                01
              </span>
              <span className="font-mono text-[11px] font-bold tracking-wider text-[#1E293B] uppercase dark:text-[#CBD5E1]">
                Command
              </span>
            </div>
            <BlueprintCard
              node={nodeMap.operator}
              selected={selectedId === 'operator'}
              dimmed={isNodeDimmed('operator')}
              inlineDetails
              onSelect={setSelectedId}
            />
            <div className="flex justify-center" aria-hidden="true">
              <ArrowDown className="h-4 w-4 text-[#2861FF] dark:text-[#7EE6FF]" />
            </div>
            <BlueprintCard
              node={nodeMap.chief}
              selected={selectedId === 'chief'}
              dimmed={isNodeDimmed('chief')}
              featured
              inlineDetails
              onSelect={setSelectedId}
            />
          </div>

          <div className="flex justify-center" aria-hidden="true">
            <ArrowDown className="h-4 w-4 text-[#0EA5E9] dark:text-[#7EE6FF]" />
          </div>

          {/* Stage 02: Plan & Route */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 px-1">
              <span className="rounded-full bg-[#E6FBFF] px-2 py-0.5 font-mono text-[10px] font-bold text-[#0284C7] dark:bg-[#7EE6FF]/18 dark:text-[#7EE6FF]">
                02
              </span>
              <span className="font-mono text-[11px] font-bold tracking-wider text-[#1E293B] uppercase dark:text-[#CBD5E1]">
                Plan &amp; Route
              </span>
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <BlueprintCard
                node={nodeMap['ui-strategist']}
                selected={selectedId === 'ui-strategist'}
                dimmed={isNodeDimmed('ui-strategist')}
                inlineDetails
                onSelect={setSelectedId}
              >
                <div className="mt-2 flex items-center gap-1.5 rounded-full border border-[#C9A6FF]/85 bg-[#F5F0FF]/90 px-2.5 py-1 dark:border-[#C9A6FF]/38 dark:bg-[#C9A6FF]/16">
                  <Sparkles className="h-3 w-3 shrink-0 text-[#7C3AED] dark:text-[#D8BFFF]" aria-hidden="true" />
                  <span className="truncate font-mono text-[10px] font-bold text-[#6D28D9] dark:text-[#E5D4FF]">
                    Owns Max 2 Skills Router
                  </span>
                </div>
              </BlueprintCard>
              <BlueprintCard
                node={nodeMap['systems-strategist']}
                selected={selectedId === 'systems-strategist'}
                dimmed={isNodeDimmed('systems-strategist')}
                inlineDetails
                onSelect={setSelectedId}
              />
            </div>
          </div>

          <div className="flex justify-center" aria-hidden="true">
            <ArrowDown className="h-4 w-4 text-[#2861FF] dark:text-[#7EE6FF]" />
          </div>

          {/* Stage 03: Build & Verify */}
          <div className="space-y-2 rounded-2xl border border-dashed border-[#2861FF]/35 bg-[#EEF3FF]/45 p-2.5 dark:border-[#7EE6FF]/28 dark:bg-[#2861FF]/8">
            <div className="flex flex-wrap items-center justify-between gap-2 px-0.5">
              <div className="flex items-center gap-1.5">
                <span className="rounded-full bg-white px-2 py-0.5 font-mono text-[10px] font-bold text-[#2861FF] dark:bg-[#2861FF]/25 dark:text-[#7EE6FF]">
                  03
                </span>
                <span className="font-mono text-[11px] font-bold tracking-wider text-[#1E293B] uppercase dark:text-[#CBD5E1]">
                  Build &amp; Verify
                </span>
              </div>
              <span className="rounded-full border border-[#2861FF]/25 bg-white/90 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#1E4ED8] dark:border-[#7EE6FF]/30 dark:bg-[#2861FF]/20 dark:text-[#BFD7FF]">
                access: full-access
              </span>
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              <BlueprintCard
                node={nodeMap['ui-builder']}
                selected={selectedId === 'ui-builder'}
                dimmed={isNodeDimmed('ui-builder')}
                inlineDetails
                onSelect={setSelectedId}
              />
              <BlueprintCard
                node={nodeMap['systems-builder']}
                selected={selectedId === 'systems-builder'}
                dimmed={isNodeDimmed('systems-builder')}
                inlineDetails
                onSelect={setSelectedId}
              />
              <BlueprintCard
                node={nodeMap.runners}
                selected={selectedId === 'runners'}
                dimmed={isNodeDimmed('runners')}
                inlineDetails
                onSelect={setSelectedId}
              />
            </div>
          </div>

          <div className="flex justify-center" aria-hidden="true">
            <ArrowDown className="h-4 w-4 text-[#10B981] dark:text-[#6EE7B7]" />
          </div>

          {/* Stage 04: Gate & Ship */}
          <div className="space-y-2 rounded-2xl border border-dashed border-[#10B981]/40 bg-[#ECFDF5]/45 p-2.5 dark:border-[#34D399]/32 dark:bg-[#10B981]/8">
            <div className="flex flex-wrap items-center justify-between gap-2 px-0.5">
              <div className="flex items-center gap-1.5">
                <span className="rounded-full bg-white px-2 py-0.5 font-mono text-[10px] font-bold text-[#059669] dark:bg-[#10B981]/22 dark:text-[#6EE7B7]">
                  04
                </span>
                <span className="font-mono text-[11px] font-bold tracking-wider text-[#1E293B] uppercase dark:text-[#CBD5E1]">
                  Gate &amp; Ship
                </span>
              </div>
              <span className="rounded-full border border-[#10B981]/35 bg-white/90 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#047857] dark:border-[#34D399]/35 dark:bg-[#10B981]/18 dark:text-[#A7F3D0]">
                sandbox: read-only
              </span>
            </div>
            <BlueprintCard
              node={nodeMap.gatekeeper}
              selected={selectedId === 'gatekeeper'}
              dimmed={isNodeDimmed('gatekeeper')}
              inlineDetails
              onSelect={setSelectedId}
            >
              <div className="mt-2 flex items-center gap-1.5 rounded-full border border-[#10B981]/25 bg-[#ECFDF5] px-2.5 py-1 dark:border-[#34D399]/32 dark:bg-[#10B981]/18">
                <Lock className="h-3 w-3 shrink-0 text-[#059669] dark:text-[#6EE7B7]" aria-hidden="true" />
                <span className="truncate font-mono text-[10px] font-semibold text-[#047857] dark:text-[#A7F3D0]">
                  Auth escalation: gpt-6.2-astra
                </span>
              </div>
            </BlueprintCard>
            <div className="grid grid-cols-2 gap-2">
              <div
                className={[
                  'flex items-center justify-center gap-1.5 rounded-full border border-[#F59E0B]/45 bg-[#FFFBEB]/95 px-2.5 py-2 font-mono text-[11px] font-bold text-[#B45309] dark:border-[#FBBF24]/40 dark:bg-[#F59E0B]/18 dark:text-[#FDE68A]',
                  failHighlighted ? 'opacity-100' : 'opacity-40',
                ].join(' ')}
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>FAIL Fix</span>
              </div>
              <div
                className={[
                  'flex items-center justify-center gap-1.5 rounded-full border border-[#10B981]/45 bg-[#ECFDF5]/95 px-2.5 py-2 font-mono text-[11px] font-bold text-[#047857] dark:border-[#34D399]/40 dark:bg-[#10B981]/18 dark:text-[#A7F3D0]',
                  passHighlighted ? 'opacity-100' : 'opacity-40',
                ].join(' ')}
              >
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>PASS Ship</span>
              </div>
            </div>
          </div>

          {/* Support Rails */}
          <div className="space-y-2 border-t border-dashed border-[#2861FF]/22 pt-3 dark:border-white/18">
            <span className="block px-1 font-mono text-[10.5px] font-bold tracking-wider text-[#334155] uppercase dark:text-[#CBD5E1]">
              Async Memory &amp; Safety Rails
            </span>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <BlueprintCard
                node={nodeMap.archivist}
                selected={selectedId === 'archivist'}
                dimmed={isNodeDimmed('archivist')}
                inlineDetails
                onSelect={setSelectedId}
              >
                <p className="mt-2 font-mono text-[10px] font-semibold text-[#0369A1] dark:text-[#7EE6FF]">
                  Chief reads on start · Archivist writes async on Ship
                </p>
              </BlueprintCard>
              <BlueprintCard
                node={nodeMap.fallback}
                selected={selectedId === 'fallback'}
                dimmed={isNodeDimmed('fallback')}
                dashedStandby
                inlineDetails
                onSelect={setSelectedId}
              >
                <p className="mt-2 font-mono text-[10px] font-semibold text-[#B45309] dark:text-[#FDE68A]">
                  Quota / outage backup only · Fast off
                </p>
              </BlueprintCard>
            </div>
          </div>
        </div>

        {/* Desktop (lg+) Enhanced Bottom Inspector Bar (AnimatePresence mode="popLayout") */}
        <div className="glass-card mt-4 hidden rounded-3xl p-4 lg:block">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={activeNode.id}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
              className="flex flex-col gap-3.5"
            >
              <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex items-start gap-3">
                  <span
                    className={`glass-orb flex h-11 w-11 shrink-0 items-center justify-center rounded-full border ${activeTone.tileBg} ${activeTone.tileBorder}`}
                  >
                    <NodeIcon icon={activeNode.icon} className={`h-5 w-5 ${activeTone.tileIcon}`} />
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-display text-sm font-bold text-[#0B132B] dark:text-[#F8FAFC]">
                        {activeNode.role}
                      </span>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold ${activeTone.pillBg} ${activeTone.pillBorder} ${activeTone.pillText}`}
                      >
                        {activeNode.harness} · {activeNode.model}
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-medium text-[#1E293B] dark:text-[#CBD5E1] sm:text-sm">
                      {activeNode.oneLiner}
                    </p>
                  </div>
                </div>

                <span className="inline-flex w-fit shrink-0 items-center rounded-full border border-[#2861FF]/18 bg-white/90 px-3.5 py-1.5 font-mono text-xs font-semibold text-[#0B132B] dark:border-white/20 dark:bg-white/10 dark:text-[#F8FAFC]">
                  {activeNode.access}
                </span>
              </div>

              {/* Handoff Chips: From -> To */}
              <div className="flex flex-wrap items-center gap-2 border-t border-[#2861FF]/10 pt-2.5 text-xs dark:border-white/12">
                <span className="font-mono text-[10.5px] font-bold uppercase tracking-wide text-[#475569] dark:text-[#94A3B8]">
                  From:
                </span>
                {activeNode.handoffFrom.map((src) => (
                  <span
                    key={src}
                    className="rounded-full border border-[#2861FF]/14 bg-white/90 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#1E293B] dark:border-white/16 dark:bg-white/10 dark:text-[#E2E8F0]"
                  >
                    {src}
                  </span>
                ))}
                <ArrowRight className="h-3.5 w-3.5 text-[#2861FF] dark:text-[#7EE6FF]" aria-hidden="true" />
                <span className="font-mono text-[10.5px] font-bold uppercase tracking-wide text-[#475569] dark:text-[#94A3B8]">
                  To:
                </span>
                {activeNode.handoffTo.map((dst) => (
                  <span
                    key={dst}
                    className="rounded-full border border-[#7EE6FF] bg-[#E6FBFF] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#0369A1] dark:border-[#7EE6FF]/35 dark:bg-[#7EE6FF]/15 dark:text-[#E6FBFF]"
                  >
                    {dst}
                  </span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
