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
  emphasis: 'primary' | 'secondary' | 'dashed';
  dashed?: boolean;
  start: { x: number; y: number };
  end: { x: number; y: number };
  label?: { text: string; x: number; y: number };
}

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
        'card-interactive group relative z-10 flex w-full flex-col rounded-xl bg-[#FFFFFF] p-3 text-left transition-opacity duration-200 dark:bg-[#111114]',
        dashedStandby ? 'border border-dashed' : 'border',
        featured
          ? selected
            ? 'border-[#09090B] ring-1 ring-[#09090B] dark:border-[#FAFAFA] dark:ring-[#FAFAFA]'
            : 'border-[#71717A] dark:border-[#52525B]'
          : dashedStandby
            ? selected
              ? 'border-[#09090B] ring-1 ring-[#09090B] dark:border-[#FAFAFA] dark:ring-[#FAFAFA]'
              : 'border-[#A1A1AA] dark:border-[#3F3F46]'
            : selected
              ? 'border-[#09090B] ring-1 ring-[#09090B] dark:border-[#FAFAFA] dark:ring-[#FAFAFA]'
              : 'border-[#E4E4E7] dark:border-[#27272A]',
        dimmed ? 'opacity-30' : 'opacity-100',
      ].join(' ')}
    >
      <div className="flex items-center gap-2.5">
        <span
          className={`flex size-9 shrink-0 items-center justify-center rounded-lg border ${tone.tileBg} ${tone.tileBorder}`}
        >
          <NodeIcon icon={node.icon} className={`size-4.5 ${tone.tileIcon}`} />
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-1.5">
            <span className="truncate font-display text-[13px] font-bold leading-tight text-[#09090B] dark:text-[#FAFAFA]">
              {node.role}
            </span>
            {featured ? (
              <span className="shrink-0 rounded bg-[#09090B] px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase text-white dark:bg-[#FAFAFA] dark:text-[#09090B]">
                Hub
              </span>
            ) : inlineDetails ? (
              <ChevronDown
                className={[
                  'size-4 shrink-0 text-[#52525B] transition-transform duration-150 dark:text-[#A1A1AA]',
                  selected ? 'rotate-180 text-[#09090B] dark:text-[#FAFAFA]' : '',
                ].join(' ')}
                aria-hidden="true"
              />
            ) : (
              <span
                className={`size-2 shrink-0 rounded-full ${
                  selected ? 'bg-[#09090B] dark:bg-[#FAFAFA]' : tone.dot
                }`}
                aria-hidden="true"
              />
            )}
          </div>
          <p className="mt-0.5 break-words font-mono text-[11px] leading-snug font-medium text-[#52525B] dark:text-[#A1A1AA]">
            {node.model}
          </p>
        </div>
      </div>

      {children}

      {/* Mobile-only inline inspector accordion */}
      {inlineDetails && selected ? (
        <div className="mt-3 space-y-2.5 border-t border-[#E4E4E7] pt-2.5 dark:border-[#27272A]">
          <div className="flex flex-wrap items-center gap-1.5">
            <span
              className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold ${tone.pillBg} ${tone.pillBorder} ${tone.pillText}`}
            >
              {node.harness} · {node.model}
            </span>
            <span className="rounded-md border border-[#E4E4E7] bg-[#FAFAFA] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#09090B] dark:border-[#27272A] dark:bg-[#18181B] dark:text-[#FAFAFA]">
              {node.access}
            </span>
          </div>

          <p className="text-xs leading-relaxed text-[#3F3F46] dark:text-[#D4D4D8]">
            {node.oneLiner}
          </p>

          <div className="flex flex-wrap items-center gap-1.5 text-[10.5px]">
            <span className="font-mono font-bold uppercase text-[#52525B] dark:text-[#A1A1AA]">
              From:
            </span>
            {node.handoffFrom.map((src) => (
              <span
                key={src}
                className="rounded-md border border-[#E4E4E7] bg-[#FAFAFA] px-2 py-0.5 font-mono font-semibold text-[#3F3F46] dark:border-[#27272A] dark:bg-[#18181B] dark:text-[#D4D4D8]"
              >
                {src}
              </span>
            ))}
            <ArrowRight className="size-3 text-[#09090B] dark:text-[#FAFAFA]" aria-hidden="true" />
            <span className="font-mono font-bold uppercase text-[#52525B] dark:text-[#A1A1AA]">
              To:
            </span>
            {node.handoffTo.map((dst) => (
              <span
                key={dst}
                className="rounded-md bg-[#09090B] px-2 py-0.5 font-mono font-semibold text-white dark:bg-[#FAFAFA] dark:text-[#09090B]"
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
        emphasis: 'primary',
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
        emphasis: 'primary',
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
        emphasis: 'primary',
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
        emphasis: 'secondary',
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
        emphasis: 'primary',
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
        emphasis: 'primary',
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
        emphasis: 'primary',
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
        emphasis: 'primary',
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
        emphasis: 'secondary',
        start,
        end: { x: end.x - 4, y: end.y },
      });
    }

    // 10. FAIL Verdict -> Build Zone loop back (dashed return)
    if (rects['fail-pill'] && rects['build-zone']) {
      const start = getPort(rects['fail-pill'], 'left', 0.5);
      const end = getPort(rects['build-zone'], 'right', 0.88);
      const ctrlX = (start.x + end.x) / 2;
      const dipY = Math.max(start.y, end.y) + 18;
      const d = `M ${start.x} ${start.y} C ${ctrlX + 12} ${dipY}, ${ctrlX - 12} ${dipY}, ${end.x + 5} ${end.y}`;
      nextEdges.push({
        id: 'fail-loop',
        d,
        emphasis: 'dashed',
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
        emphasis: 'dashed',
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
        emphasis: 'dashed',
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
    <div className="relative overflow-hidden rounded-2xl border border-[#E4E4E7] bg-[#FFFFFF] p-4 dark:border-[#27272A] dark:bg-[#111114] sm:p-6">
      {/* Top Header: Title + Zeron ADE pill + Scenario Tabs + Pause/Play */}
      <div className="mb-4 flex flex-col gap-3 border-b border-[#E4E4E7] pb-4 dark:border-[#27272A] lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center lg:gap-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-center gap-2">
                <span className="size-2.5 rounded-full bg-[#10B981]" aria-hidden="true" />
                <span className="font-display text-sm font-bold text-[#09090B] dark:text-[#FAFAFA]">
                  System Blueprint
                </span>
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-md border border-[#E4E4E7] bg-[#FAFAFA] py-0.5 pr-2 pl-1 font-mono text-[11px] font-semibold text-[#09090B] dark:border-[#27272A] dark:bg-[#18181B] dark:text-[#FAFAFA]">
                <span className="flex size-4 items-center justify-center rounded bg-[#09090B] text-white dark:bg-[#FAFAFA] dark:text-[#09090B]">
                  <ZeronLogo className="size-2.5" />
                </span>
                <span>Zeron ADE</span>
              </span>
            </div>

            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-pressed={paused}
              className="btn-tactile inline-flex min-h-[34px] shrink-0 items-center gap-1.5 rounded-lg border border-[#E4E4E7] bg-[#FAFAFA] px-3 py-1 text-xs font-semibold text-[#09090B] dark:border-[#27272A] dark:bg-[#18181B] dark:text-[#FAFAFA] lg:hidden"
            >
              {paused ? (
                <>
                  <Play className="size-3.5" aria-hidden="true" />
                  <span>Play</span>
                </>
              ) : (
                <>
                  <Pause className="size-3.5" aria-hidden="true" />
                  <span>Pause</span>
                </>
              )}
            </button>
          </div>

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
                    'snap-item shrink-0 whitespace-nowrap min-h-[34px] rounded-lg border px-3 py-1 text-xs font-semibold transition-colors duration-150',
                    active
                      ? 'border-[#09090B] bg-[#09090B] text-white dark:border-[#FAFAFA] dark:bg-[#FAFAFA] dark:text-[#09090B]'
                      : 'border-[#E4E4E7] bg-[#FAFAFA] text-[#3F3F46] hover:border-[#A1A1AA] hover:text-[#09090B] dark:border-[#27272A] dark:bg-[#18181B] dark:text-[#D4D4D8] dark:hover:border-[#52525B] dark:hover:text-[#FAFAFA]',
                  ].join(' ')}
                >
                  {scenario.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="hidden items-center justify-end gap-2.5 lg:flex">
          <span className="hidden text-xs text-[#52525B] dark:text-[#A1A1AA] xl:inline">
            Click any role to inspect
          </span>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-pressed={paused}
            className="btn-tactile inline-flex min-h-[34px] shrink-0 items-center gap-1.5 rounded-lg border border-[#E4E4E7] bg-[#FAFAFA] px-3 py-1 text-xs font-semibold text-[#09090B] hover:border-[#A1A1AA] dark:border-[#27272A] dark:bg-[#18181B] dark:text-[#FAFAFA]"
          >
            {paused ? (
              <>
                <Play className="size-3.5" aria-hidden="true" />
                <span>Play Flow</span>
              </>
            ) : (
              <>
                <Pause className="size-3.5" aria-hidden="true" />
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
        {/* Active Scenario Banner */}
        <div className="mb-4 flex items-center gap-2 rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] px-3.5 py-2.5 text-xs text-[#3F3F46] dark:border-[#27272A] dark:bg-[#18181B] dark:text-[#D4D4D8]">
          <Sparkles className="size-3.5 shrink-0 text-[#09090B] dark:text-[#FAFAFA]" aria-hidden="true" />
          <span>
            <strong className="font-semibold text-[#09090B] dark:text-[#FAFAFA]">
              {activeScenario.label}:
            </strong>{' '}
            {activeScenario.summary}
          </span>
        </div>

        {/* DESKTOP (lg+): Clean Flat Spatial Blueprint on Dot-Grid Canvas */}
        <div
          ref={canvasRef}
          className="blueprint-grid relative hidden rounded-2xl border border-[#E4E4E7] p-5 dark:border-[#27272A] lg:block xl:p-6"
        >
          {/* Pixel-Accurate Monochrome SVG Bezier Connector Layer */}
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
                <marker
                  id="arrow-primary"
                  viewBox="0 0 10 10"
                  refX="7.5"
                  refY="5"
                  markerWidth="6.5"
                  markerHeight="6.5"
                  orient="auto-start-reverse"
                >
                  <path
                    d="M 0 1.2 L 8.5 5 L 0 8.8 z"
                    fill={isDark ? '#FFFFFF' : '#0A0A0A'}
                  />
                </marker>
                <marker
                  id="arrow-secondary"
                  viewBox="0 0 10 10"
                  refX="7.5"
                  refY="5"
                  markerWidth="6.5"
                  markerHeight="6.5"
                  orient="auto-start-reverse"
                >
                  <path
                    d="M 0 1.2 L 8.5 5 L 0 8.8 z"
                    fill={isDark ? '#D4D4D4' : '#404040'}
                  />
                </marker>
                <marker
                  id="arrow-dashed"
                  viewBox="0 0 10 10"
                  refX="7.5"
                  refY="5"
                  markerWidth="6.5"
                  markerHeight="6.5"
                  orient="auto-start-reverse"
                >
                  <path
                    d="M 0 1.2 L 8.5 5 L 0 8.8 z"
                    fill={isDark ? '#E5E5E5' : '#262626'}
                  />
                </marker>
              </defs>

              {edges.map((edge) => {
                const isEdgeActive = activeEdgeSet.has(edge.id);
                const strokeBase = isDark
                  ? edge.emphasis === 'primary'
                    ? 'rgba(255, 255, 255, 0.30)'
                    : 'rgba(255, 255, 255, 0.22)'
                  : edge.emphasis === 'primary'
                    ? 'rgba(10, 10, 10, 0.26)'
                    : 'rgba(10, 10, 10, 0.20)';
                const strokePulse = isDark
                  ? edge.emphasis === 'primary'
                    ? '#FFFFFF'
                    : '#D4D4D4'
                  : edge.emphasis === 'primary'
                    ? '#0A0A0A'
                    : '#404040';
                const markerId =
                  edge.emphasis === 'primary'
                    ? 'url(#arrow-primary)'
                    : edge.emphasis === 'secondary'
                      ? 'url(#arrow-secondary)'
                      : 'url(#arrow-dashed)';
                const labelFill = isDark ? 'rgba(12, 12, 12, 0.94)' : 'rgba(255, 255, 255, 0.96)';
                const labelText = isDark ? '#FAFAFA' : '#0A0A0A';
                const pulseClass = paused
                  ? 'flow-beam flow-beam-paused'
                  : edge.dashed
                    ? 'flow-beam-slow'
                    : 'flow-beam';

                return (
                  <g
                    key={edge.id}
                    style={{ opacity: isEdgeActive ? 1 : 0.14 }}
                    className="transition-opacity duration-200"
                  >
                    {/* Base guide curve */}
                    <path
                      d={edge.d}
                      stroke={strokeBase}
                      strokeWidth={isEdgeActive ? (edge.emphasis === 'primary' ? 2.2 : 1.9) : 1.4}
                      strokeDasharray={edge.dashed ? '4 5' : undefined}
                      strokeLinecap="round"
                      markerEnd={markerId}
                    />

                    {/* Crisp monochrome animated flow pulse */}
                    {isEdgeActive ? (
                      <path
                        d={edge.d}
                        stroke={strokePulse}
                        strokeWidth={edge.emphasis === 'primary' ? 2.2 : 1.9}
                        strokeLinecap="round"
                        className={pulseClass}
                      />
                    ) : null}

                    {/* Source port dot */}
                    <circle
                      cx={edge.start.x}
                      cy={edge.start.y}
                      r={isEdgeActive ? 3.2 : 2.2}
                      fill={isDark ? '#050505' : '#FFFFFF'}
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
                          strokeOpacity={isDark ? '0.45' : '0.28'}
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
                <span className="rounded-full bg-[#0A0A0A] px-2 py-0.5 font-mono text-[10px] font-bold text-white dark:bg-white dark:text-[#050505]">
                  01
                </span>
                <span className="font-mono text-[11px] font-bold tracking-wider text-[#262626] uppercase dark:text-[#D4D4D4]">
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
                  <div className="mt-2.5 flex flex-wrap items-center gap-1.5 border-t border-black/10 pt-2 dark:border-white/12">
                    <span className="rounded-full bg-[#0A0A0A]/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#0A0A0A] dark:bg-white/16 dark:text-white">
                      Dispatch Hub
                    </span>
                    <span className="rounded-full bg-white/90 px-2 py-0.5 font-mono text-[10px] font-medium text-[#525252] dark:bg-white/8 dark:text-[#D4D4D4]">
                      Codex never Chief
                    </span>
                  </div>
                </BlueprintCard>
              </div>
            </div>

            {/* COL 2: 02 PLAN & ROUTE */}
            <div className="flex min-w-0 flex-col">
              <div className="mb-3 flex items-center gap-1.5">
                <span className="rounded-full bg-black/10 px-2 py-0.5 font-mono text-[10px] font-bold text-[#0A0A0A] dark:bg-white/16 dark:text-white">
                  02
                </span>
                <span className="font-mono text-[11px] font-bold tracking-wider text-[#262626] uppercase dark:text-[#D4D4D4]">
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
                  <div className="mt-2.5 flex items-center gap-1.5 rounded-full border border-black/14 bg-[#F5F5F5] px-2.5 py-1 dark:border-white/20 dark:bg-white/10">
                    <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#0A0A0A] dark:text-white" aria-hidden="true" />
                    <span className="truncate font-mono text-[10px] font-bold text-[#0A0A0A] dark:text-[#FAFAFA]">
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

            {/* COL 3: 03 BUILD & VERIFY (access: full-access dashed monochrome zone) */}
            <div className="flex min-w-0 flex-col">
              <div className="mb-3 flex items-center justify-between gap-1.5">
                <div className="flex items-center gap-1.5">
                  <span className="rounded-full bg-black/10 px-2 py-0.5 font-mono text-[10px] font-bold text-[#0A0A0A] dark:bg-white/16 dark:text-white">
                    03
                  </span>
                  <span className="font-mono text-[11px] font-bold tracking-wider text-[#262626] uppercase dark:text-[#D4D4D4]">
                    Build &amp; Verify
                  </span>
                </div>
                <span className="rounded-full border border-black/15 bg-white/85 px-2 py-0.5 font-mono text-[9.5px] font-semibold text-[#262626] dark:border-white/22 dark:bg-white/10 dark:text-[#E5E5E5]">
                  access: full-access
                </span>
              </div>

              <div
                ref={registerRef('build-zone')}
                className="flex flex-1 flex-col justify-between gap-3 rounded-2xl border border-dashed border-[#A1A1AA] bg-[#FFFFFF]/80 p-3 dark:border-[#3F3F46] dark:bg-[#111114]/70"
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

            {/* COL 4: 04 GATE & SHIP (sandbox: read-only dashed monochrome zone) */}
            <div className="flex min-w-0 flex-col">
              <div className="mb-3 flex items-center justify-between gap-1.5">
                <div className="flex items-center gap-1.5">
                  <span className="rounded-full bg-[#0A0A0A] px-2 py-0.5 font-mono text-[10px] font-bold text-white dark:bg-white dark:text-[#050505]">
                    04
                  </span>
                  <span className="font-mono text-[11px] font-bold tracking-wider text-[#262626] uppercase dark:text-[#D4D4D4]">
                    Gate &amp; Ship
                  </span>
                </div>
                <span className="rounded-full border border-black/18 bg-white/85 px-2 py-0.5 font-mono text-[9.5px] font-semibold text-[#0A0A0A] dark:border-white/24 dark:bg-white/12 dark:text-white">
                  sandbox: read-only
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-center gap-3 rounded-2xl border border-dashed border-[#71717A] bg-[#FFFFFF]/85 p-3 dark:border-[#52525B] dark:bg-[#111114]/80">
                <BlueprintCard
                  node={nodeMap.gatekeeper}
                  selected={selectedId === 'gatekeeper'}
                  dimmed={isNodeDimmed('gatekeeper')}
                  onSelect={setSelectedId}
                  setNodeRef={registerRef('gatekeeper')}
                >
                  <div className="mt-2.5 flex items-center gap-1.5 rounded-full border border-black/14 bg-[#F5F5F5] px-2.5 py-1 dark:border-white/20 dark:bg-white/10">
                    <Lock className="h-3 w-3 shrink-0 text-[#0A0A0A] dark:text-white" aria-hidden="true" />
                    <span className="break-words font-mono text-[9.5px] leading-snug font-semibold text-[#262626] dark:text-[#E5E5E5]">
                      Read-only · gpt-6.3-astra high
                    </span>
                  </div>
                </BlueprintCard>

                {/* Clean Verdict Split directly beneath Gatekeeper */}
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <div
                    ref={registerRef('fail-pill')}
                    className={[
                      'flex items-center justify-center gap-1 rounded-full border border-dashed px-2 py-2 font-mono text-[10.5px] font-bold transition-opacity duration-200',
                      'border-black/30 bg-white/90 text-[#262626] dark:border-white/32 dark:bg-white/8 dark:text-[#D4D4D4]',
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
                      'border-[#0A0A0A] bg-[#0A0A0A] text-white dark:border-white dark:bg-white dark:text-[#050505]',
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
          <div className="relative z-10 mt-14 border-t border-dashed border-[#D4D4D8] pt-5 dark:border-[#27272A]">
            <div className="pointer-events-none absolute -top-3 left-56">
              <span className="inline-flex items-center gap-1.5 rounded-md border border-[#E4E4E7] bg-[#FFFFFF] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[#3F3F46] dark:border-[#27272A] dark:bg-[#111114] dark:text-[#D4D4D8]">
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
                  <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-black/10 pt-2 dark:border-white/12">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F5F5] px-2.5 py-1 font-mono text-[10px] font-semibold text-[#0A0A0A] dark:bg-white/12 dark:text-white">
                      <ArrowUpDown className="h-3 w-3 shrink-0 text-[#0284C7] dark:text-[#38BDF8]" aria-hidden="true" />
                      <span>Chief reads Graphify + Vault on start</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 font-mono text-[10px] font-semibold text-[#262626] dark:bg-white/8 dark:text-[#D4D4D4]">
                      <BookMarked className="h-3 w-3 shrink-0 text-[#7C3AED] dark:text-[#A78BFA]" aria-hidden="true" />
                      <span>Archivist syncs ~/Vault &amp; graphify-out/ async on Ship</span>
                    </span>
                  </div>
                </BlueprintCard>
              </div>

              {/* Fallback Standby (dashed monochrome backup rail) */}
              <div className="col-span-4 min-w-0">
                <BlueprintCard
                  node={nodeMap.fallback}
                  selected={selectedId === 'fallback'}
                  dimmed={isNodeDimmed('fallback')}
                  dashedStandby
                  onSelect={setSelectedId}
                  setNodeRef={registerRef('fallback')}
                >
                  <div className="mt-2.5 flex items-center justify-between gap-1.5 border-t border-dashed border-black/18 pt-2 dark:border-white/20">
                    <span className="font-mono text-[10px] font-semibold text-[#525252] dark:text-[#D4D4D4]">
                      Quota / outage backup only
                    </span>
                    <span className="rounded-full bg-[#F5F5F5] px-2 py-0.5 font-mono text-[9.5px] font-bold text-[#0A0A0A] dark:bg-white/14 dark:text-white">
                      Fast off
                    </span>
                  </div>
                </BlueprintCard>
              </div>
            </div>
          </div>
        </div>

        {/* MOBILE / TABLET (<lg): Compact, Breathable 4-Stage Flow */}
        <div className="blueprint-grid space-y-3 rounded-2xl border border-[#E4E4E7] p-3 dark:border-[#27272A] sm:p-4 lg:hidden">
          <p className="px-1 font-mono text-[10.5px] font-semibold text-[#525252] dark:text-[#A3A3A3]">
            Tap any agent card to inspect model, permissions &amp; handoffs inline
          </p>

          {/* Stage 01: Command */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 px-1">
              <span className="rounded-full bg-[#0A0A0A] px-2 py-0.5 font-mono text-[10px] font-bold text-white dark:bg-white dark:text-[#050505]">
                01
              </span>
              <span className="font-mono text-[11px] font-bold tracking-wider text-[#262626] uppercase dark:text-[#D4D4D4]">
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
              <ArrowDown className="h-4 w-4 text-[#0A0A0A] dark:text-white" />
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
            <ArrowDown className="h-4 w-4 text-[#525252] dark:text-[#A3A3A3]" />
          </div>

          {/* Stage 02: Plan & Route */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 px-1">
              <span className="rounded-full bg-black/10 px-2 py-0.5 font-mono text-[10px] font-bold text-[#0A0A0A] dark:bg-white/16 dark:text-white">
                02
              </span>
              <span className="font-mono text-[11px] font-bold tracking-wider text-[#262626] uppercase dark:text-[#D4D4D4]">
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
                <div className="mt-2 flex items-center gap-1.5 rounded-full border border-black/14 bg-[#F5F5F5] px-2.5 py-1 dark:border-white/20 dark:bg-white/10">
                  <Sparkles className="h-3 w-3 shrink-0 text-[#0A0A0A] dark:text-white" aria-hidden="true" />
                  <span className="truncate font-mono text-[10px] font-bold text-[#0A0A0A] dark:text-white">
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
            <ArrowDown className="h-4 w-4 text-[#525252] dark:text-[#A3A3A3]" />
          </div>

          {/* Stage 03: Build & Verify */}
          <div className="space-y-2 rounded-2xl border border-dashed border-black/22 bg-black/[0.03] p-2.5 dark:border-white/24 dark:bg-white/[0.03]">
            <div className="flex flex-wrap items-center justify-between gap-2 px-0.5">
              <div className="flex items-center gap-1.5">
                <span className="rounded-full bg-white px-2 py-0.5 font-mono text-[10px] font-bold text-[#0A0A0A] dark:bg-white/16 dark:text-white">
                  03
                </span>
                <span className="font-mono text-[11px] font-bold tracking-wider text-[#262626] uppercase dark:text-[#D4D4D4]">
                  Build &amp; Verify
                </span>
              </div>
              <span className="rounded-full border border-black/15 bg-white/90 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#262626] dark:border-white/22 dark:bg-white/10 dark:text-[#E5E5E5]">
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
            <ArrowDown className="h-4 w-4 text-[#0A0A0A] dark:text-white" />
          </div>

          {/* Stage 04: Gate & Ship */}
          <div className="space-y-2 rounded-2xl border border-dashed border-black/28 bg-black/[0.04] p-2.5 dark:border-white/30 dark:bg-white/[0.04]">
            <div className="flex flex-wrap items-center justify-between gap-2 px-0.5">
              <div className="flex items-center gap-1.5">
                <span className="rounded-full bg-[#0A0A0A] px-2 py-0.5 font-mono text-[10px] font-bold text-white dark:bg-white dark:text-[#050505]">
                  04
                </span>
                <span className="font-mono text-[11px] font-bold tracking-wider text-[#262626] uppercase dark:text-[#D4D4D4]">
                  Gate &amp; Ship
                </span>
              </div>
              <span className="rounded-full border border-black/18 bg-white/90 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#0A0A0A] dark:border-white/24 dark:bg-white/12 dark:text-white">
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
              <div className="mt-2 flex items-center gap-1.5 rounded-full border border-black/14 bg-[#F5F5F5] px-2.5 py-1 dark:border-white/20 dark:bg-white/10">
                <Lock className="h-3 w-3 shrink-0 text-[#0A0A0A] dark:text-white" aria-hidden="true" />
                <span className="break-words font-mono text-[10px] leading-snug font-semibold text-[#262626] dark:text-[#E5E5E5]">
                  Read-only · gpt-6.3-astra high
                </span>
              </div>
            </BlueprintCard>
            <div className="grid grid-cols-2 gap-2">
              <div
                className={[
                  'flex items-center justify-center gap-1.5 rounded-full border border-dashed border-black/30 bg-white/90 px-2.5 py-2 font-mono text-[11px] font-bold text-[#262626] dark:border-white/32 dark:bg-white/8 dark:text-[#D4D4D4]',
                  failHighlighted ? 'opacity-100' : 'opacity-40',
                ].join(' ')}
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>FAIL Fix</span>
              </div>
              <div
                className={[
                  'flex items-center justify-center gap-1.5 rounded-full border border-[#0A0A0A] bg-[#0A0A0A] px-2.5 py-2 font-mono text-[11px] font-bold text-white dark:border-white dark:bg-white dark:text-[#050505]',
                  passHighlighted ? 'opacity-100' : 'opacity-40',
                ].join(' ')}
              >
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>PASS Ship</span>
              </div>
            </div>
          </div>

          {/* Support Rails */}
          <div className="space-y-2 border-t border-dashed border-black/20 pt-3 dark:border-white/18">
            <span className="block px-1 font-mono text-[10.5px] font-bold tracking-wider text-[#262626] uppercase dark:text-[#D4D4D4]">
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
                <p className="mt-2 font-mono text-[10px] font-semibold text-[#525252] dark:text-[#D4D4D4]">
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
                <p className="mt-2 font-mono text-[10px] font-semibold text-[#525252] dark:text-[#D4D4D4]">
                  Quota / outage backup only · Fast off
                </p>
              </BlueprintCard>
            </div>
          </div>
        </div>

        {/* Desktop (lg+) Bottom Inspector Bar */}
        <div className="mt-4 hidden rounded-2xl border border-[#E4E4E7] bg-[#FAFAFA] p-4 dark:border-[#27272A] dark:bg-[#18181B] lg:block">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={activeNode.id}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: 'easeOut' }}
              className="flex flex-col gap-3.5"
            >
              <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex items-start gap-3">
                  <span
                    className={`flex size-10 shrink-0 items-center justify-center rounded-xl border bg-[#FFFFFF] dark:bg-[#111114] ${activeTone.tileBorder}`}
                  >
                    <NodeIcon icon={activeNode.icon} className={`size-5 ${activeTone.tileIcon}`} />
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-display text-sm font-bold text-[#09090B] dark:text-[#FAFAFA]">
                        {activeNode.role}
                      </span>
                      <span className="rounded-md border border-[#E4E4E7] bg-[#FFFFFF] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#09090B] dark:border-[#27272A] dark:bg-[#111114] dark:text-[#FAFAFA]">
                        {activeNode.harness} · {activeNode.model}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-[#3F3F46] dark:text-[#D4D4D8]">
                      {activeNode.oneLiner}
                    </p>
                  </div>
                </div>

                <span className="inline-flex w-fit shrink-0 items-center rounded-lg border border-[#E4E4E7] bg-[#FFFFFF] px-3 py-1.5 font-mono text-xs font-semibold text-[#09090B] dark:border-[#27272A] dark:bg-[#111114] dark:text-[#FAFAFA]">
                  {activeNode.access}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2 border-t border-[#E4E4E7] pt-3 text-xs dark:border-[#27272A]">
                <span className="font-mono text-[11px] font-bold uppercase text-[#52525B] dark:text-[#A1A1AA]">
                  From:
                </span>
                {activeNode.handoffFrom.map((src) => (
                  <span
                    key={src}
                    className="rounded-md border border-[#E4E4E7] bg-[#FFFFFF] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#3F3F46] dark:border-[#27272A] dark:bg-[#111114] dark:text-[#D4D4D8]"
                  >
                    {src}
                  </span>
                ))}
                <ArrowRight className="size-3.5 text-[#09090B] dark:text-[#FAFAFA]" aria-hidden="true" />
                <span className="font-mono text-[11px] font-bold uppercase text-[#52525B] dark:text-[#A1A1AA]">
                  To:
                </span>
                {activeNode.handoffTo.map((dst) => (
                  <span
                    key={dst}
                    className="rounded-md bg-[#09090B] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-white dark:bg-[#FAFAFA] dark:text-[#09090B]"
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
