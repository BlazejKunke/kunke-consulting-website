# Case study pages

`/case-study/pragmatiq/` and `/en/case-study/pragmatiq/`, added 2026-12-22.
Both languages live in `src/components/CaseStudyPragmatiq.astro`.

## Where the facts come from

Only from the report PragmatIQ and ^Kunke Consulting published together in 2025:
`public/Raport-AI-w-PragmatIQ.pdf` (Polish, 13 pages) and its English translation
(15 pages). The page may shorten the report but never go further than it does.
The one quote, by Magdalena Krolczyk, is word for word from both versions.

Seven of the eight projects count as successful because the report counts "partial
success" (tax documents) with them. The eighth, LinkedIn posts, was not completed.
`npm test` checks that the rows still add up to the numbers at the top.

Blaze approved the Polish text from a preview on 2026-12-22 and asked to let
PragmatIQ know about the page himself. If they want a change, change it.

## The logo

`public/images/pragmatiq-wordmark.webp` is the lettering from their own logo file
with the yellow ground removed. It is used as a mask, so the page can draw it in
dark ink on the light theme and in parchment on the dark one. It replaced a photo
on the homepage panel that showed a different client's office (PDO, a printing
house, with its sign on the wall). A real photo from PragmatIQ would be better if
they ever send one.

## Adding another case study

Same address pattern, `/case-study/<client>/` and `/en/case-study/<client>/`, and
register the pair in `src/utils/locales.ts`. There is no `/case-study/` index yet;
`public/_redirects` sends it to the homepage with a temporary redirect, so it can
become a real page once there are two.
