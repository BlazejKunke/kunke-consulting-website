import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const read = (path: string) => readFileSync(new URL(path, import.meta.url), 'utf8');
const component = read('../src/components/SnowToggle.astro');
const seasonScript = component.match(/<script is:inline>([\s\S]*?)<\/script>/)![1];

const shownInMonth = (month: number) => {
  const key = { hidden: true };
  vm.runInNewContext(seasonScript, {
    Date: class { getMonth() { return month; } },
    document: { querySelector: () => key },
  });
  return !key.hidden;
};

test('the snow key shows in December, January and February only', () => {
  const months = Array.from({ length: 12 }, (_, month) => month).filter(shownInMonth);
  assert.deepEqual(months, [0, 1, 11]);
});

test('both homepages carry the snow key, and it starts switched off', () => {
  assert.match(read('../src/pages/index.astro'), /<SnowToggle lang="pl" \/>/);
  assert.match(read('../src/pages/en/index.astro'), /<SnowToggle lang="en" \/>/);
  assert.match(component, /<button[^>]*aria-pressed="false"[^>]* hidden>/);
});

test('snow stores nothing, so the privacy policy stays true', () => {
  assert.doesNotMatch(component, /localStorage|sessionStorage|document\.cookie/);
});
