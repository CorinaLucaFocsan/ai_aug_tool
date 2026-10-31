@AGENTS.md

# Project Instructions

## Project
An AI design planner web app. Users paste a design project prompt, answer 3–5 AI questions one at a time, and get a short plan split into Discover, Define, Develop, and Deliver, which becomes a tracker with checkable tasks, scaffolds, and a days-remaining countdown.

## Stack
- Next.js, deployed on Vercel, Anthropic API called only from server routes.
- The API key is stored only in an environment variable and must never appear in client-side code.
- Data is saved in browser storage for now (no accounts or database).

## Rules
- Never add features, screens, or UI elements I didn't ask for. If something is unclear, ask first.
- Use the sketch-to-ui skill when I share a wireframe, and the process-logger skill when I ask to log a session.
