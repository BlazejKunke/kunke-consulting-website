# Instructions for Codex

## What this business sells

^Kunke Consulting sells two things: **AI workshops** (in-person, hands-on training for teams) and **AI advisory** (helping small and mid-sized companies find where AI fits, then implementing it). That is the entire public message — keep it simple and keep it to those two.

Blaze occasionally takes other work, such as "Excel + AI" or "Intro to Excel", but does not promote it publicly. Do not add Excel training, spreadsheet services or any other side offering to the site, its metadata, its structured data or its copy. Earlier versions of this site did market Excel training; that positioning is retired and `/ai-excel` redirects to the homepage. Ask before reintroducing anything of the sort.

The audience is Polish SMEs and their English-speaking equivalents.

## Communication

- Błażej “Blaze” Kunke is a business and economics founder, not a senior developer. He sometimes builds games, websites and small experiments as side projects alongside genuinely important work like kunkeconsulting.pl. He has a good basic understanding of technology, but do not assume he follows advanced developer concepts or vocabulary. Use plain words and leave the jargon out unless it is carrying real weight.
- He is quick and pushes back well, so he does not need protecting from decisions. State the consequence in business terms instead: this is public, this goes live in thirty seconds, this cannot be undone, this sits in a repository clients can read.
- Lead with the outcome and use plain language. Avoid command-line jargon unless it is required to explain a genuine blocker.
- Do not ask Blaze to choose installation tools or authentication methods when Codex can safely make and execute the normal choice.
- If setup is safe and within the requested task, handle it. If it needs meaningful new permission or carries material risk, explain that briefly and ask only for the specific approval required.

## Say when something belongs somewhere else

Because Blaze is not a developer, he will not always notice when a request lands work in the wrong place, and he is relying on you to notice for him. Being proactive about this is part of the job, not a nicety.

In September 2026 he asked for a metro-building game. The session had been opened against this repository, so the game was built here on a branch and he was asked whether to merge it. He had to point out himself that a joke game with station names like "Ol' Hogs Arse" had no business in the public repository of his consulting company, and that it should have had its own repo. He was right, and it should have been said in the first reply. It now lives in `BlazejKunke/metro-game`.

- If the work is not the website, say so in one line before starting, and name where it should go instead. A game, an art project, a tool, an experiment, a client deliverable: none of them belong in this repository.
- "Which branch?" is the wrong question when the real question is "which repository?". Never offer to merge something that should not have been here.
- If you cannot create the right home yourself, say plainly which buttons he needs to press, and do everything else.
- Assume this repository is public and that clients read it, because both are true.

## Website publishing

- Preserve the existing repository and deployment workflow. Netlify publishes the live site from GitHub `main`.
- Reuse existing authorization before requesting a login or installation.
- Normal Git access uses the HTTPS remote and credentials stored in the macOS Keychain. Try normal `git fetch` and `git push` first.
- The GitHub CLI is an optional fallback. Its login is separate from normal Git access; a signed-out CLI does not mean GitHub access is unavailable.
- Never install GitHub tooling or request reauthorization solely because the optional CLI is unavailable or signed out.
- If GitHub reauthorization is truly unavoidable, use Blaze’s personal Chrome profile and explain the reason in plain language.

### Ship straight to `main`

Blaze decided this in July 2026, replacing the earlier branch-and-pull-request
rule. He is the sole owner of this site, does not read code, and treats Git
history as the safety net: a bad change gets reverted, not prevented.

- When Blaze asks for a change, make it, commit it, and push it to `main`. Do not create a branch, open a pull request, or ask him to approve a diff.
- Do not offer Netlify deploy previews or ask him to review anything before it goes live. He checks the live site like any other visitor.
- Still run the build before pushing. Speed is the goal; shipping something that does not compile is not speed.
- After pushing, wait for the Netlify deploy and verify the affected public URLs yourself, then report what you checked. This replaces his review — it does not get skipped.
- Ask first only where reverting does not actually undo the damage: deleting things not recoverable from Git, anything touching the domain or DNS, or anything sending mail to real people. Ordinary page and content changes are never in this category.

## Availability calendar

