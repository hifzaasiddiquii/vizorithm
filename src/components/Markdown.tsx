import ReactMarkdown from "react-markdown";
import { useState } from "react";
import { Check, Copy } from "lucide-react";

function CodeBlock({ children, className }: { children: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(children);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* ignore */
    }
  };
  return (
    <div className="group relative my-3 overflow-hidden rounded-lg border border-border bg-[oklch(0.18_0.03_260)]">
      <button
        onClick={copy}
        className="absolute right-2 top-2 z-10 rounded-md bg-white/10 p-1.5 text-xs text-white/80 opacity-0 backdrop-blur transition hover:bg-white/20 group-hover:opacity-100"
        aria-label="Copy code"
      >
        {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
      </button>
      <pre className="overflow-x-auto p-4 text-xs leading-relaxed text-white/90">
        <code className={className}>{children}</code>
      </pre>
    </div>
  );
}

export function Markdown({ text }: { text: string }) {
  return (
    <div className="prose prose-sm max-w-none prose-headings:mt-4 prose-headings:mb-2 prose-p:my-2 prose-li:my-0.5 prose-strong:text-foreground prose-a:text-primary prose-headings:text-foreground prose-p:text-foreground/90 prose-li:text-foreground/90">
      <ReactMarkdown
        components={{
          code({ className, children, ...rest }: any) {
            const isBlock = /language-/.test(className || "") || String(children).includes("\n");
            if (isBlock) {
              return <CodeBlock className={className}>{String(children).replace(/\n$/, "")}</CodeBlock>;
            }
            return (
              <code
                className="rounded bg-secondary px-1.5 py-0.5 text-[0.85em] text-primary"
                {...rest}
              >
                {children}
              </code>
            );
          },
          table({ children }) {
            return (
              <div className="my-3 overflow-x-auto rounded-lg border border-border">
                <table className="w-full text-sm">{children}</table>
              </div>
            );
          },
          th({ children }) {
            return <th className="border-b border-border bg-secondary px-3 py-2 text-left text-xs uppercase tracking-wide text-foreground">{children}</th>;
          },
          td({ children }) {
            return <td className="border-b border-border/60 px-3 py-2 text-foreground/90">{children}</td>;
          },
        }}
      >
        {text}
      </ReactMarkdown>
    </div>
  );
}
