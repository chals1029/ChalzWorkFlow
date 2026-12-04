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
      className="arctic-bloom-band-alt border-t border-white/70 py-14 dark:border-white/10 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="glass-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 font-mono text-xs font-semibold text-[#2861FF] dark:text-[#7EE6FF]">
              <FileCode2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Portable Rule Templates</span>
            </span>
            <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-[#0B132B] dark:text-[#F8FAFC] sm:text-4xl">
              Copy Starter Configs
            </h2>
            <p className="mt-1.5 text-sm font-medium text-[#334155] dark:text-[#CBD5E1] sm:text-base">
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
                  ? 'bg-[#2861FF] text-white shadow-sm shadow-[#2861FF]/30'
                  : 'text-[#1E293B] hover:bg-white/80 hover:text-[#0B132B] dark:text-[#CBD5E1] dark:hover:bg-white/12 dark:hover:text-white',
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
                  ? 'bg-[#2861FF] text-white shadow-sm shadow-[#2861FF]/30'
                  : 'text-[#1E293B] hover:bg-white/80 hover:text-[#0B132B] dark:text-[#CBD5E1] dark:hover:bg-white/12 dark:hover:text-white',
              ].join(' ')}
            >
              <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>AGENTS.md</span>
            </button>
          </div>
        </div>

        {/* Code Studio Panel */}
        <div className="glass-panel mt-6 overflow-hidden rounded-[28px] sm:mt-7 sm:rounded-[32px]">
          <div className="flex flex-col gap-3 border-b border-[#2861FF]/12 bg-gradient-to-r from-[#E6FBFF]/65 via-white/85 to-[#F5F0FF]/55 px-4 py-3.5 dark:border-white/12 dark:from-[#2861FF]/16 dark:via-white/5 dark:to-[#C9A6FF]/12 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-sm font-bold text-[#0B132B] dark:text-[#F8FAFC]">
                {template.filename}
              </span>
              <span className="rounded-full border border-white/85 bg-white/90 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#334155] dark:border-white/16 dark:bg-white/10 dark:text-[#E2E8F0]">
                {template.location}
              </span>
              <span className="hidden text-xs font-medium text-[#475569] dark:text-[#94A3B8] sm:inline">
                {template.subtitle}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:flex sm:items-center">
              <button
                type="button"
                onClick={handleCopy}
                className="btn-tactile inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full bg-[#2861FF] px-4 py-1.5 text-xs font-semibold text-white shadow-sm shadow-[#2861FF]/30 hover:bg-[#1E52E6] sm:min-h-[38px]"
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
                className="glass-pill btn-tactile inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold text-[#0B132B] hover:border-[#2861FF]/40 dark:text-[#F8FAFC] dark:hover:border-[#7EE6FF]/45 sm:min-h-[38px]"
              >
                <Download className="h-3.5 w-3.5 text-[#2861FF] dark:text-[#7EE6FF]" aria-hidden="true" />
                <span>Download</span>
              </button>
            </div>
          </div>

          <pre className="arctic-scroll max-h-[460px] overflow-auto bg-white/75 p-4 font-mono text-xs leading-relaxed text-[#0B132B] dark:bg-black/40 dark:text-[#E6FBFF] sm:p-6">
            <code>{template.content}</code>
          </pre>
        </div>
      </div>
    </section>
  );
}
