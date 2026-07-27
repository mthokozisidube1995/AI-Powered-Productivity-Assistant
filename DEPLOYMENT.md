# Deployment Guide

This guide covers how to run the AI Workplace Productivity Assistant in a local preview environment and how to publish it to a live production URL.

---

## Table of Contents

- [Prerequisites](#prerequisites)
- [Environment Variables](#environment-variables)
- [Local Preview](#local-preview)
- [Production Release](#production-release)
- [GitHub Sync](#github-sync)
- [Custom Domains](#custom-domains)
- [Troubleshooting](#troubleshooting)

---

## Prerequisites

Before deploying, make sure you have the following installed:

- [Node.js](https://nodejs.org/) v20 or later
- [Bun](https://bun.sh/) or npm (Bun is recommended and used in the examples below)
- A valid `LOVABLE_API_KEY` for the Lovable AI Gateway

Clone or open the project in the Lovable editor. If you are working locally, run all commands from the project root.

---

## Environment Variables

Create a `.env` file in the project root if it does not already exist:

```bash
touch .env
```

Add the required variable:

```env
LOVABLE_API_KEY=your_lovable_api_key_here
```

The AI features will not work without a valid `LOVABLE_API_KEY`. If you are running inside the Lovable editor, this key is already configured for you.

---

## Local Preview

Use the local preview to test changes before publishing to production.

### 1. Install dependencies

```bash
bun install
```

If you are using npm:

```bash
npm install
```

### 2. Start the development server

```bash
bun run dev
```

If you are using npm:

```bash
npm run dev
```

The application will be available at `http://localhost:8080` by default.

### 3. Verify the build

To check that the project builds correctly before publishing, run:

```bash
bun run build
```

Or with npm:

```bash
npm run build
```

A successful build means the app is ready for production release.

### 4. Stop the preview server

Press `Ctrl + C` in the terminal to stop the development server.

---

## Production Release

Publishing makes the app available at a permanent public URL.

### Publish from the Lovable editor

1. Open the project in the Lovable editor.
2. Click the **Publish** button in the top-right corner of the editor.
3. In the publish dialog, review the preview of your site.
4. Click **Publish** to deploy the latest version to production.

After publishing, the app is live at the Lovable-managed domain. You can find the exact URL in the publish dialog or in project settings.

### Important notes

- **Frontend changes** (UI, styling, client-side code) require clicking **Update** in the publish dialog to go live.
- **Backend changes** (server functions, environment variables, API routes) deploy automatically and immediately.
- The published URL is stable and does not change when you make future updates.

---

## GitHub Sync

Connecting GitHub lets you back up the codebase and enable version-controlled deployments.

### Connect your project to GitHub

1. In the Lovable editor, open the **Plus (+)** menu in the chat input.
2. Select **GitHub** → **Connect project**.
3. Authorize the Lovable GitHub App when prompted.
4. Choose the GitHub account or organization where the repository should be created.
5. Click **Create Repository** to generate a new repository and sync your code.

Once connected, changes made in Lovable automatically push to GitHub, and changes pushed to GitHub from a local clone or another editor sync back to Lovable.

### Working locally with GitHub

After the repository is created, you can clone it locally:

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
cd YOUR_REPO_NAME
bun install
bun run dev
```

Make changes locally, commit them, and push to GitHub. Lovable will sync the changes automatically.

---

## Custom Domains

You can connect a custom domain after the project has been published for the first time.

### Add a custom domain

1. Publish the project to a Lovable domain first.
2. Open **Project Settings** → **Project** → **Domains**.
3. Click **Add custom domain** and follow the instructions to configure your DNS records.

Custom domains require a published site and may depend on your Lovable plan.

---

## Troubleshooting

### The development server does not start

- Make sure `bun` or `npm` is installed and available in your shell.
- Run `bun install` again to ensure all dependencies are present.
- Check that no other service is already using port `8080`.

### AI features return errors

- Verify that `LOVABLE_API_KEY` is set in your `.env` file.
- Confirm the key is valid and has access to the Lovable AI Gateway.
- Restart the dev server after changing environment variables.

### The build fails

- Check the terminal output for TypeScript or import errors.
- Make sure all server functions are declared correctly in `src/lib/ai.functions.ts`.
- Run `bun run lint` to identify common issues.

### Published site is not updated

- Open the publish dialog and click **Update** to deploy the latest frontend changes.
- Backend changes do not require clicking Update; they deploy automatically.

---

For more details, see the [Lovable documentation](https://docs.lovable.dev/).
