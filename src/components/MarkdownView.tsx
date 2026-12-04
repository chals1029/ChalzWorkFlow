import { Fragment, useState, type ReactNode } from 'react';
import { Check, Copy, Tag } from 'lucide-react';
import { copyTextStrict } from '../utils/clipboard';

interface Frontmatter {
  name?: string;
  description?: string;
  extras: Array<{ key: string; value: string }>;
}

type Block =
  | { type: 'heading'; level: 1 | 2 | 3 | 4; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'code'; lang: string; code: string }
  | { type: 'quote'; lines: string[] }
  | { type: 'list'; ordered: boolean; items: string[] }
  | { type: 'table'; headers: string[]; rows: string[][] }
  | { type: 'hr' };

function parseFrontmatter(raw: string): { frontmatter: Frontmatter | null; body: string } {
  const normalized = raw.replace(/\r\n/g, '\n');
  if (!normalized.startsWith('---\n')) {
    return { frontmatter: null, body: normalized };
  }

  const endIdx = normalized.indexOf('\n---', 4);
  if (endIdx === -1) {
    return { frontmatter: null, body: normalized };
  }

  const fmText = normalized.slice(4, endIdx).trim();
  const body = normalized.slice(endIdx + 4).replace(/^\n+/, '');

  const lines = fmText.split('\n');
  let name: string | undefined;
  let description: string | undefined;
  const extras: Array<{ key: string; value: string }> = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const match = /^([A-Za-z0-9_-]+):\s*(.*)$/.exec(line);
    if (!match) continue;
    const key = match[1];
    let val = match[2].trim();

    if (val === '>-' || val === '>' || val === '|-' || val === '|') {
      const collected: string[] = [];
      while (i + 1 < lines.length && /^\s+/.test(lines[i + 1])) {
        i++;
        collected.push(lines[i].trim());
      }
      val = collected.join(' ');
    }

    val = val.replace(/^["']|["']$/g, '');

    if (key === 'name') {
      name = val;
    } else if (key === 'description') {
      description = val;
    } else if (val && key !== 'hooks') {
      extras.push({ key, value: val });
    }
  }

  return { frontmatter: { name, description, extras }, body };
}

function isTableSeparator(line: string): boolean {
  const trimmed = line.trim();
  return /^\|?(\s*:?-{2,}:?\s*\|)+\s*:?-{2,}:?\s*\|?$/.test(trimmed);
}

function splitTableRow(line: string): string[] {
  const trimmed = line.trim().replace(/^\|/, '').replace(/\|$/, '');
  return trimmed.split('|').map((cell) => cell.trim());
}

function parseBlocks(markdown: string): Block[] {
  const lines = markdown.split('\n');
  const blocks: Block[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Fenced code block
    if (trimmed.startsWith('```')) {
      const fenceMatch = /^(`{3,})(.*)$/.exec(trimmed);
      const fence = fenceMatch ? fenceMatch[1] : '```';
      const lang = fenceMatch ? fenceMatch[2].trim() : '';
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith(fence)) {
        codeLines.push(lines[i]);
        i++;
      }
      if (i < lines.length) i++;
      blocks.push({ type: 'code', lang, code: codeLines.join('\n') });
      continue;
    }

    // Horizontal rule
    if (/^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
      blocks.push({ type: 'hr' });
      i++;
      continue;
    }

    // Headings
    const headingMatch = /^(#{1,4})\s+(.+)$/.exec(trimmed);
    if (headingMatch) {
      const level = Math.min(4, headingMatch[1].length) as 1 | 2 | 3 | 4;
      blocks.push({ type: 'heading', level, text: headingMatch[2].trim() });
      i++;
      continue;
    }

    // Table
    if (trimmed.includes('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1])) {
      const headers = splitTableRow(trimmed);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().includes('|') && lines[i].trim() !== '') {
        rows.push(splitTableRow(lines[i]));
        i++;
      }
      blocks.push({ type: 'table', headers, rows });
      continue;
    }

    // Blockquote
    if (trimmed.startsWith('>')) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      blocks.push({ type: 'quote', lines: quoteLines });
      continue;
    }

    // Unordered or ordered list
    const isUl = /^[-*+]\s+/.test(trimmed);
    const isOl = /^\d+\.\s+/.test(trimmed);
    if (isUl || isOl) {
      const items: string[] = [];
      const pattern = isUl ? /^[-*+]\s+(.*)$/ : /^\d+\.\s+(.*)$/;
      while (i < lines.length) {
        const cur = lines[i].trim();
        const match = pattern.exec(cur);
        if (match) {
          items.push(match[1]);
          i++;
        } else if (cur && /^\s+/.test(lines[i]) && items.length > 0 && !cur.startsWith('```')) {
          items[items.length - 1] = `${items[items.length - 1]} ${cur}`;
          i++;
        } else {
          break;
        }
      }
      blocks.push({ type: 'list', ordered: isOl, items });
      continue;
    }

    // Paragraph
    const paraLines: string[] = [trimmed];
    i++;
    while (i < lines.length) {
      const next = lines[i].trim();
      if (
        !next ||
        next.startsWith('#') ||
        next.startsWith('```') ||
        next.startsWith('>') ||
        /^[-*+]\s+/.test(next) ||
        /^\d+\.\s+/.test(next) ||
        /^(-{3,}|\*{3,}|_{3,})$/.test(next) ||
        (next.includes('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1]))
      ) {
        break;
      }
      paraLines.push(next);
      i++;
    }
    blocks.push({ type: 'paragraph', text: paraLines.join(' ') });
  }

  return blocks;
}

function isSafeUrl(href: string): boolean {
  return href.startsWith('https://') || href.startsWith('http://') || href.startsWith('#');
}

function renderInline(text: string): ReactNode[] {
  const tokens: ReactNode[] = [];
  const regex =
    /(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*|\[([^\]]+)\]\(([^)]+)\))/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      tokens.push(text.slice(lastIndex, match.index));
    }

    const token = match[0];
    if (token.startsWith('`') && token.endsWith('`')) {
      tokens.push(
        <code
          key={keyIdx++}
          className="rounded-md border border-[#2861FF]/14 bg-[#EEF3FF]/75 px-1.5 py-0.5 font-mono text-[0.82em] font-medium text-[#1E3A8A] dark:border-[#7EE6FF]/22 dark:bg-[#2861FF]/20 dark:text-[#E6FBFF]"
        >
          {token.slice(1, -1)}
        </code>,
      );
    } else if (token.startsWith('**') && token.endsWith('**')) {
      tokens.push(
        <strong key={keyIdx++} className="font-semibold text-[#0B132B] dark:text-[#F8FAFC]">
          {renderInline(token.slice(2, -2))}
        </strong>,
      );
    } else if (token.startsWith('*') && token.endsWith('*')) {
      tokens.push(
        <em key={keyIdx++} className="italic text-[#1E293B] dark:text-[#E2E8F0]">
          {token.slice(1, -1)}
        </em>,
      );
    } else if (match[2] && match[3]) {
      const label = match[2];
      const href = match[3].trim();
      if (isSafeUrl(href)) {
        tokens.push(
          <a
            key={keyIdx++}
            href={href}
            target={href.startsWith('#') ? undefined : '_blank'}
            rel={href.startsWith('#') ? undefined : 'noopener noreferrer'}
            className="font-medium text-[#2861FF] underline decoration-[#2861FF]/35 underline-offset-2 hover:decoration-[#2861FF] dark:text-[#7EE6FF] dark:decoration-[#7EE6FF]/40 dark:hover:decoration-[#7EE6FF]"
          >
            {label}
          </a>,
        );
      } else {
        tokens.push(
          <span key={keyIdx++} className="font-mono text-[0.85em] text-[#475569] dark:text-[#94A3B8]">
            {label}
          </span>,
        );
      }
    }

    lastIndex = match.index + token.length;
  }

  if (lastIndex < text.length) {
    tokens.push(text.slice(lastIndex));
  }

  return tokens;
}

