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
      className="border-t border-[#E4E4E7] bg-[#FAFAFA] py-16 dark:border-[#27272A] dark:bg-[#0D0D10] sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-md border border-[#E4E4E7] bg-[#FFFFFF] px-2.5 py-1 font-mono text-xs font-semibold text-[#09090B] dark:border-[#27272A] dark:bg-[#111114] dark:text-[#FAFAFA]">
              <FileCode2 className="size-3.5 text-[#0284C7] dark:text-[#38BDF8]" aria-hidden="true" />
              <span>Portable Rule Templates</span>
            </span>
            <h2 className="text-balance mt-3 font-display text-3xl font-bold tracking-tight text-[#09090B] dark:text-[#FAFAFA] sm:text-4xl">
              Copy Starter Configs
            </h2>
            <p className="text-pretty mt-2 max-w-2xl text-sm leading-relaxed text-[#3F3F46] dark:text-[#D4D4D8] sm:text-base">
              Drop clean global or project rules directly into your workspace.
            </p>
          </div>

          <div
            className="inline-flex w-fit items-center gap-1 rounded-xl border border-[#E4E4E7] bg-[#FFFFFF] p-1 dark:border-[#27272A] dark:bg-[#111114]"
            role="tablist"
            aria-label="Starter configuration files"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'gemini'}
              onClick={() => handleTabChange('gemini')}
              className={[
                'inline-flex min-h-[38px] items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150',
                activeTab === 'gemini'
                  ? 'bg-[#09090B] text-white dark:bg-[#FAFAFA] dark:text-[#09090B]'
                  : 'text-[#3F3F46] hover:bg-[#F4F4F5] hover:text-[#09090B] dark:text-[#D4D4D8] dark:hover:bg-[#18181B] dark:hover:text-[#FAFAFA]',
              ].join(' ')}
            >
              <Globe className="size-3.5" aria-hidden="true" />
              <span>GEMINI.md</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'agents'}
              onClick={() => handleTabChange('agents')}
              className={[
                'inline-flex min-h-[38px] items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150',
                activeTab === 'agents'
                  ? 'bg-[#09090B] text-white dark:bg-[#FAFAFA] dark:text-[#09090B]'
                  : 'text-[#3F3F46] hover:bg-[#F4F4F5] hover:text-[#09090B] dark:text-[#D4D4D8] dark:hover:bg-[#18181B] dark:hover:text-[#FAFAFA]',
              ].join(' ')}
            >
              <FolderGit2 className="size-3.5" aria-hidden="true" />
              <span>AGENTS.md</span>
            </button>
          </div>
        </div>

        {/* Clean Flat Code Panel */}
        <div className="mt-7 overflow-hidden rounded-2xl border border-[#E4E4E7] bg-[#FFFFFF] dark:border-[#27272A] dark:bg-[#111114]">
          <div className="flex flex-col gap-3 border-b border-[#E4E4E7] bg-[#FAFAFA] px-4 py-3.5 dark:border-[#27272A] dark:bg-[#18181B] sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-sm font-bold text-[#09090B] dark:text-[#FAFAFA]">
                {template.filename}
              </span>
              <span className="rounded-md border border-[#E4E4E7] bg-[#FFFFFF] px-2 py-0.5 font-mono text-[11px] font-medium text-[#3F3F46] dark:border-[#27272A] dark:bg-[#111114] dark:text-[#D4D4D8]">
                {template.location}
              </span>
              <span className="hidden text-xs text-[#52525B] dark:text-[#A1A1AA] sm:inline">
                {template.subtitle}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:flex sm:items-center">
              <button
                type="button"
                onClick={handleCopy}
                className="btn-tactile inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg bg-[#09090B] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#27272A] dark:bg-[#FAFAFA] dark:text-[#09090B] dark:hover:bg-[#E4E4E7]"
              >
                {copyStatus === 'copied' ? (
                  <>
                    <Check className="size-3.5" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : copyStatus === 'failed' ? (
                  <>
                    <Copy className="size-3.5" aria-hidden="true" />
                    <span>Copy unavailable</span>
                  </>
                ) : (
                  <>
                    <Copy className="size-3.5" aria-hidden="true" />
                    <span>Copy {template.filename}</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleDownload}
                className="btn-tactile inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg border border-[#E4E4E7] bg-[#FFFFFF] px-4 py-1.5 text-xs font-semibold text-[#09090B] hover:border-[#A1A1AA] dark:border-[#27272A] dark:bg-[#111114] dark:text-[#FAFAFA]"
              >
                <Download className="size-3.5" aria-hidden="true" />
                <span>Download</span>
              </button>
            </div>
          </div>

          <pre className="mono-scroll max-h-[460px] overflow-auto bg-[#FFFFFF] p-4 font-mono text-xs leading-relaxed text-[#09090B] dark:bg-[#09090B] dark:text-[#FAFAFA] sm:p-6">
            <code>{template.content}</code>
          </pre>
        </div>
      </div>
    </section>
  );
}
