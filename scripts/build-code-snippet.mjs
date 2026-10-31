// Highlights a real excerpt of the portfolio's own source for the laptop screen on the cover.
// Runs before `dev` and `build`; output: src/stage/code-snippet.json
import { readFile, writeFile } from 'node:fs/promises';
import { codeToTokens } from 'shiki';

const SOURCE = 'src/magazine/curl/geometry.ts';
const FROM = 'export function computeCurl';

const text = await readFile(SOURCE, 'utf8');
const lines = text.split('\n');
const start = Math.max(0, lines.findIndex((l) => l.startsWith(FROM)) - 8);
const excerpt = lines.slice(start, start + 44).join('\n');

const { tokens, bg, fg } = await codeToTokens(excerpt, { lang: 'ts', theme: 'vitesse-black' });

const data = {
  file: SOURCE.split('/').pop(),
  path: SOURCE,
  firstLine: start + 1,
  bg,
  fg,
  lines: tokens.map((line) => line.map((t) => [t.content, t.color ?? fg])),
};

await writeFile('src/stage/code-snippet.json', JSON.stringify(data));
console.log(`code snippet: ${data.lines.length} lines from ${SOURCE}`);
