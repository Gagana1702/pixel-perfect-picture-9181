# Mazdoori Saathi — Your Voice-Based Work & Wage Assistant

Mazdoori Saathi is a mobile-first work and wage notebook for daily-wage workers in India. Record workdays by voice or with a manual form, track payments received and pending, and review monthly earnings. Records and language preferences are stored in the browser on this device; the prototype needs no account, database, or API key.

## Run locally

Requirements: Node.js 22+ (or Bun).

```sh
bun install
bun run dev
```

Open the local address printed by Vite. With npm, use `npm install` and `npm run dev` instead.

## Voice support

Voice entry uses the browser's built-in speech recognition and speech synthesis. Support and language quality depend on the browser, operating system, and microphone permission. If recognition is unavailable or the device is offline, use the manual form. HTTPS is required for microphone access outside localhost.

## Local checks

```sh
bun run test
bun run build
```

## Docker deployment preparation

This project builds a TanStack Start server for the configured Cloudflare Workers target. The output is not a standalone Node server, so do not package it with a generic `node server.js` image. For local Docker-based development, use a Node 22 image, copy the project files, run `bun install --frozen-lockfile` (or `npm ci` when using a committed npm lockfile), expose port `5173`, and start `bun run dev -- --host 0.0.0.0`. For production, build and deploy with the configured Cloudflare-compatible workflow so the Worker runtime and static assets are packaged together.

## Demo records and privacy

First launch seeds sample workdays. Use **Clear sample data** on the overview screen to remove only those examples. New records remain in this browser's local storage and do not sync to another device. Clearing browser site data removes them.