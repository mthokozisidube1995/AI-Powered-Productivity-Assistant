import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Mail,
  FileText,
  CalendarCheck,
  BookOpen,
  MessageSquare,
  Sparkles,
  ArrowRight,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dashboard — AI Workplace Productivity Assistant" },
      {
        name: "description",
        content:
          "Your AI workspace: generate emails, summarize meetings, plan tasks, research topics, and chat with an assistant.",
      },
      { property: "og:title", content: "Dashboard — AI Workplace Productivity Assistant" },
      {
        property: "og:description",
        content:
          "Your AI workspace: generate emails, summarize meetings, plan tasks, research topics, and chat with an assistant.",
      },
    ],
  }),
  component: Dashboard,
});

const features = [
  {
    title: "Smart Email Generator",
    description: "Draft emails with the right tone for any audience.",
    icon: Mail,
    href: "/email",
    accent: "from-blue-500/20 to-indigo-500/20",
  },
  {
    title: "Meeting Notes Summarizer",
    description: "Turn long notes into key points, decisions, and actions.",
    icon: FileText,
    href: "/summarizer",
    accent: "from-emerald-500/20 to-teal-500/20",
  },
  {
    title: "AI Task Planner",
    description: "Prioritize tasks and build a time-blocked schedule.",
    icon: CalendarCheck,
    href: "/planner",
    accent: "from-orange-500/20 to-amber-500/20",
  },
  {
    title: "AI Research Assistant",
    description: "Summarize articles and extract key insights.",
    icon: BookOpen,
    href: "/research",
    accent: "from-fuchsia-500/20 to-pink-500/20",
  },
  {
    title: "AI Chatbot",
    description: "Chat with your always-on virtual coworker.",
    icon: MessageSquare,
    href: "/chat",
    accent: "from-violet-500/20 to-purple-500/20",
  },
] as const;

function Dashboard() {
  return (
    <div>
      <section className="relative overflow-hidden rounded-2xl border bg-gradient-subtle p-8 shadow-soft">
        <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-gradient-primary opacity-20 blur-3xl" />
        <div className="relative">
          <div className="inline-flex items-center gap-2 rounded-full border bg-background/60 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            Powered by Lovable AI
          </div>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Your AI Workplace Assistant
          </h1>
          <p className="mt-3 max-w-2xl text-base text-muted-foreground">
            Automate the busywork of your day — write emails, summarize
            meetings, plan tasks, and research topics. All in one place.
          </p>
        </div>
      </section>

      <section className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f) => (
          <Link
            key={f.href}
            to={f.href}
            className="group relative overflow-hidden rounded-xl border bg-card p-5 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-elegant"
          >
            <div
              className={`absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-to-br ${f.accent} opacity-60 blur-2xl transition-opacity group-hover:opacity-100`}
            />
            <div className="relative">
              <div className="grid h-11 w-11 place-items-center rounded-lg bg-gradient-primary shadow-elegant">
                <f.icon className="h-5 w-5 text-primary-foreground" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-foreground">
                {f.title}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {f.description}
              </p>
              <div className="mt-4 flex items-center gap-1 text-sm font-medium text-primary">
                Open
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </div>
            </div>
          </Link>
        ))}
      </section>
    </div>
  );
}
