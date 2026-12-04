import { Fragment, useState } from 'react';
import { BookOpen, FileText, FolderOpen, LockKeyhole, Sparkles } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { VAULT_FILES, type VaultFile } from '../data/workflowData';

const DECISION_STATUS_STYLE: Record<
  NonNullable<VaultFile['decisionTag']>,
  string
> = {
  'Fixed by Chalz': 'border-[#36D9C6]/55 bg-[#36D9C6]/12 text-[#36D9C6]',
  Delegated: 'border-[#7DD3FC]/55 bg-[#7DD3FC]/12 text-[#7DD3FC]',
  Unresolved: 'border-[#F4C97A]/55 bg-[#F4C97A]/12 text-[#F4C97A]',
};

function renderMarkdownLine(line: string, lineIndex: number) {
  if (line === '') {
    return <div key={lineIndex} className="h-3" aria-hidden="true" />;
  }

  const isHeading = line.startsWith('# ') || line.startsWith('## ');
  const tokens = line.split(/(\[\[[^\]]+\]\]|#[a-zA-Z0-9_-]+|`[^`]+`)/g);

  return (
    <div
      key={lineIndex}
      className={
        line.startsWith('# ')
          ? 'font-display text-lg font-bold text-[#D7F9EE]'
          : line.startsWith('## ')
            ? 'mt-2 font-display text-sm font-bold uppercase tracking-wide text-[#36D9C6]'
            : 'font-mono text-xs leading-relaxed text-[#B6DCD2] sm:text-[13px]'
      }
    >
      {tokens.map((token, idx) => {
        if (!token) return null;
        if (token.startsWith('[[') && token.endsWith(']]')) {
          return (
            <span
              key={idx}
              className="rounded bg-[#36D9C6]/12 px-1 py-0.5 font-mono font-medium text-[#36D9C6]"
            >
              {token}
            </span>
          );
        }
        if (token.startsWith('#') && token.length > 1 && !isHeading) {
          return (
            <span
              key={idx}
              className="mx-0.5 inline-block rounded-full border border-[#0D7F7B]/55 bg-[#0A3960] px-2 py-0.5 font-mono text-[11px] text-[#7DD3FC]"
            >
              {token}
            </span>
          );
        }
        if (token.startsWith('`') && token.endsWith('`')) {
          return (
            <code
              key={idx}
              className="rounded bg-[#041B30] px-1.5 py-0.5 font-mono text-[#D7F9EE]"
            >
              {token.slice(1, -1)}
            </code>
          );
        }
        if (token.includes('[Fixed by Chalz]')) {
          const parts = token.split('[Fixed by Chalz]');
          return (
            <Fragment key={idx}>
              {parts[0]}
              <span className="rounded border border-[#36D9C6]/50 bg-[#36D9C6]/12 px-1.5 py-0.5 text-[11px] text-[#36D9C6]">
                Fixed by Chalz
              </span>
              {parts[1]}
            </Fragment>
          );
        }
        if (token.includes('[Delegated]')) {
          const parts = token.split('[Delegated]');
          return (
            <Fragment key={idx}>
              {parts[0]}
              <span className="rounded border border-[#7DD3FC]/50 bg-[#7DD3FC]/12 px-1.5 py-0.5 text-[11px] text-[#7DD3FC]">
                Delegated
              </span>
              {parts[1]}
            </Fragment>
          );
        }
        if (token.includes('[Unresolved]')) {
          const parts = token.split('[Unresolved]');
          return (
            <Fragment key={idx}>
              {parts[0]}
              <span className="rounded border border-[#F4C97A]/50 bg-[#F4C97A]/12 px-1.5 py-0.5 text-[11px] text-[#F4C97A]">
                Unresolved
              </span>
              {parts[1]}
            </Fragment>
          );
        }
        return <Fragment key={idx}>{token}</Fragment>;
      })}
    </div>
  );
}

export function VaultSection() {
  const [selectedId, setSelectedId] = useState<string>(VAULT_FILES[0].id);
  const activeFile =
    VAULT_FILES.find((file) => file.id === selectedId) ?? VAULT_FILES[0];

  return (
    <section
      id="vault"
      aria-labelledby="vault-heading"
      className="border-b border-[#0D7F7B]/25 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="font-mono text-xs font-medium uppercase tracking-widest text-[#36D9C6]">
              04 · Persistent Obsidian Vault Memory
            </div>
            <h2
              id="vault-heading"
              className="mt-2 font-display text-2xl font-bold tracking-tight text-[#D7F9EE] sm:text-3xl"
            >
              Read at Session Start. Written Async by Dedicated Archivist.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#B6DCD2]">
              Every project lives under{' '}
              <code className="rounded bg-[#0A3960] px-1.5 py-0.5 font-mono text-xs text-[#36D9C6]">
                ~/Vault/Projects/&lt;ProjectName&gt;/
              </code>{' '}
              with cross-linked notes, explicit decision ownership tags, and a strict zero-secrets
              guarantee.
            </p>
          </div>

          {/* 3 Decision Status Legend Pills */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-[#36D9C6]/50 bg-[#36D9C6]/12 px-3 py-1 font-mono text-xs font-medium text-[#36D9C6]">
              Fixed by Chalz
            </span>
            <span className="rounded-full border border-[#7DD3FC]/50 bg-[#7DD3FC]/12 px-3 py-1 font-mono text-xs font-medium text-[#7DD3FC]">
              Delegated
            </span>
            <span className="rounded-full border border-[#F4C97A]/50 bg-[#F4C97A]/12 px-3 py-1 font-mono text-xs font-medium text-[#F4C97A]">
              Unresolved
            </span>
          </div>
        </div>

        {/* Left 4 cols File Tree + Right 8 cols Markdown Previewer */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="flex flex-col justify-between rounded-2xl border border-[#0D7F7B]/45 bg-[#041B30]/90 p-4 lg:col-span-4">
            <div>
              <div className="flex items-center gap-2 border-b border-[#0D7F7B]/35 pb-3 font-mono text-xs font-semibold text-[#D7F9EE]">
                <FolderOpen className="h-4 w-4 text-[#36D9C6]" aria-hidden="true" />
                <span>~/Vault/</span>
              </div>

              <div role="tablist" aria-label="Vault markdown files" className="mt-3 space-y-1.5">
                {VAULT_FILES.map((file) => {
                  const isSelected = file.id === selectedId;
                  const isNested = file.path.includes('/Projects/');
                  return (
                    <button
                      key={file.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setSelectedId(file.id)}
                      className={`tactile-btn flex w-full min-h-[44px] items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left ${
                        isNested ? 'pl-5' : ''
                      } ${
                        isSelected
                          ? 'border-[#36D9C6] bg-[#0A3960] text-[#D7F9EE]'
                          : 'border-transparent bg-[#072E50]/55 text-[#B6DCD2] hover:border-[#0D7F7B]/50 hover:text-[#D7F9EE]'
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-2">
                        <FileText
                          className={`h-4 w-4 shrink-0 ${
                            isSelected ? 'text-[#36D9C6]' : 'text-[#82B5B0]'
                          }`}
                          aria-hidden="true"
                        />
                        <span className="truncate font-mono text-xs font-medium">
                          {isNested ? `Projects/OxiDIR/${file.filename}` : file.filename}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Vault Safety Lock Strip */}
            <div className="mt-5 rounded-xl border border-[#F4C97A]/35 bg-[#031526]/85 p-3.5">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[#F4C97A]">
                <LockKeyhole className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Vault Safety Lock</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#B6DCD2]">
                Dedicated Archivist never writes API keys, OAuth secrets, passwords, or private
                tokens into any note under <code className="font-mono text-[#D7F9EE]">~/Vault</code>.
              </p>
            </div>
          </div>

          {/* Right 8 cols: Crossfading Markdown Previewer */}
          <div className="overflow-hidden rounded-2xl border border-[#0D7F7B]/45 bg-[#072E50] lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#0D7F7B]/35 bg-[#041B30]/80 px-5 py-3.5">
              <div className="flex items-center gap-2 font-mono text-xs text-[#D7F9EE]">
                <BookOpen className="h-4 w-4 text-[#36D9C6]" aria-hidden="true" />
                <span>{activeFile.path}</span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-md border border-[#0D7F7B]/50 bg-[#072E50] px-2.5 py-1 font-mono text-[11px] text-[#36D9C6]">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  {activeFile.actorBadge}
                </span>
                {activeFile.decisionTag && (
                  <span
                    className={`rounded-md border px-2.5 py-1 font-mono text-[11px] font-medium ${
                      DECISION_STATUS_STYLE[activeFile.decisionTag]
                    }`}
                  >
                    {activeFile.decisionTag}
                  </span>
                )}
              </div>
            </div>

            <div className="min-h-[320px] p-5 sm:p-6">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeFile.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-1.5"
                >
                  {activeFile.lines.map((line, index) => renderMarkdownLine(line, index))}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
