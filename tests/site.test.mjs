import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const html = fs.readFileSync('index.html', 'utf8').replace(/\s+/g, ' ');
test('Arabic document, metadata and all five products', () => {
  assert.match(html, /<html lang=['"]ar['"] dir=['"]rtl['"]>/);
  for (const term of [
    'og:title',
    'og:image',
    'ACU iCloud Pro',
    'AUTO-MODEL',
    'Dev-Unlocker',
    'GSM-FIRMWARE',
    'Tab Sprawl',
  ])
    assert.ok(html.includes(term), term);
  assert.equal((html.match(/<h1[ >]/g) || []).length, 1);
});
test('all internal links resolve and outbound links use HTTPS', () => {
  const ids = [...html.matchAll(/ id=['"]([^'"]+)['"]/g)].map((m) => m[1]);
  assert.equal(new Set(ids).size, ids.length);
  for (const [, href] of html.matchAll(/<a[^>]+href=['"]([^'"]+)['"]/g)) {
    if (href.startsWith('#')) assert.ok(ids.includes(href.slice(1)), href);
    else assert.ok(href.startsWith('https://'), href);
  }
});
test('trust statements and no artificial contact gate', () => {
  for (const term of ['40 أداة', '100%', 'ما تفحصش الجهاز قبل الإرسال', 'Clean فقط', 'السعر حسب الموديل'])
    assert.ok(html.includes(term), term);
  assert.ok(!html.includes('stat-symbol'));
  assert.doesNotMatch(html, /<form|<iframe|<img|mailto:|tel:/i);
  assert.ok(html.includes('رابط بحث المتجر'));
});
test('three typography levels, reduced motion, and no missing characters', () => {
  const css = fs.readFileSync('src/style.css', 'utf8');
  assert.ok(css.includes('prefers-reduced-motion'));
  assert.doesNotMatch(html, /�/);
  assert.match(css, /--cyan:\s*#00d2ff/);
  assert.match(css, /--orange:\s*#ff8a00/);
  assert.doesNotMatch(css, /font-size:\s*\d/);
});
