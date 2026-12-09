# MediSafe Pharma — Side-effect reporting (demo)

A small React site where people report a suspected drug side effect for **MediSafe Pharma**, a
fictional company. Reports go to a Vercel Serverless Function, which validates them and forwards
them to a self-hosted **n8n** webhook. The browser never calls n8n directly.

> **Demo project. Please do not submit real patient data.**

## Stack

- Vite + React + TypeScript (strict), Tailwind CSS v4
- react-hook-form + zod (one schema in `src/lib/schema.ts`, used by the form **and** the API)
- React Router (`/`, `/thank-you`, 404)
- Vercel Serverless Function `api/submit-report.ts` (proxy to n8n)

## Project structure

```
.
├── api/
│   ├── submit-report.ts      # POST proxy: validate → forward to n8n (or mock)
│   └── tsconfig.json         # NodeNext config for the function
├── public/favicon.svg
├── samples/sample-payload.json
├── src/
│   ├── components/
│   │   ├── form/             # ReportForm, FormField, ErrorBanner, CharCount, helpers
│   │   ├── DemoBanner.tsx  Layout.tsx  SiteHeader.tsx  SiteFooter.tsx  Logo.tsx  Spinner.tsx  ScrollToTop.tsx
│   ├── lib/
│   │   ├── schema.ts         # zod schemas + types (shared with api/)
│   │   ├── api.ts            # buildPayload() + submitReport() client
│   │   ├── id.ts             # UUID generator
│   │   └── useDocumentTitle.ts
│   ├── pages/                # HomePage, ThankYouPage, NotFoundPage, CenteredMessage
│   ├── App.tsx  main.tsx  index.css
├── .env.example
├── index.html
├── vercel.json               # SPA rewrites, function config, security headers
└── vite.config.ts
```

## Run locally

Requires Node 20+.

```bash
npm install
```

**Simplest: frontend + API with Vite** (hot reload). A dev-only plugin in `vite.config.ts` serves
`/api/submit-report` from the same `api/submit-report.ts` handler and reads `N8N_*` vars from
`.env.local`:

```bash
npm run dev            # http://localhost:5173
```

**Alternative: Vercel's own runtime.** On Windows this needs Developer Mode, because `vercel dev`
creates symlinks:

```bash
npm i -g vercel
cp .env.example .env.local    # optional; leave N8N_WEBHOOK_URL empty for mock mode
vercel dev                    # http://localhost:3000
```

The first `vercel dev` asks you to link or create a Vercel project.

### Mock mode

If `N8N_WEBHOOK_URL` is **not** set, the API does not forward anything. It logs the validated
payload to the terminal and returns `{ "case_ref": "AE-DEMO-1234" }`. This lets you try the whole
flow without n8n.

### Other scripts

```bash
npm run build      # type-check (app, vite config, api) + production build to dist/
npm run typecheck  # type-check only
npm run preview    # serve dist/ (static only, no /api)
```

## Environment variables

| Name                 | Required | Description |
| -------------------- | -------- | ----------- |
| `N8N_WEBHOOK_URL`    | No\*     | Production URL of your n8n Webhook node. Empty means mock mode. |
| `N8N_WEBHOOK_SECRET` | Recommended | Sent as header `X-Webhook-Secret`. Never logged or returned. |

\* Required in production; without it, nothing reaches n8n.

These variables are server-only. Do **not** prefix them with `VITE_`, because that would put them
in the browser bundle.

## n8n setup

1. Add a **Webhook** node: method `POST`, response mode **"Using 'Respond to Webhook' node"**.
2. Authentication: **Header Auth**, header name `X-Webhook-Secret`, value = your secret.
3. Process the report as you wish, for example by writing a row and generating a case number.
4. End with **Respond to Webhook** returning JSON: `{ "case_ref": "AE-0007" }`.

If n8n replies without a `case_ref`, the user sees the `submission_id` instead. If n8n returns
an error or takes longer than **15 s**, the API returns **502** with a friendly message. The form
keeps the user's data and offers **Retry**. A retry of unchanged data reuses the same
`submission_id`, so n8n can de-duplicate on it.

Example payload: [`samples/sample-payload.json`](samples/sample-payload.json). To test your
workflow directly:

```bash
curl -X POST "$N8N_WEBHOOK_URL" \
  -H "Content-Type: application/json" \
  -H "X-Webhook-Secret: $N8N_WEBHOOK_SECRET" \
  --data @samples/sample-payload.json
```

## API contract: `POST /api/submit-report`

| Status | Body | When |
| ------ | ---- | ---- |
| 200 | `{ "case_ref": "AE-0007" }` | Forwarded (or mock mode) |
| 400 | `{ "error": "...", "field_errors": { "patient_age": ["..."] } }` | zod validation failed |
| 405 | `{ "error": "Method not allowed" }` | Not a POST |
| 502 | `{ "error": "We could not submit your report right now..." }` | n8n error or timeout |

## Deploy to Vercel

**Dashboard:** push the repo to GitHub, then go to vercel.com → **Add New → Project** and import
it. The framework is detected as **Vite**. Add the env vars under **Settings → Environment
Variables** and deploy.

**CLI:**

```bash
vercel link
vercel env add N8N_WEBHOOK_URL production
vercel env add N8N_WEBHOOK_SECRET production
vercel --prod
```

After changing env vars, redeploy so they take effect. `vercel.json` rewrites every non-`/api`
route to `index.html`, so `/thank-you` and unknown URLs (404 page) still work after a refresh.

Your n8n instance must be reachable over HTTPS from Vercel's servers. A `localhost` n8n will not
work from a deployed site; use a public URL or a tunnel.
