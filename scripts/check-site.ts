/**
 * Checks the built site in `dist/`, page by page: `npm run check:site`.
 *
 * - links and pictures lead to files that exist;
 * - no oversized empty space above a heading;
 * - nothing sticks out of a narrow phone screen;
 * - no accessibility mistakes that axe-core can find (WCAG 2.2 A and AA).
 *
 * It needs Chrome. Set CHROME_PATH if it is not found.
 */
import { spawn } from 'node:child_process';
import {
  existsSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  statSync,
} from 'node:fs';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import type { AddressInfo } from 'node:net';
import { tmpdir } from 'node:os';
import { extname, join } from 'node:path';
import { siteConfig } from '../site.config.ts';

/** More than this, in pixels, reads as a hole in the page. */
const limit = 120;
const widths = [1280, 360];

const root = 'dist';
const base = siteConfig.base.replace(/\/*$/, '/');

const files = new Set(
  readdirSync(root, { recursive: true, encoding: 'utf8' }).filter((file) =>
    statSync(join(root, file)).isFile(),
  ),
);
/** The page that only redirects has nothing to check. */
const pages = [...files].filter(
  (file) => file.endsWith('index.html') && file !== 'index.html',
);
if (pages.length === 0) throw new Error('No pages. Run `npm run build` first');

const problems = new Set<string>();

// Links and pictures
const htmlOf = new Map(
  [...files]
    .filter((file) => file.endsWith('.html'))
    .map((file) => [file, readFileSync(join(root, file), 'utf8')]),
);
/** The file an address of this site leads to. */
const fileOf = (path: string) => {
  const file = decodeURIComponent(path.slice(base.length));
  return file === '' || file.endsWith('/') ? `${file}index.html` : file;
};
let links = 0;
for (const [file, html] of htmlOf) {
  const page = `http://site${base}${file.replace(/index\.html$/, '')}`;
  const addresses = [
    ...html.matchAll(/\s(?:href|src)="([^"]*)"/g),
    ...[...html.matchAll(/\ssrcset="([^"]*)"/g)].flatMap(([, set = '']) =>
      set.split(/,\s+/).map((one) => ['', one.split(' ')[0]]),
    ),
  ].map(([, address = '']) => address.replaceAll('&amp;', '&'));
  for (const address of addresses) {
    const url = new URL(address, page);
    if (url.host !== 'site') continue;
    links++;
    const target = url.pathname.startsWith(base) ? fileOf(url.pathname) : '';
    const id = decodeURIComponent(url.hash.slice(1));
    if (!files.has(target)) problems.add(`broken link  ${file}: ${address}`);
    else if (id && !htmlOf.get(target)?.includes(` id="${id}"`))
      problems.add(`no such place  ${file}: ${address}`);
  }
}

const types: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.svg': 'image/svg+xml',
};
const server = createServer((request, response) => {
  const path = new URL(request.url ?? '/', 'http://site').pathname;
  const file = path.startsWith(base) ? fileOf(path) : '';
  if (!files.has(file)) return response.writeHead(404).end();
  response
    .writeHead(200, { 'content-type': types[extname(file)] ?? '' })
    .end(readFileSync(join(root, file)));
});
await new Promise<void>((resolve) =>
  server.listen(0, '127.0.0.1', () => resolve()),
);
const site = `http://127.0.0.1:${(server.address() as AddressInfo).port}${base}`;

const chrome = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].find((path) => path && existsSync(path));
if (!chrome) throw new Error('Chrome not found. Set CHROME_PATH');

const browser = spawn(
  chrome,
  [
    '--headless',
    // GitHub's machines do not let Chrome build its sandbox. Only our own pages are opened.
    ...(process.env.CI ? ['--no-sandbox'] : []),
    '--disable-gpu',
    '--remote-debugging-port=0',
    `--user-data-dir=${mkdtempSync(join(tmpdir(), 'check-site-'))}`,
  ],
  { stdio: ['ignore', 'ignore', 'pipe'] },
);
const port = await new Promise<string>((resolve) => {
  let log = '';
  browser.stderr.on('data', (data: Buffer) => {
    log += data.toString();
    const found = /ws:\/\/127\.0\.0\.1:(\d+)/.exec(log)?.[1];
    if (found) resolve(found);
  });
});

const axe = readFileSync(
  createRequire(import.meta.url).resolve('axe-core/axe.min.js'),
  'utf8',
);

