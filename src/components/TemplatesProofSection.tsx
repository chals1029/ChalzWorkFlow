import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  FileCode2,
  GitFork,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { PROOF_PROJECT, RULE_TEMPLATES } from '../data/workflowData';

export function TemplatesProofSection() {
  const [activeTab, setActiveTab] = useState<'gemini' | 'agents'>('gemini');
  const [copiedId, setCopiedId] = useState<'gemini' | 'agents' | null>(null);
  const [copyError, setCopyError] = useState(false);

  const activeTemplate =
    RULE_TEMPLATES.find((tpl) => tpl.id === activeTab) ?? RULE_TEMPLATES[0];

  useEffect(() => {
    if (!copiedId && !copyError) return;
    const timer = window.setTimeout(() => {
      setCopiedId(null);
      setCopyError(false);
    }, 1800);
    return () => window.clearTimeout(timer);
  }, [copiedId, copyError]);

  const handleCopy = async () => {
    setCopiedId(null);
    setCopyError(false);
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(activeTemplate.content);
        setCopiedId(activeTemplate.id);
        return;
      }
    } catch {
      // Fall through to legacy execCommand fallback below.
    }
    const textarea = document.createElement('textarea');
    try {
      textarea.value = activeTemplate.content;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand('copy');
      if (ok) {
        setCopiedId(activeTemplate.id);
      } else {
        setCopyError(true);
      }
    } catch {
      setCopyError(true);
    } finally {
      textarea.remove();
    }
  };

  const isCopied = copiedId === activeTemplate.id;

  return (
    <section
      id="templates"
      aria-labelledby="templates-heading"
      className="py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl">
          <div className="font-mono text-xs font-medium uppercase tracking-widest text-[#36D9C6]">
            05 · Starter Rule Templates &amp; Shipped Proof
          </div>
          <h2
            id="templates-heading"
            className="mt-2 font-display text-2xl font-bold tracking-tight text-[#D7F9EE] sm:text-3xl"
          >
            Copy Sanitized Operating Rules &amp; Inspect the OxiDIR Release Audit
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#B6DCD2]">
            Drop <code className="rounded bg-[#0A3960] px-1.5 py-0.5 font-mono text-xs text-[#36D9C6]">GEMINI.md</code>{' '}
            and{' '}
            <code className="rounded bg-[#0A3960] px-1.5 py-0.5 font-mono text-xs text-[#36D9C6]">AGENTS.md</code>{' '}
            into any repo—both use portable paths with zero machine-specific identifiers.
          </p>
        </div>

        {/* Tabbed Rule Template Viewer */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-[#0D7F7B]/45 bg-[#041B30]/95">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#0D7F7B]/35 bg-[#062A4A]/75 px-4 py-3 sm:px-5">
            <div role="tablist" aria-label="Rule templates" className="flex items-center gap-2">
              {RULE_TEMPLATES.map((tpl) => {
                const selected = tpl.id === activeTab;
                return (
                  <button
                    key={tpl.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveTab(tpl.id)}
                    className={`tactile-btn inline-flex min-h-[38px] items-center gap-2 rounded-lg border px-3.5 py-1.5 font-mono text-xs font-semibold ${
                      selected
                        ? 'border-[#36D9C6] bg-[#36D9C6] text-[#031526]'
                        : 'border-[#0D7F7B]/45 bg-[#041B30] text-[#B6DCD2] hover:border-[#36D9C6]/60 hover:text-[#D7F9EE]'
                    }`}
                  >
                    <FileCode2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{tpl.filename}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3">
              <span className="hidden font-mono text-xs text-[#82B5B0] sm:inline">
                {activeTemplate.location}
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className={`tactile-btn inline-flex min-h-[38px] items-center gap-2 rounded-lg border px-3.5 py-1.5 font-mono text-xs font-semibold ${
                  isCopied
                    ? 'border-[#36D9C6] bg-[#36D9C6]/15 text-[#36D9C6]'
                    : copyError
                      ? 'border-[#F87171]/60 bg-[#F87171]/10 text-[#F87171]'
                      : 'border-[#0D7F7B]/60 bg-[#072E50] text-[#D7F9EE] hover:border-[#36D9C6]'
                }`}
              >
                {isCopied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#36D9C6]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : copyError ? (
                  <span>Copy unavailable</span>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[#36D9C6]" aria-hidden="true" />
                    <span>Copy Template</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="border-b border-[#0D7F7B]/25 bg-[#031526]/70 px-5 py-2 font-mono text-xs text-[#82B5B0]">
            {activeTemplate.subtitle}
          </div>

          <pre className="max-h-[380px] overflow-auto p-5 font-mono text-xs leading-relaxed text-[#D7F9EE] sm:p-6">
            <code>{activeTemplate.content}</code>
          </pre>
        </div>

        {/* OxiDIR Shipped Proof Card + 4-Item Release Gatekeeper Checklist */}
        <div className="mt-8 grid grid-cols-1 gap-6 rounded-2xl border border-[#36D9C6]/35 bg-[#072E50] p-6 lg:grid-cols-12 lg:p-8">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#36D9C6]/45 bg-[#36D9C6]/12 px-3 py-1 font-mono text-xs font-semibold text-[#36D9C6]">
                <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Verified Production Proof · {PROOF_PROJECT.name}</span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold text-[#D7F9EE]">
                {PROOF_PROJECT.tagline}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#B6DCD2] sm:text-base">
                {PROOF_PROJECT.summary}
              </p>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {PROOF_PROJECT.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-[#0D7F7B]/40 bg-[#041B30]/85 px-4 py-3"
                  >
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[#82B5B0]">
                      {metric.label}
                    </div>
                    <div className="mt-1 font-mono text-sm font-semibold text-[#D7F9EE]">
                      {metric.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={PROOF_PROJECT.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="tactile-btn inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#36D9C6] px-4 py-2.5 text-sm font-semibold text-[#031526] hover:bg-[#5ce5d5]"
              >
                <span>Open OxiDIR Live</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={PROOF_PROJECT.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="tactile-btn inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#0D7F7B]/65 bg-[#041B30] px-4 py-2.5 text-sm font-semibold text-[#D7F9EE] hover:border-[#36D9C6]"
              >
                <GitFork className="h-4 w-4 text-[#36D9C6]" aria-hidden="true" />
                <span>Inspect GitHub Repo</span>
              </a>
            </div>
          </div>

          <div className="rounded-xl border border-[#0D7F7B]/40 bg-[#041B30]/90 p-5 lg:col-span-6">
            <div className="flex items-center justify-between gap-2 border-b border-[#0D7F7B]/35 pb-3">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#36D9C6]" aria-hidden="true" />
                <span className="font-display text-base font-bold text-[#D7F9EE]">
                  Release Gatekeeper Checklist
                </span>
              </div>
              <span className="rounded-md border border-[#36D9C6]/50 bg-[#36D9C6]/12 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#36D9C6]">
                PASS · READ-ONLY
              </span>
            </div>

            <div className="mt-4 space-y-3">
              {PROOF_PROJECT.gatekeeperChecks.map((check) => (
                <div
                  key={check.label}
                  className="flex items-start gap-3 rounded-xl border border-[#0D7F7B]/30 bg-[#072E50]/70 p-3.5"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#36D9C6]"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="font-display text-sm font-semibold text-[#D7F9EE]">
                      {check.label}
                    </div>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#B6DCD2]">
                      {check.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
