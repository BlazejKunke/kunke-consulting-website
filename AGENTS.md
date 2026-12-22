# ^Kunke Consulting website

This repository contains the production website of ^Kunke Consulting, available at https://kunkeconsulting.pl.

## Business and positioning

^Kunke Consulting helps companies across Poland adopt AI through practical training, implementation and ongoing AI projects. Its primary audience is business owners, managers and teams, particularly in small and medium-sized companies.

Preserve the current commercial positioning and service structure unless Blaze explicitly requests a change. Avoid introducing unrelated services, including standalone Excel training.

Keep communication practical, credible and accessible to business audiences. Prefer concrete examples, business applications and measurable outcomes over abstract explanations of AI or exaggerated marketing claims.

## Repository scope

This is a public business repository. Keep it focused on kunkeconsulting.pl.

If a request belongs in a separate project, flag that before starting and suggest an appropriate location. Keep unrelated experiments, personal projects, confidential information and private client materials out of this repository.

## Design and content

Preserve the existing visual identity and design language. Reuse established components and patterns where appropriate. Avoid unnecessary redesigns, generic AI-generated design conventions and changes unrelated to the requested work.

Consider readability, accessibility, mobile usability and page performance when making design decisions.

Protect the commercial credibility of ^Kunke Consulting. Do not invent client relationships, testimonials, results, credentials, partnerships or performance claims. Flag unsupported claims, inconsistent pricing and unintended changes to the scope of services.

Use the display brand `^Kunke Consulting`, including the caret.

## Languages, SEO and AI discoverability

Maintain two language versions:

- Polish as the primary language.
- American English at `/en/`, serving English-speaking customers in Poland.

Keep both versions consistent in design, content, commercial positioning and pricing. Use PLN and preserve Poland as the service area in both visible content and structured data.

Preserve existing language redirects and intentionally retained downloadable files. Use `src/utils/locales.ts` as the source of truth for supported languages.

Consider search visibility and AI discoverability when changing public content. Keep page titles, descriptions, canonical URLs, hreflang, structured data and machine-readable business information consistent.

When changing services, packages or pricing, check the corresponding information in `src/utils/webmcp.ts` so AI assistants receive accurate information.

Preserve established URLs and redirects where practical. Consider the consequences for existing search rankings, external links and previously distributed materials before removing or moving content.

## Contact and blog

Contact is email-only through `info@kunkeconsulting.pl`. Ask before introducing contact forms or additional contact channels. If restoring a previous form, consult `docs/contact-form-archive.md` and replace previously exposed credentials.

Keep the blog visually consistent with the homepage. Preserve the shared layout in `src/components/BlogShell.astro` and keep the Polish and English blog indexes aligned.

For blog publishing:

- Use the existing article categories and filtering conventions.
- Preserve the shared article URLs under `/blog/<slug>/`.
- Feature the newest article by default unless another article is explicitly pinned.
- Pin at most one article per language and keep translated pairs aligned.
- Avoid repeating the article title as an H1 in the Markdown body.

## Availability calendar

Consult `docs/availability-maintenance.md` before changing the availability system. It defines calendar interpretation, scheduling, protected dates, limited availability, publication rules and monitoring.

Preserve the existing automated daily refresh and independent freshness monitor. Recurring publication of availability data is authorized. Avoid introducing additional scheduled writers or approval requirements.

Maintain the four-month public window, the prepared rollover month and the existing three availability statuses. Keep both language versions consistent.

Protect calendar privacy. Publish only date-based availability information and necessary refresh timestamps. Never expose event details, participants, locations or private reasons for unavailability.

If calendar data cannot be retrieved reliably, preserve the previous snapshot and report the problem. A temporary failure should not disable future scheduled updates.

## Publishing and verification

Netlify automatically publishes the live website from GitHub `main`.

For requested website changes:

1. Confirm the repository, branch and intended changes.
2. Run the build and relevant checks.
3. Commit and push directly to `main`.
4. Wait for deployment and verify the affected public pages.
5. Briefly report what changed and what was verified.

Routine website changes do not require a separate branch, pull request, deployment preview or additional approval.

Match verification to the scope of the change. Inspect desktop and mobile layouts for visual changes. Check both language versions when shared content is affected. Pay particular attention to pricing, contact links, navigation and availability.

Seek approval for consequential actions that cannot be reliably reversed through Git, including domain or DNS changes, irreversible data deletion and sending communications to real people.

When a requested change makes existing project instructions outdated, flag the discrepancy and suggest updating the relevant documentation.