/** Runs in the page: headings with the space above them, what sticks out, and what axe finds. */
const measure = `(async () => {
  document.querySelectorAll('img').forEach((i) => (i.loading = 'eager'));
  await document.fonts.ready;
  const seen = [...document.querySelectorAll('article *')]
    .filter((e) => e.matches('h2, p, img, svg, figcaption, iframe') || (!e.closest('svg') && [...e.childNodes].some((n) => n.nodeType === 3 && n.data.trim())))
    .map((e) => ({ e, box: e.getBoundingClientRect() }))
    .filter(({ box }) => box.width > 1 && box.height > 1);
  const headings = seen.filter(({ e }) => e.matches('h2')).map(({ e, box }) => {
    const above = seen.filter((o) => o.e !== e && !e.contains(o.e) && (e.compareDocumentPosition(o.e) & 2) && o.box.bottom <= box.top + 1);
    return { title: e.textContent.trim(), gap: above.length ? Math.round(box.top - Math.max(...above.map((o) => o.box.bottom))) : 0 };
  });
  const name = (e) => e.tagName.toLowerCase() + ' “' + (e.alt ?? e.textContent).trim().replace(/\\s+/g, ' ').slice(0, 50) + '”';
  // On a computer a full-width photo may reach behind the scroll bar. Phones have none.
  const spare = screen.width > 600 ? 16 : 1;
  const outside = [...document.querySelectorAll('h1, h2, h3, p, li, table, blockquote, figcaption')]
    .filter((e) => !e.closest('svg, .visually-hidden') && e.getBoundingClientRect().width > 1)
    .filter((e) => { const box = e.getBoundingClientRect(); return box.right > screen.width + spare || box.left < -spare; })
    .map(name);
  const { violations } = await axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] });
  const mistakes = violations.map((v) => v.id + ': ' + v.help + ' (' + v.nodes.length + '×, ' + v.nodes[0].target.join(' ') + ')');
  return { headings, outside, mistakes };
})()`;

interface Result {
  headings: { title: string; gap: number }[];
  outside: string[];
  mistakes: string[];
}

async function open(url: string, width: number): Promise<Result> {
  const tab = (await (
    await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, {
      method: 'PUT',
    })
  ).json()) as { id: string; webSocketDebuggerUrl: string };
  const socket = new WebSocket(tab.webSocketDebuggerUrl);
  await new Promise((resolve) => (socket.onopen = resolve));
  const waiting = new Map<number, (result: unknown) => void>();
  let loaded: () => void = () => undefined;
  const load = new Promise<void>((resolve) => (loaded = resolve));
  let id = 0;
  socket.onmessage = ({ data }) => {
    const message = JSON.parse(String(data)) as {
      id?: number;
      method?: string;
      result?: unknown;
    };
    if (message.id) waiting.get(message.id)?.(message.result);
    if (message.method === 'Page.loadEventFired') loaded();
  };
  const call = (method: string, params = {}) =>
    new Promise((resolve) => {
      waiting.set(++id, resolve);
      socket.send(JSON.stringify({ id, method, params }));
    });
  await call('Page.enable');
  await call('Emulation.setDeviceMetricsOverride', {
    width,
    height: 900,
    screenWidth: width,
    screenHeight: 900,
    deviceScaleFactor: 1,
    mobile: width < 600,
  });
  // Everything stands still, as for readers who ask for less motion.
  await call('Emulation.setEmulatedMedia', {
    features: [{ name: 'prefers-reduced-motion', value: 'reduce' }],
  });
  await call('Page.navigate', { url });
  await load;
  await call('Runtime.evaluate', { expression: axe });
  const answer = (await call('Runtime.evaluate', {
    expression: measure,
    returnByValue: true,
    awaitPromise: true,
  })) as { result: { value?: Result; description?: string } };
  await fetch(`http://127.0.0.1:${port}/json/close/${tab.id}`);
  socket.close();
  if (!answer.result.value)
    throw new Error(`${url}: ${answer.result.description}`);
  return answer.result.value;
}

const jobs = pages.flatMap((page) => widths.map((width) => ({ page, width })));
let headings = 0;
await Promise.all(
  Array.from({ length: 4 }, async () => {
    for (let job = jobs.shift(); job; job = jobs.shift()) {
      const { page, width } = job;
      const path = page.replace(/index\.html$/, '');
      const result = await open(site + path, width);
      const where = `${path} (${width})`;
      headings += result.headings.length;
      for (const { title, gap } of result.headings)
        if (gap > limit) problems.add(`${gap}px gap  ${where}: ${title}`);
      for (const one of result.outside)
        problems.add(`sticks out  ${where}: ${one}`);
      for (const one of result.mistakes)
        problems.add(`accessibility  ${where}: ${one}`);
    }
  }),
);
browser.kill();
server.close();
console.log([...problems].sort().join('\n'));
console.log(
  `${pages.length} pages, ${links} links, ${headings} headings, ${problems.size} problems`,
);
process.exitCode = problems.size > 0 ? 1 : 0;
