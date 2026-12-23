import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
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
  const shouldReduceMotion = useReducedMotion();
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
          {/* Solid dimmed backdrop (zero backdrop-blur) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.16, ease: 'easeOut' }}
            onClick={onClose}
            className="fixed inset-0 bg-black/55 dark:bg-black/75"
            aria-hidden="true"
          />

          {/* Solid High-Contrast Modal Panel */}
          <motion.div
            ref={dialogPanelRef}
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.98, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98, y: 10 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.18, ease: 'easeOut' }}
            className="relative z-10 flex max-h-[90dvh] w-full max-w-4xl flex-col overflow-hidden rounded-t-2xl border border-[#E4E4E7] bg-[#FFFFFF] shadow-xl dark:border-[#27272A] dark:bg-[#111114] sm:max-h-[88dvh] sm:rounded-2xl"
          >
            <div className="border-b border-[#E4E4E7] bg-[#FAFAFA] px-4 py-4 dark:border-[#27272A] dark:bg-[#18181B] sm:px-6">
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <span
                    className={`flex size-10 shrink-0 items-center justify-center rounded-xl border ${tone.tileBg} ${tone.tileBorder}`}
                  >
                    <CategoryGlyph icon={categoryMeta.icon} className={`size-5 ${tone.tileIcon}`} />
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2
                        id="skill-modal-title"
                        className="truncate font-mono text-base font-bold text-[#09090B] dark:text-[#FAFAFA] sm:text-xl"
                      >
                        {skill.slug}
                      </h2>
                      <span className="rounded-md border border-[#E4E4E7] bg-[#FFFFFF] px-2 py-0.5 text-[11px] font-semibold text-[#3F3F46] dark:border-[#27272A] dark:bg-[#111114] dark:text-[#D4D4D8]">
                        {categoryMeta.label}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-[#52525B] dark:text-[#A1A1AA]">
                      Full sanitized SKILL.md instruction file
                    </p>
                  </div>
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close skill viewer"
                  className="btn-tactile inline-flex size-10 shrink-0 items-center justify-center rounded-lg border border-[#E4E4E7] bg-[#FFFFFF] text-[#09090B] hover:border-[#A1A1AA] dark:border-[#27272A] dark:bg-[#111114] dark:text-[#FAFAFA]"
                >
                  <X className="size-5" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 items-center gap-2 rounded-lg border border-[#E4E4E7] bg-[#FFFFFF] px-3 py-1.5 dark:border-[#27272A] dark:bg-[#111114]">
                  <FolderOpen
                    className="size-4 shrink-0 text-[#09090B] dark:text-[#FAFAFA]"
                    aria-hidden="true"
                  />
                  <code className="truncate font-mono text-xs text-[#09090B] dark:text-[#FAFAFA]">
                    {skill.installPath}
                  </code>
                  <button
                    type="button"
                    onClick={handleCopyPath}
                    className="btn-tactile ml-auto inline-flex min-h-[28px] shrink-0 items-center gap-1 rounded-md bg-[#09090B] px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-[#27272A] dark:bg-[#FAFAFA] dark:text-[#09090B]"
                  >
                    {pathCopyStatus === 'copied' ? (
                      <>
                        <Check className="size-3" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : pathCopyStatus === 'failed' ? (
                      <>
                        <Copy className="size-3" aria-hidden="true" />
                        <span>Unavailable</span>
                      </>
                    ) : (
                      <>
                        <Copy className="size-3" aria-hidden="true" />
                        <span>Copy Path</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="grid shrink-0 grid-cols-2 gap-2 sm:flex sm:items-center">
                  <button
                    type="button"
                    onClick={handleCopyMarkdown}
                    className="btn-tactile inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg bg-[#09090B] px-4 py-2 text-xs font-semibold text-white hover:bg-[#27272A] dark:bg-[#FAFAFA] dark:text-[#09090B] dark:hover:bg-[#E4E4E7]"
                  >
                    {docCopyStatus === 'copied' ? (
                      <>
                        <Check className="size-4" aria-hidden="true" />
                        <span>Copied SKILL.md</span>
                      </>
                    ) : docCopyStatus === 'failed' ? (
                      <>
                        <Copy className="size-4" aria-hidden="true" />
                        <span>Copy unavailable</span>
                      </>
                    ) : (
                      <>
                        <Copy className="size-4" aria-hidden="true" />
                        <span>Copy SKILL.md</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleDownload}
                    className="btn-tactile inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-[#E4E4E7] bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#09090B] hover:border-[#A1A1AA] dark:border-[#27272A] dark:bg-[#111114] dark:text-[#FAFAFA]"
                  >
                    <Download className="size-4" aria-hidden="true" />
                    <span>Download</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="mono-scroll safe-bottom flex-1 overflow-y-auto bg-[#FFFFFF] px-4 pt-5 dark:bg-[#111114] sm:px-6">
              <MarkdownView markdown={skill.markdown} />
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
