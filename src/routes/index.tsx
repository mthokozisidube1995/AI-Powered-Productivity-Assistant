import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Mail,
  FileText,
  CalendarCheck,
  BookOpen,
  MessageSquare,
  Share2,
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
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "Dashboard — AI Workplace Productivity Assistant" },
      {
        name: "twitter:description",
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
    surface: "bg-primary/10 text-primary",
  },
  {
    title: "Meeting Notes Summarizer",
    description: "Turn long notes into key points, decisions, and actions.",
    icon: FileText,
    href: "/summarizer",
    surface: "bg-highlight text-highlight-foreground",
  },
  {
    title: "AI Task Planner",
    description: "Prioritize tasks and build a time-blocked schedule.",
    icon: CalendarCheck,
    href: "/planner",
    surface: "bg-secondary text-secondary-foreground",
  },
  {
    title: "AI Research Assistant",
    description: "Summarize articles and extract key insights.",
    icon: BookOpen,
    href: "/research",
    surface: "bg-muted text-muted-foreground",
  },
  {
    title: "AI Chatbot",
    description: "Chat with your always-on virtual coworker.",
    icon: MessageSquare,
    href: "/chat",
    surface: "bg-accent text-accent-foreground",
  },
  {
    title: "Social Links Hub",
    description: "Create and share profile links for your social accounts.",
    icon: Share2,
    href: "/social-links",
    surface: "bg-primary/10 text-primary",
  },
] as const;

function Dashboard() {
  return (
    <div className="space-y-10">
      <section className="border-b border-border/80 pb-8 sm:pb-10">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-highlight/45 px-3 py-1.5 text-xs font-semibold text-highlight-foreground">
            <Sparkles className="h-3.5 w-3.5" />
            Powered by Lovable AI
          </div>
          <h1 className="mt-5 max-w-3xl font-display text-4xl font-semibold leading-tight text-foreground sm:text-5xl">
            Your AI Workplace Assistant
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Automate the busywork of your day — write emails, summarize
            meetings, plan tasks, and research topics. All in one place.
          </p>
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-end justify-between gap-4 border-b border-border/70 pb-3">
          <h2 className="font-display text-2xl font-semibold text-foreground">
            Workspace tools
          </h2>
          <span className="text-xs font-semibold uppercase text-muted-foreground">
            {String(features.length).padStart(2, "0")} tools
          </span>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f) => (
          <Link
            key={f.href}
            to={f.href}
            className="dashboard-tool-card group flex min-h-48 flex-col rounded-lg border border-border/80 bg-card p-5 motion-safe:transition-all motion-safe:duration-200 motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-[0.99] hover:border-primary/40 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <div className="flex items-center justify-between">
              <div className={`tool-icon grid h-11 w-11 shrink-0 place-items-center rounded-md ${f.surface}`}>
                <f.icon className="h-5 w-5" />
              </div>
              <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
            </div>
            <h3 className="mt-5 text-base font-semibold text-foreground">
              {f.title}
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              {f.description}
            </p>
            <span className="mt-auto pt-4 text-xs font-semibold uppercase text-primary">
              Open tool
            </span>
          </Link>
        ))}
        </div>
      </section>
    </div>
  );
}
