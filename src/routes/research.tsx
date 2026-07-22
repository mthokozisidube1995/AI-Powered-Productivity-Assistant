import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { BookOpen, Loader2, Sparkles } from "lucide-react";
import { toast } from "sonner";

import { researchTopic } from "@/lib/ai.functions";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AiResult, PageHeader } from "@/components/ai-result";

export const Route = createFileRoute("/research")({
  head: () => ({
    meta: [
      { title: "AI Research Assistant — Workplace AI" },
      {
        name: "description",
        content:
          "Summarize articles and topics, extract key insights, and simplify complex ideas.",
      },
      { property: "og:title", content: "AI Research Assistant" },
      {
        property: "og:description",
        content: "Summaries, insights, and recommendations for any topic.",
      },
    ],
  }),
  component: ResearchPage,
});

function ResearchPage() {
  const [topic, setTopic] = useState("");
  const [content, setContent] = useState("");

  const mutation = useMutation({
    mutationFn: () => researchTopic({ data: { topic, content } }),
    onError: (e: Error) => toast.error(e.message),
  });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) {
      toast.error("Please enter a topic.");
      return;
    }
    mutation.mutate();
  };

  return (
    <div>
      <PageHeader
        icon={BookOpen}
        title="AI Research Assistant"
        description="Summarize articles and reports, extract insights, and simplify complex information."
      />

      <form
        onSubmit={onSubmit}
        className="grid gap-5 rounded-xl border bg-card p-6 shadow-soft"
      >
        <div className="grid gap-2">
          <Label htmlFor="topic">Topic</Label>
          <Input
            id="topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g. Impact of AI on remote work"
          />
        </div>

        <div className="grid gap-2">
          <Label htmlFor="content">
            Article / report content (optional — paste to summarize specific material)
          </Label>
          <Textarea
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Paste article text here, or leave blank to research the topic from scratch."
            rows={10}
          />
        </div>

        <Button
          type="submit"
          disabled={mutation.isPending}
          className="w-full sm:w-auto"
        >
          {mutation.isPending ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Researching…
            </>
          ) : (
            <>
              <Sparkles className="mr-2 h-4 w-4" /> Get Insights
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
