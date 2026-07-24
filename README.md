# AI Workplace Productivity Assistant

A modern, responsive web application that helps professionals automate daily work tasks with AI. Built with a clean dashboard layout, sidebar navigation, and interactive tools for email writing, meeting summaries, task planning, research, and chat.

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Available Scripts](#available-scripts)
- [Deployment](#deployment)
- [License](#license)

---

## Overview

The **AI Workplace Productivity Assistant** is a full-stack React app that bundles five practical AI tools into a single workspace. It uses a dashboard-style UI with a sidebar for quick navigation and is powered by the Lovable AI Gateway.

The app is designed for professionals who want to save time on repetitive writing and planning tasks while keeping everything in one place.

---

## Features

| Feature | Description |
| --- | --- |
| **Smart Email Generator** | Draft professional emails based on tone, audience, and context. |
| **Meeting Notes Summarizer** | Extract key points, decisions, action items, and deadlines from notes. |
| **AI Task Planner** | Build prioritized daily or weekly plans using the Eisenhower matrix and time-blocking. |
| **AI Research Assistant** | Summarize articles and research topics with TL;DRs, insights, and recommendations. |
| **AI Chatbot** | Chat with a virtual workplace assistant for general work questions and help. |

All AI features are powered by server-side calls to the Lovable AI Gateway using the `google/gemini-3.6-flash` model.

---

## Tech Stack

- **Framework:** [TanStack Start](https://tanstack.com/start/) — full-stack React framework with file-based routing and server functions
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 with custom theme tokens
- **UI Components:** shadcn/ui components + Radix UI primitives
- **State & Data:** React Query (TanStack Query) for mutations and server-state
- **AI Gateway:** Lovable AI Gateway (`https://ai.gateway.lovable.dev`)
- **AI Model:** Google Gemini 3.6 Flash
- **Build Tool:** Vite

---

## Project Structure

```text
src/
├── components/           # Reusable UI components
│   ├── ai-result.tsx     # AI output display + copy button
│   ├── app-sidebar.tsx   # Sidebar navigation
│   └── ui/               # shadcn/ui components
├── lib/
│   ├── ai.functions.ts   # Server functions for all AI features
│   └── utils.ts          # Helper utilities
├── routes/               # TanStack file-based routes
│   ├── __root.tsx        # Root layout with sidebar and toaster
│   ├── index.tsx         # Dashboard / home page
│   ├── email.tsx         # Smart Email Generator
│   ├── summarizer.tsx    # Meeting Notes Summarizer
│   ├── planner.tsx       # AI Task Planner
│   ├── research.tsx      # AI Research Assistant
│   └── chat.tsx          # AI Chatbot
├── styles.css            # Global theme and Tailwind config
├── router.tsx            # TanStack Router setup
└── server.ts / start.ts  # Server entry and middleware
```

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v20+ recommended)
- [Bun](https://bun.sh/) or npm

### Install dependencies

```bash
bun install
# or
npm install
```

### Set up environment variables

Create a `.env` file in the project root:

```bash
LOVABLE_API_KEY=your_lovable_api_key_here
```

The AI features require a valid `LOVABLE_API_KEY` to call the Lovable AI Gateway.

### Run the development server

```bash
bun run dev
# or
npm run dev
```

The app will be available at `http://localhost:8080` by default.

---

## Environment Variables

| Variable | Required | Description |
| --- | --- | --- |
| `LOVABLE_API_KEY` | Yes | API key for accessing the Lovable AI Gateway. |

---

## Available Scripts

| Script | Description |
| --- | --- |
| `bun run dev` | Start the Vite development server. |
| `bun run build` | Build the app for production. |
| `bun run build:dev` | Build the app in development mode. |
| `bun run preview` | Preview the production build locally. |
| `bun run lint` | Run ESLint across the project. |
| `bun run format` | Format the project with Prettier. |

---

## Deployment

The app is built for the Lovable platform. You can deploy it directly from the Lovable editor or publish it to a live domain.

To connect the project to GitHub and enable version-controlled deployments, use the **GitHub** option in the Lovable editor:

- **Desktop:** Chat → **Plus (+)** menu → **GitHub** → **Connect project**
- **Mobile:** Chat mode → **Plus (+)** → **GitHub**

Once connected, Lovable will sync your code to a GitHub repository and deploy it automatically.

---

## License

This project is built and maintained in Lovable. The code is yours to use, modify, and deploy as you own it.

---

Built with [Lovable](https://lovable.dev).
