# Cloudflare Workers Deployment Guide (OpenNext + Wrangler)

Practical deployment reference for the **Coach Rise — Joel Vassos Online Fitness Coach** Next.js website.

---

## 1. Deployment Architecture

```text
Next.js (App Router) → @opennextjs/cloudflare → Wrangler → Cloudflare Workers
```

- **Framework**: Existing Next.js App Router (`src/app/`), JavaScript & JSX only, Tailwind CSS v4.
- **Project / GitHub Repository Name**: `coach-rise-trainer`
- **Cloudflare Worker Name**: `coachvassos`
- **Expected Public URL**: `https://coachvassos.workers.dev`
- **Adapter**: Official `@opennextjs/cloudflare` adapter compiles the Next.js build into a Cloudflare Workers bundle (`.open-next/worker.js`) and static edge assets (`.open-next/assets/`).
- **Runtime**: Cloudflare Workers (`workerd`) with `nodejs_compat` and `global_fetch_strictly_public`.
- **Rendering**: Existing pages (`/` and `/_not-found`) remain statically prerendered (`○ Static`) and served via Cloudflare's `ASSETS` binding, while the Worker runtime stays ready for future server-side Next.js Route Handlers.
- **No Extra Paid/Account-Specific Services Required**: No R2 bucket, KV namespace, D1 database, or Cloudflare Images binding is required to deploy this project.

---

## 2. Verified Installed Versions

Verified locally on **2026-12-15** in `C:\Users\R.F\.gemini\antigravity\scratch\coach-rise-trainer`:

| Tool / Package | `package.json` Spec | Exact Installed Version | Dependency Type |
| :--- | :--- | :--- | :--- |
| **Next.js** (`next`) | `^15.5.7` | **`15.5.29`** | `dependencies` |
| **React** (`react`) | `^19.0.0` | **`19.3.1`** | `dependencies` |
| **React DOM** (`react-dom`) | `^19.0.0` | **`19.3.1`** | `dependencies` |
| **Tailwind CSS** (`tailwindcss`) | `^4.1.0` | **`4.3.5`** | `devDependencies` |
| **OpenNext Cloudflare** (`@opennextjs/cloudflare`) | `^1.21.0` | **`1.21.0`** | `dependencies` |
| **Wrangler CLI** (`wrangler`) | `^4.173.1` | **`4.173.1`** | `devDependencies` |
| **Node.js** (local runtime) | — | **`v24.21.0`** | System (`wrangler` requires `>=22.19.0`) |
| **npm** (local package manager) | — | **`11.19.0`** | System |

Compatibility note: `@opennextjs/cloudflare@1.21.0` declares peer dependency `next: ">=15.5.29 <16 || >=16.4.5"` and `wrangler: "^4.160.1"`. No Next.js or React upgrade was required.

---

## 3. Configuration Files Explained

| File | Purpose |
| :--- | :--- |
| `wrangler.jsonc` | Root Wrangler Worker configuration: sets Worker `name` (`coachvassos`), entry point (`.open-next/worker.js`), `compatibility_date` (`2026-12-08`), `compatibility_flags` (`nodejs_compat`, `global_fetch_strictly_public`), static `assets` (`.open-next/assets` → `ASSETS`), and self-reference binding (`WORKER_SELF_REFERENCE` → `coachvassos`). Contains zero account IDs, custom domains, or secrets. |
| `open-next.config.ts` | Official infrastructure-only OpenNext configuration calling `defineCloudflareConfig({})` with no mandatory remote R2/KV bindings. Application source code under `src/` remains 100% JavaScript / JSX. |
| `next.config.mjs` | Preserves existing Next.js configuration (`outputFileTracingRoot`, `outputFileTracingExcludes`, `images.formats`) and calls `initOpenNextCloudflareForDev()` from `@opennextjs/cloudflare` for local development integration. |
| `.dev.vars` | Local-only Wrangler development environment file (`NEXTJS_ENV=development`). Ignored by Git so secrets are never committed. |
| `.dev.vars.example` | Committed template showing the non-secret `NEXTJS_ENV=development` variable for fresh clones. |
| `public/_headers` | Cloudflare Static Assets caching rule applying `Cache-Control: public,max-age=31536000,immutable` exclusively to fingerprinted `/_next/static/*` assets (HTML routes and unversioned files are not marked immutable). |
| `.gitignore` | Updated to ignore `.open-next`, `.wrangler`, and `.dev.vars*` (while allowing `!.dev.vars.example`). |
| `package.json` | Adds `preview`, `deploy`, `upload`, and `cf-typegen` scripts while preserving `dev`, `build`, `start`, and `lint`. |

---

## 4. Local Commands

| Task | Command | Notes |
| :--- | :--- | :--- |
| Install exact dependencies from lockfile | `npm ci` | Use in CI/CD or fresh clones; use `npm install` for local updates. |
| Local Next.js development server | `npm run dev` | Standard Next.js dev workflow (`next dev`). |
| Normal Next.js production build | `npm run build` | Runs `next build` and outputs `.next/`. |
| Build OpenNext Worker bundle only | `npx opennextjs-cloudflare build` | Runs `next build` and generates `.open-next/worker.js` + `.open-next/assets/`. |
| Build & preview in local Cloudflare Workers runtime | `npm run preview` | Runs `opennextjs-cloudflare build && opennextjs-cloudflare preview` (`workerd` on `http://127.0.0.1:8787`). |
| Validate Worker config & bundle without deploying | `npx wrangler deploy --dry-run` | Verifies bindings, assets, and Worker bundle size offline without touching your Cloudflare account. |
| Deploy live to Cloudflare Workers (CLI) | `npm run deploy` | Runs `opennextjs-cloudflare build && opennextjs-cloudflare deploy` (requires Cloudflare login). |
| Upload staged Worker version without routing live traffic | `npm run upload` | Runs `opennextjs-cloudflare build && opennextjs-cloudflare upload` (uses `wrangler versions upload` for gradual rollouts; requires Cloudflare login). |
| Generate Cloudflare env types (optional) | `npm run cf-typegen` | Runs `wrangler types --env-interface CloudflareEnv cloudflare-env.d.ts` if needed in future server-side phases. |

