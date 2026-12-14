import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Mail, Loader2, Sparkles } from "lucide-react";
import { toast } from "sonner";

import { generateEmail } from "@/lib/ai.functions";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { AiResult, PageHeader } from "@/components/ai-result";

export const Route = createFileRoute("/email")({
  head: () => ({
    meta: [
      { title: "Smart Email Generator — Workplace AI" },
      {
        name: "description",
        content: "Generate tone-perfect emails for any audience with AI.",
      },
      { property: "og:title", content: "Smart Email Generator" },
      {
        property: "og:description",
        content: "AI-drafted emails with the right tone for any audience.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "Smart Email Generator — Workplace AI" },
      {
        name: "twitter:description",
        content: "Generate polished professional emails for any audience.",
      },
    ],
  }),
  component: EmailPage,
});

function EmailPage() {
  const [context, setContext] = useState("");
  const [tone, setTone] = useState("formal");
  const [audience, setAudience] = useState("client");
  const [subjectHint, setSubjectHint] = useState("");

  const mutation = useMutation({
    mutationFn: () =>
      generateEmail({ data: { context, tone, audience, subjectHint } }),
    onError: (e: Error) => toast.error(e.message),
  });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!context.trim()) {
      toast.error("Please describe what the email should say.");
      return;
    }
    mutation.mutate();
  };

  return (
    <div>
      <PageHeader
        icon={Mail}
        title="Smart Email Generator"
        description="Generate context-based professional emails with the right tone for any audience."
      />

      <form
        onSubmit={onSubmit}
        className="grid max-w-4xl gap-5 rounded-lg border border-border/80 bg-card p-5 sm:p-7"
      >
        <div className="grid gap-2">
          <Label htmlFor="context">What should the email say?</Label>
          <Textarea
            id="context"
            value={context}
            onChange={(e) => setContext(e.target.value)}
            placeholder="e.g. Follow up on the proposal we sent last week and confirm a meeting for Friday."
            rows={5}
          />
        </div>

        <div className="grid gap-2">
          <Label htmlFor="subjectHint">Subject hint (optional)</Label>
          <Input
            id="subjectHint"
            value={subjectHint}
            onChange={(e) => setSubjectHint(e.target.value)}
            placeholder="e.g. Proposal follow-up"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="grid gap-2">
            <Label>Tone</Label>
            <Select value={tone} onValueChange={setTone}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="formal">Formal</SelectItem>
                <SelectItem value="informal">Informal / Friendly</SelectItem>
                <SelectItem value="persuasive">Persuasive</SelectItem>
                <SelectItem value="apologetic">Apologetic</SelectItem>
                <SelectItem value="assertive">Assertive</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-2">
            <Label>Audience</Label>
            <Select value={audience} onValueChange={setAudience}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="client">Client</SelectItem>
                <SelectItem value="manager">Manager</SelectItem>
                <SelectItem value="team">Team / Colleagues</SelectItem>
                <SelectItem value="executive">Executive</SelectItem>
                <SelectItem value="vendor">Vendor / Partner</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <Button
          type="submit"
          disabled={mutation.isPending}
          className="w-full sm:w-auto"
        >
          {mutation.isPending ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generating…
            </>
          ) : (
            <>
              <Sparkles className="mr-2 h-4 w-4" /> Generate Email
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
