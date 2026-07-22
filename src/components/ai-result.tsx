import ReactMarkdown from "react-markdown";
import { Copy, Check } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export function AiResult({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  return (
    <div className="relative rounded-xl border bg-card p-5 shadow-soft">
      <Button
        onClick={copy}
        size="sm"
        variant="ghost"
        className="absolute right-3 top-3"
      >
        {copied ? (
          <>
            <Check className="mr-1 h-4 w-4" /> Copied
          </>
        ) : (
          <>
            <Copy className="mr-1 h-4 w-4" /> Copy
          </>
        )}
      </Button>
      <article className="prose prose-sm max-w-none dark:prose-invert prose-headings:font-semibold prose-h2:mt-4 prose-h2:text-base prose-p:leading-relaxed prose-li:my-0.5">
        <ReactMarkdown>{text}</ReactMarkdown>
      </article>
    </div>
  );
}

export function PageHeader({
  icon: Icon,
  title,
  description,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-6 flex items-start gap-4">
      <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-primary shadow-elegant">
        <Icon className="h-6 w-6 text-primary-foreground" />
      </div>
      <div className="min-w-0">
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          {title}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      </div>
    </div>
  );
}
