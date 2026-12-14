import ReactMarkdown from "react-markdown";
import { Copy, Check } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function AiResult({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  return (
    <div className="rounded-lg border border-border/80 bg-card p-4 sm:p-6">
      <div className="mb-5 flex items-center justify-between gap-3 border-b border-border/70 pb-3">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase text-muted-foreground">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          Generated result
        </div>
        <Button onClick={copy} size="sm" variant="outline">
          {copied ? <Check /> : <Copy />}
          {copied ? "Copied" : "Copy"}
        </Button>
      </div>
      <article className="prose prose-sm max-w-none text-foreground dark:prose-invert prose-headings:font-display prose-headings:font-semibold prose-headings:text-foreground prose-h2:mt-4 prose-h2:text-base prose-p:leading-relaxed prose-li:my-0.5 prose-a:text-primary">
        <ReactMarkdown>{text}</ReactMarkdown>
      </article>
    </div>
  );
}

export function PageHeader({
  icon: Icon,
  title,
  description,
  className,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  className?: string;
}) {
  return (
    <div className={cn("mb-8 flex items-start gap-4", className)}>
      <div className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground">
        <Icon className="h-5 w-5" />
      </div>
      <div className="min-w-0">
        <p className="mb-1 text-[0.68rem] font-semibold uppercase text-primary">
          Workplace tool
        </p>
        <h1 className="font-display text-3xl font-semibold leading-tight text-foreground">
          {title}
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
      </div>
    </div>
  );
}
