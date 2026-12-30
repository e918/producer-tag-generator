import { Fragment, type ReactNode } from "react";
import type { PageSection } from "@/lib/content";

const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;
const SAFE = /^(?:[/#?]|https?:\/\/|mailto:)/i;
const EMPHASIS = /(?<![\w*~\\])(\*\*|~~)([^\s*~\n](?:[^*~\n]{0,238}[^\s*~\n])?)\1(?![\w*~])/g;

function emphasis(text: string, offset: number): ReactNode {
  if (!text.includes("**") && !text.includes("~~")) return text;
  const parts: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(EMPHASIS)) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    const Tag = match[1] === "**" ? "strong" : "del";
    parts.push(<Tag key={offset + match.index}>{match[2]}</Tag>);
    last = match.index + match[0].length;
  }
  if (!last) return text;
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

/** Approved copy with markdown links and emphasis, never printed as raw brackets. */
export function renderCopy(text: string): ReactNode {
  if (!text.includes("](") && !text.includes("**") && !text.includes("~~")) return text;
  const parts: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(LINK)) {
    if (match.index > last) parts.push(emphasis(text.slice(last, match.index), last));
    const label = emphasis(match[1], match.index);
    parts.push(
      SAFE.test(match[2]) ? (
        <a key={match.index} href={match[2]}>
          {label}
        </a>
      ) : (
        label
      ),
    );
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push(emphasis(text.slice(last), last));
  return parts.length === 1 ? parts[0] : parts;
}

export function Prose({ text }: { text: string }) {
  const blocks = text.split(/\n{2,}/).map((block) => block.trim()).filter(Boolean);
  return (
    <>
      {blocks.map((block, index) => (
        <p key={index}>{renderCopy(block)}</p>
      ))}
    </>
  );
}

export function CopyList({ items }: { items: { title: string; body: string }[] }) {
  return (
    <ul className="copy-list">
      {items.map((item) => (
        <li key={item.title}>
          <strong>{item.title}</strong>
          <Prose text={item.body} />
        </li>
      ))}
    </ul>
  );
}

export function CopySteps({ steps }: { steps: { title: string; body: string }[] }) {
  return (
    <ol className="copy-steps">
      {steps.map((step, index) => (
        <li key={`${index}-${step.title}`}>
          <strong>{step.title}</strong>
          <Prose text={step.body} />
        </li>
      ))}
    </ol>
  );
}

export function CopyTable({
  table,
}: {
  table: NonNullable<PageSection["table"]>;
}) {
  return (
    <div className="ss-scroll">
      <table>
        {table.caption ? <caption>{table.caption}</caption> : null}
        {table.lastCheckedAt ? (
          <caption>
            <time dateTime={table.lastCheckedAt}>{table.lastCheckedAt}</time>
          </caption>
        ) : null}
        <thead>
          <tr>
            {table.columns.map((header) => (
              <th key={header} scope="col">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, index) => (
            <tr key={index}>
              {row.cells.map((cell, cellIndex) => (
                <td key={cellIndex}>{renderCopy(cell)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** A copy section named "tool" must not share an id or heading id with the live tool. */
export function sectionHeadingId(sectionId: string) {
  return sectionId === "tool" ? "section-tool" : sectionId;
}

export function SectionBody({ section }: { section: PageSection }) {
  return (
    <Fragment>
      {section.body ? <Prose text={section.body} /> : null}
      {section.steps?.length ? <CopySteps steps={section.steps} /> : null}
      {section.items?.length ? <CopyList items={section.items} /> : null}
      {section.table ? <CopyTable table={section.table} /> : null}
    </Fragment>
  );
}
