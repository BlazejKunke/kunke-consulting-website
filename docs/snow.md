# Snow

Added 2026-12-24 on both homepages, at Blaze's idea: a small snowflake key in
the header, next to the moon, that lets it snow behind the page. Meant as a
quiet winter detail for whoever finds it, not as a decoration everybody gets.

Everything is in `src/components/SnowToggle.astro`, passed into the header by
the two homepages only. The blog and the other pages do not load any of it.

- **Off by default, on every visit.** The choice is not stored, on purpose: no
  new browser storage means nothing to add to the privacy policy. Changing the
  language or reloading starts without snow.
- **Seasonal by itself.** The key shows from 1 December to the end of February,
  by the visitor's own clock, and is hidden the rest of the year. It comes back
  next December without anybody touching the site. To change the season, edit
  the month check in the component; `tests/snow.test.ts` pins it.
- **Behind the content.** The canvas sits at `z-index: -1`, above the page
  ground and below text, cards and photographs. In dark mode the flakes are
  the same colour as the text, so the whole layer is held at 60%.
- **Costs nothing when off.** The canvas is created on the first press and
  removed again after it fades out. When on, flakes are capped at 110.
- **Reduced motion** gives still flakes. Print and the robot view give none.
