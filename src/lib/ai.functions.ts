import { createServerFn } from "@tanstack/react-start";

const GATEWAY_URL = "https://ai.gateway.lovable.dev/v1/chat/completions";
const MODEL = "google/gemini-3.6-flash";

type ChatMsg = { role: "system" | "user" | "assistant"; content: string };

async function callAI(messages: ChatMsg[]): Promise<string> {
  const key = process.env.LOVABLE_API_KEY;
  if (!key) throw new Error("Missing LOVABLE_API_KEY");

  const res = await fetch(GATEWAY_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${key}`,
    },
    body: JSON.stringify({ model: MODEL, messages }),
  });

  if (!res.ok) {
    const text = await res.text();
    if (res.status === 429)
      throw new Error("Rate limit reached. Please try again in a moment.");
    if (res.status === 402)
      throw new Error("AI credits exhausted. Please add credits to continue.");
    throw new Error(`AI request failed (${res.status}): ${text}`);
  }

  const data = (await res.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  return data.choices?.[0]?.message?.content ?? "";
}

// ---------- Email Generator ----------
export const generateEmail = createServerFn({ method: "POST" })
  .inputValidator(
    (input: {
      context: string;
      tone: string;
      audience: string;
      subjectHint?: string;
    }) => input,
  )
  .handler(async ({ data }) => {
    const system = `You are an expert professional email writer. Write clear, concise, well-structured emails. Always include a subject line on the first line prefixed with "Subject: ".`;
    const user = `Write a professional email.

Tone: ${data.tone}
Audience: ${data.audience}
${data.subjectHint ? `Subject hint: ${data.subjectHint}` : ""}

Context / what to convey:
${data.context}

Format the response as:
Subject: <subject line>

<email body with greeting, body paragraphs, and sign-off>`;
    const text = await callAI([
      { role: "system", content: system },
      { role: "user", content: user },
    ]);
    return { text };
  });

// ---------- Meeting Notes Summarizer ----------
export const summarizeNotes = createServerFn({ method: "POST" })
  .inputValidator((input: { notes: string }) => input)
  .handler(async ({ data }) => {
    const system = `You are an expert meeting notes summarizer. Produce concise, structured markdown output.`;
    const user = `Summarize the following meeting notes. Return markdown with these sections:

## Summary
A 2-3 sentence overview.

## Key Points
- bullet list of the most important discussion points

## Decisions
- bullet list of decisions made

## Action Items
- [ ] Action — Owner — Deadline (if any)

## Deadlines
- Date — What is due

Notes:
${data.notes}`;
    const text = await callAI([
      { role: "system", content: system },
      { role: "user", content: user },
    ]);
    return { text };
  });

// ---------- Task Planner ----------
export const generatePlan = createServerFn({ method: "POST" })
  .inputValidator(
    (input: { tasks: string; horizon: "day" | "week"; goals?: string }) =>
      input,
  )
  .handler(async ({ data }) => {
    const system = `You are a productivity coach. Build clear, realistic ${data.horizon === "day" ? "daily" : "weekly"} plans using the Eisenhower matrix (urgent/important) and time-blocking.`;
    const user = `Create a ${data.horizon === "day" ? "daily" : "weekly"} plan.

${data.goals ? `Goals / focus:\n${data.goals}\n` : ""}
Tasks / commitments:
${data.tasks}

Return markdown with:

## Priorities (Eisenhower Matrix)
Group tasks into: Urgent & Important, Important Not Urgent, Urgent Not Important, Neither.

## Schedule
Time-blocked schedule for the ${data.horizon}. Include focus blocks, breaks, and buffer time.

## Optimization Tips
3-5 concrete tips to work more efficiently on this plan.`;
    const text = await callAI([
      { role: "system", content: system },
      { role: "user", content: user },
    ]);
    return { text };
  });

// ---------- Research Assistant ----------
export const researchTopic = createServerFn({ method: "POST" })
  .inputValidator((input: { topic: string; content?: string }) => input)
  .handler(async ({ data }) => {
    const system = `You are a sharp research analyst. Explain clearly, cite reasoning, and simplify complex ideas.`;
    const user = data.content?.trim()
      ? `Summarize and analyze the following material about "${data.topic}". Return markdown with:

## TL;DR
2-3 sentence summary.

## Key Insights
- bullet list of the most important insights

## Recommendations
- actionable recommendations

## Simplified Explanation
Explain the topic as if to a smart non-expert.

Material:
${data.content}`
      : `Research the topic: "${data.topic}". Return markdown with:

## TL;DR
## Key Insights
## Recommendations
## Simplified Explanation`;
    const text = await callAI([
      { role: "system", content: system },
      { role: "user", content: user },
    ]);
    return { text };
  });

// ---------- Chatbot ----------
export const chatAssistant = createServerFn({ method: "POST" })
  .inputValidator((input: { messages: ChatMsg[] }) => input)
  .handler(async ({ data }) => {
    const system: ChatMsg = {
      role: "system",
      content: `You are the AI Workplace Productivity Assistant — a helpful, friendly virtual coworker. You help with emails, meetings, planning, research, and general work questions. Be concise, practical, and use markdown formatting when helpful.`,
    };
    const text = await callAI([system, ...data.messages]);
    return { text };
  });