function CodeBlock({ lang, code }: { lang: string; code: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    setCopied(false);
    const ok = await copyTextStrict(code);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  }

  return (
    <div className="my-3.5 overflow-hidden rounded-2xl border border-[#2861FF]/14 bg-[#F1F8FF] dark:border-white/15 dark:bg-black/45">
      <div className="flex items-center justify-between border-b border-[#2861FF]/12 bg-white/80 px-3.5 py-2 dark:border-white/10 dark:bg-white/6">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-wide text-[#475569] dark:text-[#94A3B8]">
          {lang || 'code'}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold text-[#2861FF] hover:bg-[#EEF3FF] dark:text-[#7EE6FF] dark:hover:bg-white/12"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#059669] dark:text-[#6EE7B7]" aria-hidden="true" />
              <span className="text-[#059669] dark:text-[#6EE7B7]">Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="arctic-scroll overflow-x-auto p-3.5 font-mono text-xs leading-relaxed text-[#0B132B] dark:text-[#E6FBFF]">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export function MarkdownView({ markdown }: { markdown: string }) {
  const { frontmatter, body } = parseFrontmatter(markdown);
  const blocks = parseBlocks(body);

  return (
    <div className="space-y-3 text-sm leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
      {frontmatter && (frontmatter.name || frontmatter.description) ? (
        <div className="mb-5 rounded-2xl border border-[#7EE6FF] bg-gradient-to-r from-[#E6FBFF]/80 via-white to-[#F5F0FF]/70 p-4 dark:border-[#7EE6FF]/30 dark:from-[#2861FF]/16 dark:via-white/6 dark:to-[#C9A6FF]/14">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#2861FF] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-white">
              <Tag className="h-3 w-3" aria-hidden="true" />
              <span>Frontmatter</span>
            </span>
            {frontmatter.name ? (
              <span className="font-mono text-xs font-bold text-[#0B132B] dark:text-[#F8FAFC]">
                name: {frontmatter.name}
              </span>
            ) : null}
          </div>
          {frontmatter.description ? (
            <p className="mt-2 text-xs leading-relaxed font-medium text-[#334155] dark:text-[#CBD5E1]">
              {frontmatter.description}
            </p>
          ) : null}
        </div>
      ) : null}

      {blocks.map((block, index) => {
        switch (block.type) {
          case 'heading': {
            if (block.level === 1) {
              return (
                <h2
                  key={index}
                  className="pt-2 font-display text-xl font-bold tracking-tight text-[#0B132B] dark:text-[#F8FAFC]"
                >
                  {renderInline(block.text)}
                </h2>
              );
            }
            if (block.level === 2) {
              return (
                <h3
                  key={index}
                  className="border-b border-[#2861FF]/12 pt-3 pb-1.5 font-display text-base font-bold text-[#0B132B] dark:border-white/12 dark:text-[#F8FAFC]"
                >
                  {renderInline(block.text)}
                </h3>
              );
            }
            if (block.level === 3) {
              return (
                <h4
                  key={index}
                  className="pt-2 font-display text-sm font-bold text-[#1E3A8A] dark:text-[#7EE6FF]"
                >
                  {renderInline(block.text)}
                </h4>
              );
            }
            return (
              <h5
                key={index}
                className="pt-1 text-xs font-bold uppercase tracking-wide text-[#475569] dark:text-[#94A3B8]"
              >
                {renderInline(block.text)}
              </h5>
            );
          }

          case 'paragraph':
            return (
              <p key={index} className="text-sm leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
                {renderInline(block.text)}
              </p>
            );

          case 'code':
            return <CodeBlock key={index} lang={block.lang} code={block.code} />;

          case 'quote':
            return (
              <blockquote
                key={index}
                className="rounded-r-2xl border-l-3 border-[#2861FF] bg-[#EEF3FF]/60 px-4 py-2.5 text-sm font-medium text-[#1E293B] dark:border-[#7EE6FF] dark:bg-[#2861FF]/14 dark:text-[#E2E8F0]"
              >
                {block.lines.map((line, li) => (
                  <p key={li} className={li > 0 ? 'mt-1' : ''}>
                    {renderInline(line)}
                  </p>
                ))}
              </blockquote>
            );

          case 'list': {
            const ListTag = block.ordered ? 'ol' : 'ul';
            return (
              <ListTag
                key={index}
                className={
                  block.ordered
                    ? 'list-decimal space-y-1.5 pl-5 text-sm text-[#334155] dark:text-[#CBD5E1]'
                    : 'list-disc space-y-1.5 pl-5 text-sm text-[#334155] dark:text-[#CBD5E1]'
                }
              >
                {block.items.map((item, li) => (
                  <li key={li} className="pl-1 leading-relaxed">
                    {renderInline(item)}
                  </li>
                ))}
              </ListTag>
            );
          }

          case 'table':
            return (
              <div
                key={index}
                className="arctic-scroll my-3 overflow-x-auto rounded-2xl border border-[#2861FF]/14 bg-white dark:border-white/14 dark:bg-white/5"
              >
                <table className="min-w-full border-collapse text-left text-xs">
                  <thead className="bg-[#E6FBFF]/75 dark:bg-white/8">
                    <tr>
                      {block.headers.map((header, hi) => (
                        <th
                          key={hi}
                          className="border-b border-[#2861FF]/14 px-3.5 py-2.5 font-display font-bold text-[#0B132B] dark:border-white/12 dark:text-[#F8FAFC]"
                        >
                          {renderInline(header)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#2861FF]/10 dark:divide-white/10">
                    {block.rows.map((row, ri) => (
                      <tr key={ri} className="hover:bg-[#F7FCFF] dark:hover:bg-white/6">
                        {row.map((cell, ci) => (
                          <td
                            key={ci}
                            className="px-3.5 py-2.5 align-top text-[#334155] dark:text-[#CBD5E1]"
                          >
                            {renderInline(cell)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );

          case 'hr':
            return (
              <Fragment key={index}>
                <hr className="my-4 border-[#2861FF]/12 dark:border-white/12" />
              </Fragment>
            );
        }
      })}
    </div>
  );
}
