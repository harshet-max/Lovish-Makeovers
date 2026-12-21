import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const html = fs.readFileSync('index.html', 'utf8');
const ids = [...html.matchAll(/\\bid="([^"]+)"/g)].map((m) => m[1]);
const hrefs = [...html.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]);
const imageRefs = [...html.matchAll(/(?:src|href)="([^"?#]+\\.(?:jpg|jpeg|png|webp))"/gi)].map((m) => m[1]);

test('HTML has a title, description and canonical URL', () => {
  assert.match(html, /<title>[^<]{10,}<\\/title>/);
  assert.match(html, /<meta name="description" content=".{50,}"/);
  assert.match(html, /<link rel="canonical" href="https:\\/\\//);
});

test('SEO files and structured data exist', () => {
  assert.ok(fs.existsSync('robots.txt'));
  assert.ok(fs.existsSync('sitemap.xml'));
  assert.match(html, /application\\/ld\\+json/);
  assert.match(fs.readFileSync('sitemap.xml', 'utf8'), /https:\\/\\/harshet-max\\.github\\.io\\/Lovish-Makeovers\\//);
});

test('no duplicate IDs or broken in-page links', () => {
  assert.equal(new Set(ids).size, ids.length, 'duplicate HTML id');
  for (const href of hrefs) assert.ok(ids.includes(href), `missing anchor target #${href}`);
});

test('all local image references exist', () => {
  for (const ref of imageRefs) assert.ok(fs.existsSync(ref), `missing image: ${ref}`);
});

test('review feature and Supabase admin files are absent', () => {
  assert.doesNotMatch(html, /customer-review-form|reviews\\.js|#reviews|customer reviews/i);
  for (const file of ['reviews.js','admin.html','admin.js','admin.css','supabase/schema.sql']) assert.ok(!fs.existsSync(file), `${file} should be removed`);
});

test('external new-tab links use safe rel attributes', () => {
  for (const match of html.matchAll(/<a\\b([^>]*target="_blank"[^>]*)>/gi)) assert.match(match[1], /rel="[^"]*noopener[^"]*"/i);
});

test('appointment form has required fields and prevents past dates', () => {
  assert.match(html, /id="appointment-form"/);
  assert.match(html, /id="booking-date"/);
  assert.match(html, /dateField\\.min=/);
  assert.match(html, /data\\.get\\('service'\\)/);
  assert.match(html, /wa\\.me\\/916284519912/);
});
