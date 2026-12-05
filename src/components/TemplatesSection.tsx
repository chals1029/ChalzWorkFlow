import { useEffect, useRef, useState } from 'react';
import { Check, Copy, Download, FileCode2, FolderGit2, Globe } from 'lucide-react';
import { STARTER_TEMPLATES } from '../data/workflowData';
import { copyTextStrict, downloadTextFile } from '../utils/clipboard';

type TemplateKey = 'gemini' | 'agents';

export function TemplatesSection() {
  const [activeTab, setActiveTab] = useState<TemplateKey>('gemini');
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
  const timerRef = useRef<number | null>(null);
  const copyReqRef = useRef(0);

  const template = STARTER_TEMPLATES[activeTab];

  useEffect(() => {
    return () => {
      copyReqRef.current += 1;
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  function clearCopyTimer() {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }

  function handleTabChange(next: TemplateKey) {
    copyReqRef.current += 1;
    clearCopyTimer();
    setActiveTab(next);
    setCopyStatus('idle');
  }

  async function handleCopy() {
    const reqId = ++copyReqRef.current;
    clearCopyTimer();
    setCopyStatus('idle');
    const ok = await copyTextStrict(template.content);
    if (reqId !== copyReqRef.current) return;
    setCopyStatus(ok ? 'copied' : 'failed');
    timerRef.current = window.setTimeout(() => {
      if (reqId !== copyReqRef.current) return;
      setCopyStatus('idle');
      timerRef.current = null;
    }, 2000);
  }

  function handleDownload() {
    downloadTextFile(template.filename, template.content);
  }

  return (
    <section
      id="templates"
      className="mono-band-alt border-t border-black/8 py-14 dark:border-white/10 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="glass-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 font-mono text-xs font-semibold text-[#09090B] dark:text-white">
              <FileCode2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Portable Rule Templates</span>
            </span>
            <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-[#09090B] dark:text-white sm:text-4xl">
              Copy Starter Configs
            </h2>
            <p className="mt-1.5 text-sm font-medium text-[#52525B] dark:text-[#D4D4D8] sm:text-base">
              Drop clean global or per-repo rules straight into your workspace.
            </p>
          </div>

          <div
            className="glass-pill inline-flex w-fit items-center gap-1.5 rounded-full p-1.5"
            role="tablist"
            aria-label="Starter configuration files"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'gemini'}
              onClick={() => handleTabChange('gemini')}
              className={[
                'inline-flex min-h-[40px] items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors duration-150',
                activeTab === 'gemini'
                  ? 'bg-[#09090B] text-white shadow-sm dark:bg-white dark:text-[#050506]'
                  : 'text-[#27272A] hover:bg-black/6 hover:text-[#09090B] dark:text-[#D4D4D8] dark:hover:bg-white/12 dark:hover:text-white',
              ].join(' ')}
            >
              <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              <span>GEMINI.md</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'agents'}
              onClick={() => handleTabChange('agents')}
              className={[
                'inline-flex min-h-[40px] items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors duration-150',
                activeTab === 'agents'
                  ? 'bg-[#09090B] text-white shadow-sm dark:bg-white dark:text-[#050506]'
                  : 'text-[#27272A] hover:bg-black/6 hover:text-[#09090B] dark:text-[#D4D4D8] dark:hover:bg-white/12 dark:hover:text-white',
              ].join(' ')}
            >
              <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>AGENTS.md</span>
            </button>
          </div>
        </div>

        {/* Code Studio Panel */}
        <div className="glass-panel mt-6 overflow-hidden rounded-[28px] sm:mt-7 sm:rounded-[32px]">
          <div className="flex flex-col gap-3 border-b border-black/10 bg-white/85 px-4 py-3.5 dark:border-white/12 dark:bg-white/[0.04] sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-sm font-bold text-[#09090B] dark:text-white">
                {template.filename}
              </span>
              <span className="rounded-full border border-black/12 bg-[#F4F4F5] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#27272A] dark:border-white/16 dark:bg-white/10 dark:text-[#E4E4E7]">
                {template.location}
              </span>
              <span className="hidden text-xs font-medium text-[#52525B] dark:text-[#A1A1AA] sm:inline">
                {template.subtitle}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:flex sm:items-center">
              <button
                type="button"
                onClick={handleCopy}
                className="btn-tactile inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full bg-[#09090B] px-4 py-1.5 text-xs font-semibold text-white shadow-sm shadow-black/20 hover:bg-[#27272A] dark:bg-white dark:text-[#050506] dark:shadow-white/15 dark:hover:bg-[#E4E4E7] sm:min-h-[38px]"
              >
                {copyStatus === 'copied' ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : copyStatus === 'failed' ? (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy unavailable</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy {template.filename}</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleDownload}
                className="glass-pill btn-tactile inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold text-[#09090B] hover:border-black/30 dark:text-white dark:hover:border-white/45 sm:min-h-[38px]"
              >
                <Download className="h-3.5 w-3.5 text-[#09090B] dark:text-white" aria-hidden="true" />
                <span>Download</span>
              </button>
            </div>
          </div>

          <pre className="mono-scroll max-h-[460px] overflow-auto bg-white/75 p-4 font-mono text-xs leading-relaxed text-[#09090B] dark:bg-black/45 dark:text-[#FAFAFA] sm:p-6">
            <code>{template.content}</code>
          </pre>
        </div>
      </div>
    </section>
  );
}
