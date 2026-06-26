# demo-janopad

A demo doctor platform built with **React + TypeScript + Vite** that consumes the
published private package [`@janohealth/janopad`](https://github.com/janohealth/janopad)
for its prescription notepad.

## What's inside

- **Home** (`/`) — landing page for the Jano Health doctor platform
- **Doctor registration** (`/register`) — create a doctor profile (saved locally)
- **Dashboard** (`/dashboard`) — the doctor's environment with action tiles
- **Notepad** (`/notepad`) — the full prescription notepad, rendered by
  `<JanoPad />` from the package

The doctor environment, routing, registration and landing page are this app's
own code. The notepad itself comes entirely from the package.

## Run it

This app installs a package from **GitHub Packages**, so you need a GitHub token
with `read:packages` access to the `janohealth` org.

```bash
# 1. Export a token (or put it in your shell profile)
export GITHUB_TOKEN=$(gh auth token)

# 2. Install (the .npmrc routes @janohealth to GitHub Packages)
npm install

# 3. Start the dev server
npm run dev
```

## How the package is used

```tsx
// src/pages/Notepad.tsx
import { JanoPad } from '@janohealth/janopad';
import '@janohealth/janopad/styles';

<JanoPad
  patientId="demo-patient"
  onSave={(draft) => console.log('saved', draft)}
  onAiAction={async (action, text) => callYourAI(action, text)}
/>
```

That single component provides slash-command templates, inline clinical chips,
`@`-mentions, voice dictation and AI actions.