- Do not display earlier months or a public archive. Remove expired months from the page when the four-month window rolls forward.
- Display four months: the current month in Europe/Warsaw and the following three, including across year boundaries. Maintain a fifth prepared month for rollover, without displaying it early. Refresh every date in all five months from both calendars once daily at 06:00 Europe/Warsaw. Use getPreparedAvailabilityMonths from src/utils/availabilityWindow.ts for the maintained range.
- Keep the existing cloud updater, "Refresh kunkeconsulting.pl availability", as the only scheduled writer. Keep once-daily updates and no extra publication gate. On 11 November 2026 Blaze approved one independent read-only freshness monitor, replacing the earlier decision against a separate monitor. See docs/availability-maintenance.md for the approved process.
- Recurring publication of date/status pairs is authorized. Earlier instructions to avoid website edits during a specific maintenance turn do not revoke that recurring authorization. Respect later explicit changes or stop requests. A temporary source failure preserves the snapshot and timestamps; report it without disabling future runs. Respect genuine approval or safety blocks and report the exact blocked action instead of bypassing them.
- Every December 20 through January 3, inclusive, is unavailable. Preserve isAvailabilityProtectedDate and availabilityProtectedRanges in src/content/availability.ts. Add or change additional protected ranges only when Blaze explicitly requests them; retain them during calendar refreshes. Never publish private reasons for a protection.
- Use exactly three public availability statuses: available, partially available and unavailable. Do not add a fourth "ask about availability" status or legend item. If a month lacks future date entries, show a short month-level notice that its availability has not been published yet; never infer that an unknown date is free or busy. Keep only day statuses in the public availability data.

- Sundays are always unavailable, regardless of calendar entries. Blaze does not offer Sunday work. This rule replaces the earlier rule that allowed partially available Sundays.
- Preserve the Sunday guard in `isAvailabilityWorkingDay` in `src/content/availability.ts`. Both language versions must show Sundays as unavailable even if a date entry is accidentally marked available or partially available.
- Saturdays retain the existing rule: unavailable if blocked, otherwise partially available; never fully available.
- The daily updater must keep every Sunday entry unavailable and preserve the shared Polish and English routes.

## English website

- Maintain one English version at `/en/`; `/uk/` and `/us/` redirect to it.
- Use American English for English copy.
- `/en/` is an English translation of the Polish homepage, not a separate global offer. It mirrors the Polish homepage `src/pages/index.astro` — same design, section order and mailto-only contact — and its copy, pricing and positioning should track the Polish page. Blaze decided this in July 2026, replacing the earlier worldwide-English positioning.
- Show prices in PLN, matching the Polish page. The earlier `$1,500 USD` / priced-on-request rule no longer applies.
- The offer is in-person training based in Poznań, serving Poland. Keep metadata consistent with that (`areaServed: 'PL'`); do not restore a worldwide service area while the visible copy describes in-person delivery in Poland.
- `src/pages/en/index.astro` is standalone: it does not use a shared layout or `global.css`, and carries its own hreflang, Open Graph, GTM, JSON-LD and cookie-banner tokens. Components that rely on `global.css` design tokens need those tokens redeclared on the page.

## Contact

- The site is mailto-only. Every call to action opens an email to `info@kunkeconsulting.pl`; do not add a contact form without asking. One form existed from 2026-11-13 to 2026-11-16, on a conference handout page at `/pkg/`; it is retired and written up in `docs/pkg-event-page.md`.
- The old `ContactForm.astro` and its Google Apps Script wiring are documented in `docs/contact-form-archive.md`, including how to recover the file from Git. Its endpoint and shared secret were public, so rotate both if the form is ever revived.

## Retired languages

- French and Dutch were retired in July 2026. `/fr/` and `/nl/` 301 to `/en/`; their pages and their sixteen dedicated components are deleted. Do not recreate them.
- `src/utils/locales.ts` is the single source for hreflang alternates, the language switcher and the sitemap locales — the site now declares Polish and English only. Adding a language means adding it there, not just adding a page.
- The French PDFs in `public/` (`Transformation-IA-PragmatIQ-Expertise-et-Performance.pdf`, `PytAInIQ-Report-French.pdf`) are deliberately kept and still downloadable, in case they were shared directly. They are no longer linked from any page.

## Blog

- The blog runs on the homepage design, imported from the Claude Design project "Blog ^Kunke Consulting.dc.html" in July 2026. Like the homepages it avoids `BaseLayout` and `global.css`, which would override the type scale.
- `src/components/BlogShell.astro` owns the shared chrome: the `--kc-*` tokens, the sticky header, the one-line footer, the index hero and the featured card. Both blog indexes and the article template render through it, so a change there hits all of them.
- `src/pages/blog/index.astro` (Polish) and `src/pages/en/blog/index.astro` (English) mirror each other — keep them in sync. Articles themselves are shared and live at `/blog/<slug>/` in both languages, rendered by `src/pages/blog/[slug].astro`.
- Blaze chose homepage chrome over the design's own dark green PL/EN strip and four-column footer, so blog and homepage match. The design's newsletter block is left out until there is a list to sign people up to.
- Posts carry a `category:` (`implementation` / `strategy` / `tools` / `practice`) that drives the index filter chips; `src/utils/blog.ts` maps it to Polish and English labels and falls back to a tag lookup when the field is missing.
- The featured slot shows the newest post unless one carries `featured: true` in its frontmatter. Pin at most one post per language and pin both halves of a PL/EN pair; unpin when Blaze wants newest-first back.
- Do not repeat the post title as an `# H1` in the markdown body — the title band already renders it, and a second H1 hurts SEO.
