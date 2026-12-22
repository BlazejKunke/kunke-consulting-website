import assert from 'node:assert/strict';
import test from 'node:test';
import { existsSync, readFileSync } from 'node:fs';
import { buildHreflangLinks } from '../src/utils/locales.ts';

const read = (path: string) => readFileSync(new URL(path, import.meta.url), 'utf8');
const page = read('../src/components/CaseStudyPragmatiq.astro');
const site = new URL('https://kunkeconsulting.pl');

test('the case study is one language pair, from either side', () => {
  const pl = buildHreflangLinks('/case-study/pragmatiq/', site);
  assert.deepEqual(pl, buildHreflangLinks('/en/case-study/pragmatiq/', site));
  assert.equal(pl.length, 3);
});

test('both languages tell the same eight projects, and the totals add up', () => {
  // The English copy block comes first, the Polish one after "  : {".
  const [en, pl] = page.split(/const copy = en\n/)[1].split(/^ {2}: \{$/m);
  const results = (block: string) => [...block.matchAll(/\{ team: '[^']+', .*result: '(\w+)' \}/g)].map((m) => m[1]);
  assert.deepEqual(results(en), results(pl));
  assert.equal(results(pl).length, 8);
  // The page says seven succeeded, some only partly, and one was not completed.
  assert.equal(results(pl).filter((result) => result !== 'stopped').length, 7);
});

test('the homepages lead to the page, and the page still offers both reports', () => {
  assert.match(read('../src/pages/index.astro'), /href="\/case-study\/pragmatiq\/"/);
  assert.match(read('../src/pages/en/index.astro'), /href="\/en\/case-study\/pragmatiq\/"/);
  const pdfs = [...page.matchAll(/pdf: '([^']+)'/g)];
  assert.equal(pdfs.length, 2);
  for (const [, pdf] of pdfs) {
    assert.ok(existsSync(new URL(`../public${decodeURIComponent(pdf)}`, import.meta.url)), pdf);
  }
});
