import { cn } from "@/lib/utils";

interface MarkdownMessageProps {
  content: string;
  className?: string;
}

function parseBoldAndItalic(text: string): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  const regex = /\*\*(.+?)\*\*|\*(.+?)\*/g;
  let last = 0;
  let match;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > last) {
      parts.push(text.slice(last, match.index));
    }
    if (match[1] !== undefined) {
      parts.push(<strong key={match.index} className="font-semibold text-foreground">{match[1]}</strong>);
    } else if (match[2] !== undefined) {
      parts.push(<em key={match.index} className="italic">{match[2]}</em>);
    }
    last = regex.lastIndex;
  }

  if (last < text.length) {
    parts.push(text.slice(last));
  }

  return parts.length > 0 ? parts : [text];
}

function parseInlineCode(node: React.ReactNode): React.ReactNode {
  if (typeof node !== "string") return node;
  const parts: React.ReactNode[] = [];
  const regex = /`(.+?)`/g;
  let last = 0;
  let match;
  while ((match = regex.exec(node)) !== null) {
    if (match.index > last) {
      parts.push(...parseBoldAndItalic(node.slice(last, match.index)));
    }
    parts.push(
      <code key={match.index} className="bg-gray-100 rounded px-1.5 py-0.5 text-[13px] font-mono text-violet-700">
        {match[1]}
      </code>
    );
    last = regex.lastIndex;
  }
  if (last < node.length) {
    parts.push(...parseBoldAndItalic(node.slice(last)));
  }
  return parts.length > 0 ? <>{parts}</> : <>{parseBoldAndItalic(node)}</>;
}

function renderInline(text: string): React.ReactNode {
  return parseInlineCode(text);
}

export function MarkdownMessage({ content, className }: MarkdownMessageProps) {
  const lines = content.split("\n");
  const elements: React.ReactNode[] = [];
  let i = 0;
  let keyCounter = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Skip blank lines between blocks
    if (line.trim() === "") {
      i++;
      continue;
    }

    // H1
    if (line.startsWith("# ")) {
      elements.push(
        <h1 key={keyCounter++} className="text-base font-bold text-foreground mt-5 mb-2 first:mt-0">
          {renderInline(line.slice(2))}
        </h1>
      );
      i++;
      continue;
    }

    // H2
    if (line.startsWith("## ")) {
      elements.push(
        <h2 key={keyCounter++} className="text-sm font-bold text-foreground mt-5 mb-2 first:mt-0 pb-1 border-b border-gray-100">
          {renderInline(line.slice(3))}
        </h2>
      );
      i++;
      continue;
    }

    // H3
    if (line.startsWith("### ")) {
      elements.push(
        <h3 key={keyCounter++} className="text-sm font-semibold text-foreground mt-4 mb-1">
          {renderInline(line.slice(4))}
        </h3>
      );
      i++;
      continue;
    }

    // Horizontal rule
    if (line.trim() === "---" || line.trim() === "***" || line.trim() === "___") {
      elements.push(<hr key={keyCounter++} className="border-gray-200 my-4" />);
      i++;
      continue;
    }

    // Blockquote
    if (line.startsWith("> ")) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].startsWith("> ")) {
        quoteLines.push(lines[i].slice(2));
        i++;
      }
      elements.push(
        <blockquote key={keyCounter++} className="border-l-4 border-violet-300 pl-4 py-2 bg-violet-50/60 rounded-r-lg my-3 text-sm text-violet-900 italic">
          {quoteLines.map((ql, qi) => <p key={qi} className="mb-1 last:mb-0">{renderInline(ql)}</p>)}
        </blockquote>
      );
      continue;
    }

    // Unordered list
    if (line.match(/^[-*+] /)) {
      const items: React.ReactNode[] = [];
      while (i < lines.length && lines[i].match(/^[-*+] /)) {
        items.push(
          <li key={i} className="text-[15px] leading-relaxed text-foreground">
            {renderInline(lines[i].replace(/^[-*+] /, ""))}
          </li>
        );
        i++;
      }
      elements.push(
        <ul key={keyCounter++} className="list-disc list-outside ml-5 space-y-1.5 my-3">
          {items}
        </ul>
      );
      continue;
    }

    // Ordered list
    if (line.match(/^\d+\. /)) {
      const items: React.ReactNode[] = [];
      while (i < lines.length && lines[i].match(/^\d+\. /)) {
        items.push(
          <li key={i} className="text-[15px] leading-relaxed text-foreground">
            {renderInline(lines[i].replace(/^\d+\. /, ""))}
          </li>
        );
        i++;
      }
      elements.push(
        <ol key={keyCounter++} className="list-decimal list-outside ml-5 space-y-1.5 my-3">
          {items}
        </ol>
      );
      continue;
    }

    // Table detection (lines with |)
    if (line.includes("|") && lines[i + 1]?.match(/^[\s|:-]+$/)) {
      const headerCells = line.split("|").filter(c => c.trim() !== "").map(c => c.trim());
      i += 2; // skip header + separator
      const rows: string[][] = [];
      while (i < lines.length && lines[i].includes("|")) {
        rows.push(lines[i].split("|").filter(c => c.trim() !== "").map(c => c.trim()));
        i++;
      }
      elements.push(
        <div key={keyCounter++} className="overflow-x-auto my-4">
          <table className="w-full text-sm border-collapse rounded-xl overflow-hidden">
            <thead>
              <tr className="bg-violet-50">
                {headerCells.map((h, hi) => (
                  <th key={hi} className="px-3 py-2 text-left text-xs font-semibold text-violet-800 uppercase tracking-wide border border-gray-200">
                    {renderInline(h)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {rows.map((row, ri) => (
                <tr key={ri} className={ri % 2 === 0 ? "bg-white" : "bg-gray-50/50"}>
                  {row.map((cell, ci) => (
                    <td key={ci} className="px-3 py-2 border border-gray-100 leading-relaxed">
                      {renderInline(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      continue;
    }

    // Regular paragraph — collect consecutive non-special lines
    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !lines[i].startsWith("#") &&
      !lines[i].startsWith(">") &&
      !lines[i].match(/^[-*+] /) &&
      !lines[i].match(/^\d+\. /) &&
      !lines[i].includes("|") &&
      lines[i].trim() !== "---"
    ) {
      paraLines.push(lines[i]);
      i++;
    }

    if (paraLines.length > 0) {
      elements.push(
        <p key={keyCounter++} className="text-[15px] leading-relaxed text-foreground mb-3 last:mb-0">
          {paraLines.map((pl, pi) => (
            <span key={pi}>
              {renderInline(pl)}
              {pi < paraLines.length - 1 && <br />}
            </span>
          ))}
        </p>
      );
    }
  }

  return (
    <div className={cn("space-y-0", className)}>
      {elements}
    </div>
  );
}
