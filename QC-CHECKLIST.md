# Beautiful Mindmap — QC Checklist (Sanji)

> Last run: 2026-12-23 · Version: v1.0.0

## ✅ Automated checks (verified)
- [x] **Build** — `prisma generate && next build` compiles clean (no TS/webpack errors)
- [x] **Deploy** — live at https://beautiful-mindmap-saas.vercel.app (HTTP 200)
- [x] **CSS applied** — Tailwind utilities now generating (23 KB CSS vs 3.8 KB before the fix)
- [x] **Footer version** — renders `Beautiful Mindmap · v1.0.0`
- [x] **No console JS errors** — only 3 resource 404s (below)

## ⚠️ Known issues
- [ ] **3 × 404 assets** — three referenced files return 404 (favicon / images). Minor — identify and add or remove.
- [ ] **Real-time collaboration** — not active on Vercel (needs long-running Node server: Railway/Render). Accepted for now.

## ❓ Needs manual testing (Jerrison)
- [ ] **Signup** — create account (tests Supabase Postgres + Prisma)
- [ ] **Login** — authenticate (tests `jose` JWT in `middleware.ts`)
- [ ] **Create mindmap** — add nodes / branches, save (tests cloud sync)
- [ ] **Export** — Markdown / DOCX / PPTX (the rewritten `pptxgenjs` + `docx` code)
- [ ] **Templates** — pick + use a template
- [ ] **Responsive** — desktop + mobile layout

## 📌 Versioning convention
- Single source of truth: **`version` field in `package.json`**
- Footer reads it automatically via `src/lib/version.ts`
- **Bump it for every change**: `npm version patch` (bugfix) or `npm version minor` (feature)
