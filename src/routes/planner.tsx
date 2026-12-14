import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { CalendarCheck, Loader2, Sparkles } from "lucide-react";
import { toast } from "sonner";

import { generatePlan } from "@/lib/ai.functions";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { AiResult, PageHeader } from "@/components/ai-result";

export const Route = createFileRoute("/planner")({
  head: () => ({
    meta: [
      { title: "AI Task Planner — Workplace AI" },
      {
        name: "description",
        content:
          "Prioritize tasks and generate a time-blocked daily or weekly plan with AI.",
      },
      { property: "og:title", content: "AI Task Planner" },
      {
        property: "og:description",
        content: "Prioritize tasks and build a time-blocked schedule.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "AI Task Planner — Workplace AI" },
      {
        name: "twitter:description",
        content: "Prioritize tasks and build a time-blocked daily or weekly plan.",
      },
    ],
  }),
  component: PlannerPage,
});

function PlannerPage() {
  const [tasks, setTasks] = useState("");
  const [goals, setGoals] = useState("");
  const [horizon, setHorizon] = useState<"day" | "week">("day");

  const mutation = useMutation({
    mutationFn: () => generatePlan({ data: { tasks, horizon, goals } }),
    onError: (e: Error) => toast.error(e.message),
  });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tasks.trim()) {
      toast.error("Please list some tasks first.");
      return;
    }
    mutation.mutate();
  };

  return (
    <div>
      <PageHeader
        icon={CalendarCheck}
        title="AI Task Planner"
        description="Prioritize tasks by urgency and importance and build a realistic time-blocked plan."
      />

      <form
        onSubmit={onSubmit}
        className="grid max-w-4xl gap-5 rounded-lg border border-border/80 bg-card p-5 sm:p-7"
      >
        <div className="grid gap-2">
          <Label htmlFor="tasks">Tasks & commitments</Label>
          <Textarea
            id="tasks"
            value={tasks}
            onChange={(e) => setTasks(e.target.value)}
            placeholder={
              "e.g.\n- Finish Q3 report (due tomorrow)\n- 1:1 with Sarah at 2pm\n- Review 3 PRs\n- Prep client demo"
            }
            rows={8}
          />
        </div>

        <div className="grid gap-2">
          <Label htmlFor="goals">Focus / goals (optional)</Label>
          <Textarea
            id="goals"
            value={goals}
            onChange={(e) => setGoals(e.target.value)}
            placeholder="e.g. Ship the demo, protect deep-work time in the morning."
            rows={3}
          />
        </div>

        <div className="grid gap-2 sm:max-w-xs">
          <Label>Plan for</Label>
          <Select
            value={horizon}
            onValueChange={(v) => setHorizon(v as "day" | "week")}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="day">Today</SelectItem>
              <SelectItem value="week">This week</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Button
          type="submit"
          disabled={mutation.isPending}
          className="w-full sm:w-auto"
        >
          {mutation.isPending ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Planning…
            </>
          ) : (
            <>
              <Sparkles className="mr-2 h-4 w-4" /> Generate Plan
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
