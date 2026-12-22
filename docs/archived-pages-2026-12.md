# Pages taken down on 2026-12-22

Blaze's decision. Every address redirects; nothing was lost, and anything here
can be brought back from commit `5a50e8c`:

    git checkout 5a50e8c -- src/pages/talent.astro scripts/build-talent-og.mjs public/images/talent-og.png
    git checkout 5a50e8c -- src/content/blog/excel-tips.md

| Address | What it was | Now leads to |
| --- | --- | --- |
| `/blog/warsztaty-ai/` | January 2025 sales text: promised 2-4 hours saved a day, online courses, AI in Excel | `/` |
| `/blog/workshop-2025/` | Invitation to a workshop that is over | `/` |
| `/blog/excel-tips/` | Excel tips, no longer promoted | `/blog/` |
| `/blog/ai-changing-consulting/` | About 200 words of keywords | `/blog/` |
| `/talent/` | English recruiting page, on hold since the day it was added (2026-08-21) | `/en/` |

Bringing a page back means removing its two lines from `public/_redirects` as well,
because those rules win over the page.

Left up on purpose, not on his list: `grow-your-business` and `winning-team`.

## The essay translation

`/blog/maszyny-czulej-troski/` used to carry a full Polish translation of Dario
Amodei's essay "Machines of Loving Grace". The same day it became a short summary
with a link to the original, at the same address; Blaze approved the text. The
translation is in `fdab8ad`. Do not put it back without the author's permission.
