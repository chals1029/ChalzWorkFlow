import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Bug,
  Check,
  Code2,
  Copy,
  Download,
  Film,
  FlaskConical,
  FolderOpen,
  Layers,
  Palette,
  Smartphone,
  Sparkles,
  X,
} from 'lucide-react';
import type { FullSkillRecord } from '../data/realSkillsRaw';
import { SKILL_CATEGORIES, TONE_STYLES } from '../data/workflowData';
import { copyTextStrict, downloadTextFile } from '../utils/clipboard';
import { MarkdownView } from './MarkdownView';

function CategoryGlyph({
  icon,
  className,
}: {
  icon: (typeof SKILL_CATEGORIES)[number]['icon'];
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

interface SkillDocModalProps {
  skill: FullSkillRecord | null;
  onClose: () => void;
}

export function SkillDocModal({ skill, onClose }: SkillDocModalProps) {
  const [docCopyStatus, setDocCopyStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
  const [pathCopyStatus, setPathCopyStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
  const docTimerRef = useRef<number | null>(null);
  const pathTimerRef = useRef<number | null>(null);
  const docReqRef = useRef(0);
  const pathReqRef = useRef(0);
  const dialogPanelRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    docReqRef.current += 1;
    pathReqRef.current += 1;
    if (docTimerRef.current !== null) window.clearTimeout(docTimerRef.current);
    if (pathTimerRef.current !== null) window.clearTimeout(pathTimerRef.current);
    docTimerRef.current = null;
    pathTimerRef.current = null;
    setDocCopyStatus('idle');
    setPathCopyStatus('idle');
    return () => {
      docReqRef.current += 1;
      pathReqRef.current += 1;
      if (docTimerRef.current !== null) window.clearTimeout(docTimerRef.current);
      if (pathTimerRef.current !== null) window.clearTimeout(pathTimerRef.current);
    };
  }, [skill?.slug]);

  useEffect(() => {
    if (!skill) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (event.key === 'Tab') {
        const panel = dialogPanelRef.current;
        if (!panel) return;
        const focusables = Array.from(
          panel.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        ).filter((el) => el.offsetParent !== null);
        if (focusables.length === 0) {
          event.preventDefault();
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const activeEl = document.activeElement as HTMLElement | null;
        if (event.shiftKey) {
          if (!activeEl || activeEl === first || !panel.contains(activeEl)) {
            event.preventDefault();
            last.focus();
          }
        } else if (!activeEl || activeEl === last || !panel.contains(activeEl)) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus?.();
    };
  }, [skill, onClose]);

  async function handleCopyMarkdown() {
    if (!skill) return;
    const reqId = ++docReqRef.current;
    if (docTimerRef.current !== null) window.clearTimeout(docTimerRef.current);
    setDocCopyStatus('idle');
    const ok = await copyTextStrict(skill.markdown);
    if (reqId !== docReqRef.current) return;
    setDocCopyStatus(ok ? 'copied' : 'failed');
    docTimerRef.current = window.setTimeout(() => {
      if (reqId !== docReqRef.current) return;
      setDocCopyStatus('idle');
      docTimerRef.current = null;
    }, 2000);
  }

  async function handleCopyPath() {
    if (!skill) return;
    const reqId = ++pathReqRef.current;
    if (pathTimerRef.current !== null) window.clearTimeout(pathTimerRef.current);
    setPathCopyStatus('idle');
    const ok = await copyTextStrict(skill.installPath);
    if (reqId !== pathReqRef.current) return;
    setPathCopyStatus(ok ? 'copied' : 'failed');
    pathTimerRef.current = window.setTimeout(() => {
      if (reqId !== pathReqRef.current) return;
      setPathCopyStatus('idle');
      pathTimerRef.current = null;
    }, 1800);
  }

  function handleDownload() {
    if (!skill) return;
    downloadTextFile(`${skill.slug}-SKILL.md`, skill.markdown);
  }

  const categoryMeta = skill
    ? SKILL_CATEGORIES.find((cat) => cat.id === skill.category) ?? SKILL_CATEGORIES[0]
    : SKILL_CATEGORIES[0];
  const tone = TONE_STYLES[categoryMeta.tone];

  return (
    <AnimatePresence>
      {skill ? (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="skill-modal-title"
        >
          {/* Frosted backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
            onClick={onClose}
            className="fixed inset-0 bg-black/35 backdrop-blur-md dark:bg-black/74"
            aria-hidden="true"
          />

          {/* Mobile frosted bottom sheet (<sm) / Desktop centered frosted modal (sm+) */}
          <motion.div
            ref={dialogPanelRef}
            initial={{ opacity: 0, scale: 0.97, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 16 }}
            transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
            className="glass-sheet relative z-10 flex max-h-[90dvh] w-full max-w-4xl flex-col overflow-hidden rounded-t-[28px] sm:max-h-[88dvh] sm:rounded-[32px]"
          >
            {/* Top specular hairline */}
            <div
              className="h-px w-full bg-gradient-to-r from-transparent via-black/30 to-transparent dark:via-white/55"
              aria-hidden="true"
            />

            {/* Native sheet handle pill on mobile */}
            <div
              className="flex justify-center bg-white/85 pt-2.5 dark:bg-white/[0.04] sm:hidden"
              aria-hidden="true"
            >
              <span className="h-1.5 w-11 rounded-full bg-black/20 dark:bg-white/25" />
            </div>

            {/* Header */}
            <div className="border-b border-black/10 bg-white/85 px-4 py-3.5 dark:border-white/12 dark:bg-white/[0.04] sm:px-6 sm:py-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <span
                    className={`glass-orb flex h-11 w-11 shrink-0 items-center justify-center rounded-full border ${tone.tileBg} ${tone.tileBorder}`}
                  >
                    <CategoryGlyph icon={categoryMeta.icon} className={`h-5 w-5 ${tone.tileIcon}`} />
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2
                        id="skill-modal-title"
                        className="truncate font-mono text-base font-bold text-[#0A0A0A] dark:text-white sm:text-xl"
                      >
                        {skill.slug}
                      </h2>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${tone.pillBg} ${tone.pillBorder} ${tone.pillText}`}
                      >
                        {categoryMeta.label}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs font-medium text-[#525252] dark:text-[#D4D4D4]">
                      Full sanitized SKILL.md instruction file
                    </p>
                  </div>
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close skill viewer"
                  className="glass-pill btn-tactile inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[#0A0A0A] hover:border-black/30 dark:text-white dark:hover:border-white/45"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              {/* Install Path + Primary Thumb-Friendly Actions */}
              <div className="mt-3.5 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 items-center gap-2 rounded-full border border-black/12 bg-[#F5F5F5]/90 px-3.5 py-1.5 shadow-2xs dark:border-white/16 dark:bg-white/8">
                  <FolderOpen
                    className="h-4 w-4 shrink-0 text-[#0A0A0A] dark:text-white"
                    aria-hidden="true"
                  />
                  <code className="truncate font-mono text-xs font-medium text-[#0A0A0A] dark:text-[#FAFAFA]">
                    {skill.installPath}
                  </code>
                  <button
                    type="button"
                    onClick={handleCopyPath}
                    className="btn-tactile ml-auto inline-flex min-h-[30px] shrink-0 items-center gap-1 rounded-full bg-[#0A0A0A] px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-[#262626] dark:bg-white/16 dark:text-white dark:hover:bg-white/24"
                  >
                    {pathCopyStatus === 'copied' ? (
                      <>
                        <Check className="h-3 w-3" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : pathCopyStatus === 'failed' ? (
                      <>
                        <Copy className="h-3 w-3" aria-hidden="true" />
                        <span>Unavailable</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" aria-hidden="true" />
                        <span>Copy Path</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="grid shrink-0 grid-cols-2 gap-2 sm:flex sm:items-center">
                  <button
                    type="button"
                    onClick={handleCopyMarkdown}
                    className="btn-tactile inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-[#0A0A0A] px-4 py-2 text-xs font-semibold text-white shadow-md shadow-black/20 hover:bg-[#262626] dark:bg-white dark:text-[#050505] dark:shadow-white/15 dark:hover:bg-[#E5E5E5] sm:min-h-[40px]"
                  >
                    {docCopyStatus === 'copied' ? (
                      <>
                        <Check className="h-4 w-4" aria-hidden="true" />
                        <span>Copied SKILL.md</span>
                      </>
                    ) : docCopyStatus === 'failed' ? (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>Copy unavailable</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>Copy Full SKILL.md</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleDownload}
                    className="glass-pill btn-tactile inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-[#0A0A0A] hover:border-black/30 dark:text-white dark:hover:border-white/45 sm:min-h-[40px]"
                  >
                    <Download className="h-4 w-4 text-[#0A0A0A] dark:text-white" aria-hidden="true" />
                    <span>Download</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Rendered Markdown Body with safe-area bottom inset */}
            <div className="mono-scroll safe-bottom flex-1 overflow-y-auto px-4 pt-5 sm:px-6">
              <MarkdownView markdown={skill.markdown} />
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
