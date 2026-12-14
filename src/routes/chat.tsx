import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { MessageSquare, Loader2, Send, RotateCcw } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { toast } from "sonner";

import { chatAssistant } from "@/lib/ai.functions";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { PageHeader } from "@/components/ai-result";

export const Route = createFileRoute("/chat")({
  head: () => ({
    meta: [
      { title: "AI Chatbot — Workplace AI" },
      {
        name: "description",
        content:
          "Chat with your always-on virtual coworker for any workplace question.",
      },
      { property: "og:title", content: "AI Workplace Chatbot" },
      {
        property: "og:description",
        content: "An interactive AI assistant that simulates a real workplace coworker.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "AI Workplace Chatbot — Workplace AI" },
      {
        name: "twitter:description",
        content: "Chat with an AI assistant for everyday workplace questions.",
      },
    ],
  }),
  component: ChatPage,
});

type Msg = { role: "user" | "assistant"; content: string };

const WELCOME: Msg = {
  role: "assistant",
  content:
    "Hi! I'm your AI workplace assistant. Ask me anything — I can help draft messages, brainstorm, explain concepts, plan your day, and more.",
};

function ChatPage() {
  const [messages, setMessages] = useState<Msg[]>([WELCOME]);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, pending]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const send = async () => {
    const text = input.trim();
    if (!text || pending) return;
    const next: Msg[] = [...messages, { role: "user", content: text }];
    setMessages(next);
    setInput("");
    setPending(true);
    try {
      const res = await chatAssistant({
        data: { messages: next.map((m) => ({ role: m.role, content: m.content })) },
      });
      setMessages((cur) => [...cur, { role: "assistant", content: res.text }]);
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Something went wrong.";
      toast.error(msg);
      setMessages((cur) => [
        ...cur,
        { role: "assistant", content: `⚠️ ${msg}` },
      ]);
    } finally {
      setPending(false);
      setTimeout(() => inputRef.current?.focus(), 0);
    }
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  const reset = () => {
    setMessages([WELCOME]);
    setInput("");
    inputRef.current?.focus();
  };

  return (
    <div className="flex h-[calc(100dvh-11rem)] min-h-[28rem] max-h-[56rem] flex-col">
      <div className="flex items-start justify-between gap-4">
        <PageHeader
          icon={MessageSquare}
          title="AI Chatbot"
          description="Your interactive workplace assistant. Ask anything."
          className="mb-0"
        />
        <Button variant="outline" size="sm" onClick={reset}>
          <RotateCcw className="mr-1.5 h-4 w-4" /> New chat
        </Button>
      </div>

      <div className="flex flex-1 flex-col overflow-hidden rounded-lg border border-border/80 bg-card">
        <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-6">
          {messages.map((m, i) => (
            <MessageBubble key={i} msg={m} />
          ))}
          {pending && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin" />
              Thinking…
            </div>
          )}
        </div>

        <div className="border-t border-border/70 bg-background/70 p-3 sm:p-4">
          <div className="flex items-end gap-2">
            <Textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKeyDown}
              placeholder="Ask your workplace assistant… (Enter to send, Shift+Enter for newline)"
              rows={2}
              className="min-h-[52px] resize-none bg-card"
              disabled={pending}
            />
            <Button onClick={send} disabled={pending || !input.trim()} size="lg">
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function MessageBubble({ msg }: { msg: Msg }) {
  const isUser = msg.role === "user";
  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={
          isUser
            ? "max-w-[85%] rounded-lg border border-transparent bg-primary px-4 py-3 text-primary-foreground"
            : "max-w-[85%] rounded-lg border border-border/70 bg-muted px-4 py-3 text-foreground"
        }
      >
        {isUser ? (
          <p className="whitespace-pre-wrap text-sm">{msg.content}</p>
        ) : (
          <article className="prose prose-sm max-w-none text-foreground dark:prose-invert prose-p:my-1 prose-headings:mt-2 prose-headings:font-display prose-headings:text-sm prose-headings:text-foreground prose-li:my-0.5">
            <ReactMarkdown>{msg.content}</ReactMarkdown>
          </article>
        )}
      </div>
    </div>
  );
}
