// Launch gate: fails if the production build is not ready to go live.
//   npm run build && npm run check:launch
// Checks dist/ for:
//   - bracketed placeholders still visible on a page ("[Grade]", "[to confirm]")
//   - the draft banner, or the title of any draft project, in the built text
//   - scroll-driven animations folded into the `animation` shorthand by the CSS
//     minifier (browsers drop the whole rule, so the hero and reveals go dead)
//   - a contact form built without its Web3Forms key
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(ROOT, 'dist');
if (!fs.existsSync(dist)) {
  console.error('No dist/ folder. Run `npm run build` first.');
  process.exit(1);
}

const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]));
const files = walk(dist);
const pages = files.filter((f) => f.endsWith('.html'));

// Visible text only: drop scripts, styles and tags before looking at words.
const text = (html) =>
  html
    .replace(/<script[\s\S]*?<\/script>/g, ' ')
    .replace(/<style[\s\S]*?<\/style>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z]+;/g, ' ');

// Titles of projects still marked draft: none of them may appear in a production page.
const projectsDir = path.join(ROOT, 'src/content/projects');
const draftTitles = fs.existsSync(projectsDir)
  ? fs
      .readdirSync(projectsDir)
      .map((d) => path.join(projectsDir, d, 'index.md'))
      .filter((f) => fs.existsSync(f))
      .map((f) => fs.readFileSync(f, 'utf8'))
      .filter((md) => /^draft:\s*true\s*$/m.test(md))
      .map((md) => md.match(/^title:\s*(.+)$/m)?.[1].trim().replace(/^['"]|['"]$/g, ''))
      .filter(Boolean)
  : [];

let problems = 0;
const report = (where, lines) => {
  problems += lines.length;
  console.log(`\n${where}`);
  for (const l of lines) console.log(`  ${l}`);
};

for (const file of pages) {
  const html = fs.readFileSync(file, 'utf8');
  const words = text(html);
  const lines = [...new Set(words.match(/\[[^\]\n]{2,120}\]/g) ?? [])];
  if (html.includes('Draft preview.')) lines.push('draft page in the build');
  for (const t of draftTitles) if (words.includes(t)) lines.push(`names a draft project: ${t}`);
  // Astro renders an empty attribute bare (`data-key`), so test for a real value.
  if (html.includes('data-contact-form') && !/\sdata-key="[^"]+"/.test(html)) lines.push('contact form has no PUBLIC_WEB3FORMS_KEY');
  if (lines.length) report(path.relative(dist, file), lines);
}

// A folded shorthand looks like `animation:linear both reveal view()` or `... --hero`.
const folded = /animation:[^;}]*(view\(|scroll\(|[\s,]--[\w-]+)/;
for (const file of files.filter((f) => /\.(css|html)$/.test(f))) {
  const m = fs.readFileSync(file, 'utf8').match(folded);
  if (m) report(path.relative(dist, file), [`scroll animation folded into the shorthand: ${m[0].slice(0, 80)}`]);
}

if (problems) {
  console.error(`\n${problems} problem(s) across ${pages.length} pages. Not ready to launch.`);
  process.exit(1);
}
console.log(`Launch check passed: ${pages.length} pages.`);
