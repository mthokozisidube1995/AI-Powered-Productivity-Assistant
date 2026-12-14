import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { FileText, Loader2, Sparkles } from "lucide-react";
import { toast } from "sonner";

import { summarizeNotes } from "@/lib/ai.functions";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { AiResult, PageHeader } from "@/components/ai-result";

export const Route = createFileRoute("/summarizer")({
  head: () => ({
    meta: [
      { title: "Meeting Notes Summarizer — Workplace AI" },
      {
        name: "description",
        content:
          "Turn long meeting notes into key points, decisions, action items, and deadlines.",
      },
      { property: "og:title", content: "Meeting Notes Summarizer" },
      {
        property: "og:description",
        content: "Extract key points, decisions, and action items from meetings.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "Meeting Notes Summarizer — Workplace AI" },
      {
        name: "twitter:description",
        content: "Turn meeting notes into key points, decisions, and action items.",
      },
    ],
  }),
  component: SummarizerPage,
});

function SummarizerPage() {
  const [notes, setNotes] = useState("");
  const mutation = useMutation({
    mutationFn: () => summarizeNotes({ data: { notes } }),
    onError: (e: Error) => toast.error(e.message),
  });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!notes.trim()) {
      toast.error("Please paste some meeting notes first.");
      return;
    }
    mutation.mutate();
  };

  return (
    <div>
      <PageHeader
        icon={FileText}
        title="Meeting Notes Summarizer"
        description="Convert lengthy notes into concise summaries with key points, decisions, action items, and deadlines."
      />

      <form
        onSubmit={onSubmit}
        className="grid max-w-4xl gap-5 rounded-lg border border-border/80 bg-card p-5 sm:p-7"
      >
        <div className="grid gap-2">
          <Label htmlFor="notes">Paste your meeting notes</Label>
          <Textarea
            id="notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Paste raw meeting notes, transcript, or bullet points here…"
            rows={12}
          />
        </div>
        <Button
          type="submit"
          disabled={mutation.isPending}
          className="w-full sm:w-auto"
        >
          {mutation.isPending ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Summarizing…
            </>
          ) : (
            <>
              <Sparkles className="mr-2 h-4 w-4" /> Summarize Notes
            </>
          )}
        </Button>
      </form>

      {mutation.data && (
        <div className="mt-6">
          <AiResult text={mutation.data.text} />
        </div>
      )}
    </div>
  );
}
