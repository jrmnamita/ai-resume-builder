# 🤖 ResumeAI — AI Resume Builder

A production-ready, **100% serverless** AI resume builder. Users fill out a simple form, click **Generate Resume**, and AI rewrites everything professionally — perfect grammar, powerful action verbs, ATS-friendly wording — then they download a beautiful A4 PDF.

**No database. No auth. No servers. Nothing stored.** The resume exists only for the lifetime of a single request.

## Architecture

```
Browser (React + TS + Vite + Tailwind)
        │  POST /.netlify/functions/generate-resume
        ▼
Netlify Function (serverless)          ← API key lives ONLY here (env vars)
        │  POST {NGROK_GATEWAY_URL}/chat/completions
        ▼
ngrok AI Gateway (cloud)               ← OpenAI-compatible, no local machine needed
        │
        ▼
JSON response → rendered resume → Print/PDF
```

The frontend **never** calls the AI directly. Secrets never reach the client.

## Project structure

```
├── index.html                  # SEO meta, OG/Twitter cards, dark-mode boot script
├── netlify.toml                # Build config, functions dir, SPA redirect
├── netlify/functions/
│   └── generate-resume.mts    # Serverless backend: validation, sanitization,
│                               #   payload limits, AI Gateway call, JSON normalization
├── public/                     # favicon.svg, robots.txt, sitemap.xml
└── src/
    ├── main.tsx               # React entry point
    ├── App.tsx                # Shell: header, theme, view switching, error boundary
    ├── index.css              # Tailwind layers + A4 print CSS
    ├── pages/                 # Route-level views
    │   ├── LandingPage.tsx    # SaaS landing: hero, features, how-it-works, CTA
    │   └── BuilderPage.tsx    # Form → loading → result orchestration (lazy-loaded)
    ├── components/
    │   ├── common/            # Reusable UI: Field, SectionCard, ThemeToggle, ErrorBoundary
    │   ├── builder/           # One component per form section (personal, experience,
    │   │                      #   education, skills, projects, extras)
    │   └── resume/            # ResumePreview — the printable A4 resume sheet
    ├── hooks/                 # useDarkMode, useResumeForm (typed form state)
    ├── services/              # aiService — the ONLY client↔backend bridge
    │                          #   (timeout, retries with backoff, typed errors)
    ├── types/                 # Shared ResumeData / EnhancedResume types
    └── utils/                 # validation, sanitization, id + empty-state factories
```

**Why each folder exists:** `pages/` holds route-level screens; `components/` holds reusable UI split by domain; `hooks/` isolates stateful logic from rendering; `services/` isolates network I/O so components never fetch directly; `types/` guarantees one shared contract between frontend and function; `utils/` holds pure functions that are trivial to test.

## Getting started (local)

```bash
# 1. Install
npm install

# 2. Configure secrets (never committed)
cp .env.example .env
#    → put your real NGROK_API_KEY in .env

# 3. Run locally WITH the serverless function
npx netlify-cli dev
#    App:      http://localhost:8888
#    Function: http://localhost:8888/.netlify/functions/generate-resume

# (plain `npm run dev` also works, but the AI call needs `netlify dev`)
```

## Environment variables

| Variable            | Required | Default                        | Description                                   |
| ------------------- | -------- | ------------------------------ | --------------------------------------------- |
| `NGROK_API_KEY`     | ✅       | —                              | ngrok AI Gateway access key (`ng-xxxxx-…`)    |
| `NGROK_GATEWAY_URL` | ❌       | `https://gateway.ngrok.ai/v1`  | Gateway base URL                              |
| `AI_MODEL`          | ❌       | `gpt-4o-mini`                  | Model served through the gateway              |

Get your key at **dashboard.ngrok.com → AI Gateway → API Keys**. Requests are billed through your ngrok credits — no OpenAI account needed.

## Build

```bash
npm run build      # type-checks (tsc -b) then bundles with Vite → dist/
npm run preview    # serve the production build locally
```

## Deploying to Netlify

**Option A — CLI:**

```bash
npm i -g netlify-cli
netlify login
netlify init                       # create/link the site
netlify env:set NGROK_API_KEY ng-xxxxx-...
netlify deploy --prod              # builds via netlify.toml and deploys
```

**Option B — Git:** push to GitHub, "Import from Git" in Netlify, add the env vars under **Site configuration → Environment variables**, deploy. `netlify.toml` handles the rest.

## Security notes

- API keys exist **only** in Netlify env vars — never in the bundle, never in the browser.
- All input is validated client-side and re-validated + sanitized server-side (control characters stripped, string/array/depth limits, 40 KB payload cap).
- The system prompt instructs the model to treat resume content strictly as data (prompt-injection hardening) and to never fabricate facts.
- Responses are normalized to a strict schema — malformed AI output can never crash the UI.
- `Cache-Control: no-store` on API responses; nothing is persisted anywhere.

## Testing guide

- **Function unit tests:** bundle with esbuild, mock `globalThis.fetch`, assert the handler's status codes (503 no key, 200 success, 429 rate limit, 502 garbage reply, 413 oversize).
- **E2E:** serve `dist/`, mock `/.netlify/functions/generate-resume` with Playwright's `page.route`, then walk the full flow: landing → dark mode → builder → validation → generate → result → PDF → error states.
- **Manual smoke test after deploy:** open the site, generate with one job entry, confirm PDF layout in the print dialog.

## Future improvements

- Multiple resume templates (modern / classic / compact) with a template picker
- Cover-letter generator using the same gateway
- Multi-language output (e.g., Filipino/English toggle)
- Server-side PDF rendering for pixel-identical downloads across browsers
- Rate limiting per IP on the function (e.g., sliding window) for public launches
- Optional import from LinkedIn profile / existing PDF resume
