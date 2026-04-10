import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { cn } from "@/lib/utils";

interface MarkdownMessageProps {
  content: string;
  className?: string;
}

export function MarkdownMessage({ content, className }: MarkdownMessageProps) {
  return (
    <div className={cn("prose prose-sm max-w-none text-[15px]", className)}>
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        h1: ({ children }) => (
          <h1 className="text-base font-bold text-foreground mt-4 mb-2 first:mt-0">{children}</h1>
        ),
        h2: ({ children }) => (
          <h2 className="text-sm font-bold text-foreground mt-4 mb-2 first:mt-0 border-b border-gray-100 pb-1">{children}</h2>
        ),
        h3: ({ children }) => (
          <h3 className="text-sm font-semibold text-foreground mt-3 mb-1 first:mt-0">{children}</h3>
        ),
        p: ({ children }) => (
          <p className="text-[15px] leading-relaxed text-foreground mb-3 last:mb-0">{children}</p>
        ),
        ul: ({ children }) => (
          <ul className="list-disc list-outside ml-4 space-y-1 mb-3 last:mb-0">{children}</ul>
        ),
        ol: ({ children }) => (
          <ol className="list-decimal list-outside ml-4 space-y-1 mb-3 last:mb-0">{children}</ol>
        ),
        li: ({ children }) => (
          <li className="text-[15px] leading-relaxed text-foreground">{children}</li>
        ),
        strong: ({ children }) => (
          <strong className="font-semibold text-foreground">{children}</strong>
        ),
        em: ({ children }) => (
          <em className="italic text-muted-foreground">{children}</em>
        ),
        blockquote: ({ children }) => (
          <blockquote className="border-l-4 border-violet-300 pl-4 py-1 bg-violet-50/50 rounded-r-lg my-3 text-sm text-violet-900 italic">
            {children}
          </blockquote>
        ),
        code: ({ children, className }) => {
          const isBlock = className?.includes("language-");
          return isBlock ? (
            <code className="block bg-gray-100 rounded-lg p-3 text-sm font-mono text-gray-800 my-3 overflow-x-auto whitespace-pre-wrap">
              {children}
            </code>
          ) : (
            <code className="bg-gray-100 rounded px-1.5 py-0.5 text-sm font-mono text-violet-700">
              {children}
            </code>
          );
        },
        table: ({ children }) => (
          <div className="overflow-x-auto my-3">
            <table className="w-full text-sm border-collapse border border-gray-200 rounded-lg overflow-hidden">
              {children}
            </table>
          </div>
        ),
        thead: ({ children }) => (
          <thead className="bg-violet-50 text-violet-800 font-semibold">{children}</thead>
        ),
        tbody: ({ children }) => (
          <tbody className="divide-y divide-gray-100">{children}</tbody>
        ),
        tr: ({ children }) => <tr className="hover:bg-gray-50">{children}</tr>,
        th: ({ children }) => (
          <th className="px-3 py-2 text-left text-xs font-semibold uppercase tracking-wider border border-gray-200">
            {children}
          </th>
        ),
        td: ({ children }) => (
          <td className="px-3 py-2 border border-gray-100">{children}</td>
        ),
        hr: () => <hr className="border-gray-200 my-4" />,
      }}
    >
      {content}
    </ReactMarkdown>
    </div>
  );
}