> **Windows Note**: OpenNext displays an informational warning on Windows recommending WSL for optimal local performance. Local builds and `workerd` preview passed cleanly on Windows during verification, and Cloudflare's hosted Git build pipeline runs natively on Linux.

---

## 5. Preparing & Pushing to GitHub

Before deploying via Cloudflare's Git integration:

1. **Open the workspace in VS Code**: `C:\Users\R.F\.gemini\antigravity\scratch\coach-rise-trainer`.
2. **Review your working tree** in Source Control (or run `git status --short`).
   - **Important — Preserve Pre-Existing Changes**: Your workspace already contains three pre-existing uncommitted changes from earlier media/inventory work:
     - `docs/ASSET_INVENTORY.md`
     - `src/config/media.js`
     - `public/images/programs/online-coaching.jpg`
   - Do **not** discard these files; review and include them in your commit (or commit them separately first) alongside the Cloudflare setup files.
   - Verify `.open-next/`, `.wrangler/`, and `.dev.vars` are **not** shown as untracked/staged (they are ignored by `.gitignore`).
3. **Stage the intended project files** in VS Code Source Control (or `git add ...`).
4. **Commit** with a clear message (for example, `feat: configure Cloudflare Workers OpenNext deployment`).
5. **Push to your GitHub repository** (`git remote add origin <your-repo-url>` if not yet linked, then `git push -u origin main`).

---

## 6. Deploying to Cloudflare Workers

### Responsibility Boundary Overview

| Action | Requires Cloudflare Login? | Requires GitHub Auth? | Notes |
| :--- | :---: | :---: | :--- |
| Local `npm run build`, `npm run preview`, `npx wrangler deploy --dry-run` | No | No | Fully offline/local verification. |
| Pushing repository to GitHub | No | Yes (GitHub) | Performed by you in VS Code / Git. |
| Connecting GitHub repo in Cloudflare Dashboard | Yes | Yes (Cloudflare ↔ GitHub OAuth) | Account-level dashboard step. |
| Selecting Worker name / production branch / custom domain | Yes | No | Account-level Cloudflare Workers configuration. |
| CLI deployment (`npx wrangler login` + `npm run deploy`) | Yes | No | Alternative direct CLI deployment. |

### Option A — Recommended: GitHub Integration in Cloudflare Workers Dashboard

1. Sign in to the **Cloudflare Dashboard** and go to **Compute (Workers) → Workers & Pages**.
2. Click **Create** → **Workers** → **Import a repository** (or **Continue with GitHub**).
3. Authorize Cloudflare to access your GitHub account/repository and select your `coach-rise-trainer` repository.
4. Configure the build settings if Cloudflare prompts for them:
   - **Project / Worker Name**: `coachvassos` (must match `name` and `WORKER_SELF_REFERENCE.service` in `wrangler.jsonc`)
   - **Production Branch**: `main` (or your default branch)
   - **Build command**: `npx opennextjs-cloudflare build`
   - **Deploy command**: `npx opennextjs-cloudflare deploy` *(or `npx wrangler deploy` — `opennextjs-cloudflare deploy` is recommended because it also populates OpenNext cache hooks if added later)*
   - **Root directory**: `/` (leave empty / repository root)
   - **Node.js version**: Cloudflare Workers Builds uses a modern Node.js version; if needed, set environment variable `NODE_VERSION=22` (or `24`).
5. Click **Save and Deploy**.
6. Once the build finishes, Cloudflare publishes your live Worker at `https://coachvassos.workers.dev` (and you can optionally attach a custom domain later in the Worker's **Settings → Domains & Routes**).

### Option B — Alternative: Direct CLI Deployment from Your Machine

1. Authenticate Wrangler with your Cloudflare account:
   ```bash
   npx wrangler login
   ```
2. Build and deploy:
   ```bash
   npm run deploy
   ```
3. Wrangler deploys the `coachvassos` Worker and prints your live URL (`https://coachvassos.workers.dev`).

---

## 7. Future Server-Side Form Integration Readiness

The `#contact` coaching application form currently runs in **portfolio-demo mode** (client-side validation and in-memory confirmation only; zero external transmission).

Because this project uses **Next.js App Router + OpenNext on Cloudflare Workers** (rather than a static-only `output: 'export'`):

- In a future phase, you can add a Next.js Route Handler (for example, `src/app/api/apply/route.js`) running on Cloudflare Workers' `nodejs_compat` runtime.
- That server-side handler can securely validate submissions, write rows to **Google Sheets**, and send **coach email notifications** using Cloudflare Workers **Secrets** (`npx wrangler secret put ...` or Dashboard **Settings → Variables and Secrets**) — without exposing API keys in client-side JavaScript and without changing the deployment architecture.
- Existing marketing pages (`/`) remain statically prerendered for fast edge delivery.
