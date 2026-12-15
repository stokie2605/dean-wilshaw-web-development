# Design Systems Web

<!-- This file is Claude Code's memory for this repo. The Full Loop skills read and
     update it. Fill in every block: an empty block is an invitation to drift.
     Copy this file to your repo root as CLAUDE.md. -->

## What This Is

The website for Design Systems Web at designsystemsweb.co.uk. It is for trades and small service businesses looking for a website: it shows what Design Systems Web builds and turns visits into enquiries through a quote form, WhatsApp and a free Website Health Check that grades a visitor's own site.

## Stack

- Frontend: React 19, Vite 6, Tailwind CSS v4, TypeScript, React Router v7, Lucide icons
- Backend: Vercel serverless functions `api/quote.ts` and `api/health-check.ts` (60 second limit), Resend for email. `server.ts` (Express) runs the same routes locally
- Deployment: Vercel, from GitHub (`stokie2605/dean-wilshaw-web-development`)

## Current State

<!-- The Full Loop updates this block at the end of every session. -->
- Last session (2026-12-15): updated `/terms` in `src/components/TermsConditions.tsx` on branch `feat/payment-terms-update` with the 15 December 2026 date, staged payment terms (first payment to start, final payment on final approval cleared before go-live and handover, 7 working days preview approval, 7 day bank transfer invoices, pause on missed stage payment, no payment plans, separate written price for out-of-scope work), and updated cancellation wording using "first payment" instead of "deposit". Left Sections 7 and 10 untouched. Confirmed `src/components/HomeSections.tsx` needed no change.
- Working now: live at designsystemsweb.co.uk from `main`: the one page site, the Website Health Check on the home page and at `/check`, the quote form that emails through Resend with a `DSW` reference, and the `/privacy` and `/terms` pages
- Next up: Vercel preview check on `feat/payment-terms-update`, Claude `/bridge-review` verdict, and PR merge if Ship

## Do NOT Touch

<!-- Hard stops. plan-first refuses any plan that touches these. -->
- `.env` and `.env.local`: local secrets, never committed
- Vercel production secrets (`RESEND_API_KEY`, `PSI_API_KEY`): they live only in Vercel
- `main` directly: every change goes through a short lived branch and a pull request
- Live DNS records on Namecheap: they run the live site and business email, and only Dean changes them
- `.agents/rules-archive/`: retired rule files kept for the record. Never restore or edit one without Dean's approval

## Locked Decisions

<!-- Choices already committed to. architecture-brief and council-tech check against
     these. Reopening one is a deliberate act, not a side effect. -->
- Hosting: Vercel project `design-systems-web` (renamed from `dw-web-freelance`, 2026-12-03), built with `vite build` to `dist`
- Business name: always Design Systems Web (DSW). Never "Dean Wilshaw Web Development" or "Dean Wilshaw Web Studio". The GitHub repo keeps its existing name (moved from the retired brand rule file, 2026-12-03)
- Git: GitHub Flow from `main`: short lived `feat/<task-name>` branches, squash merged through a pull request, then deleted (Dean's global rules, 2026-12-02)
- Stack: the stack listed above. It matches Dean's default stack, and changing any part of it is a new decision for Dean
- Email and DNS: all site emails send from `dean@designsystemsweb.co.uk` with reply-to headers and colon subjects. DNS stays on Namecheap BasicDNS with ImprovMX forwarding and Resend sending records
- Site structure: one page agency site, phone first, in this order: hero with three interactive phone previews, free Website Health Check (also at `/check`, limited to 5 checks and 2 emails per hour per visitor), What you get, My work, Web apps, How it works, Questions and a closing call to action, plus `/privacy` and `/terms`
- Page heads: `/`, `/check`, `/privacy` and `/terms` each have their own HTML file with their own title and canonical (PR #18), so a change to the shared head goes in all four files
- Removed features stay removed (2026-10-17): live client work only in My work. Concept demos, the admin CRM, the pricing section and the AI chat tools stay removed, as do red neon, glowing cards and generic slate phone bezels. No prices on the site
- Copy and layout: multi column grids stack into a single column on phones. UK English. No em dashes, en dashes, spaced hyphens or decorative emojis in copy

## High-Risk Paths

<!-- Paths where plan-first auto-triggers the pre-execution council. -->
- `api/**`
- `server.ts`
- `vercel.json`
- `vite.config.ts`

## Open Risks

<!-- Appended by /review. Format: - date | severity | file:line | description | status -->

## Security

<!-- Written by /security-scan. Never put actual secrets or key values here. -->
Last scanned: 2026-12-15
Results: .env tracking PASS; secrets in code PASS; .gitignore PASS; gitleaks PASS
Open issues: None
