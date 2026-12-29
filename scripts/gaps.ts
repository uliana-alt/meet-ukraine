/**
 * Measures the empty space above every heading of the pages, so that one
 * oversized gap does not slip in. It needs Chrome (set CHROME_PATH if it is not
 * found) and a running site:
 *
 *   npm run gaps -- http://localhost:4321
 */
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

/** More than this, in pixels, reads as a hole in the page. */
const limit = 120;
const widths = [1280, 390];

const site = (process.argv[2] ?? 'http://localhost:4321').replace(/\/$/, '');
const folders = (type: string) =>
  readdirSync(`src/content/${type}`, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map(({ name }) => name);
const paths = [
  ...folders('chapters'),
  ...folders('guides').map((slug) => `guides/${slug}`),
  ...folders('cards').map((slug) => `cards/${slug}`),
];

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
    '--disable-gpu',
    '--remote-debugging-port=0',
    `--user-data-dir=${mkdtempSync(join(tmpdir(), 'gaps-'))}`,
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

/** Runs in the page: each `##` heading with the space above it. */
const measure = `(async () => {
  document.querySelectorAll('img').forEach((i) => (i.loading = 'eager'));
  await document.fonts.ready;
  const seen = [...document.querySelectorAll('article *')]
    .filter((e) => e.matches('h2, p, img, svg, figcaption, iframe') || (!e.closest('svg') && [...e.childNodes].some((n) => n.nodeType === 3 && n.data.trim())))
    .map((e) => ({ e, box: e.getBoundingClientRect() }))
    .filter(({ box }) => box.width > 1 && box.height > 1);
  return seen.filter(({ e }) => e.matches('h2')).map(({ e, box }) => {
    const above = seen.filter((o) => o.e !== e && !e.contains(o.e) && (e.compareDocumentPosition(o.e) & 2) && o.box.bottom <= box.top + 1);
    return { title: e.textContent.trim(), gap: above.length ? Math.round(box.top - Math.max(...above.map((o) => o.box.bottom))) : 0 };
  });
})()`;

interface Heading {
  title: string;
  gap: number;
}

async function open(url: string, width: number): Promise<Heading[]> {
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
    deviceScaleFactor: 1,
    mobile: width < 600,
  });
  await call('Page.navigate', { url });
  await load;
  const answer = (await call('Runtime.evaluate', {
    expression: measure,
    returnByValue: true,
    awaitPromise: true,
  })) as { result: { value?: Heading[] } };
  await fetch(`http://127.0.0.1:${port}/json/close/${tab.id}`);
  socket.close();
  return answer.result.value ?? [];
}

const jobs = ['en', 'uk'].flatMap((locale) =>
  paths.flatMap((path) => widths.map((width) => ({ locale, path, width }))),
);
let measured = 0;
const holes: string[] = [];
await Promise.all(
  Array.from({ length: 4 }, async () => {
    for (let job = jobs.shift(); job; job = jobs.shift()) {
      const { locale, path, width } = job;
      for (const { title, gap } of await open(
        `${site}/${locale}/${path}/`,
        width,
      )) {
        measured++;
        if (gap > limit)
          holes.push(`${gap}px  ${locale}/${path} (${width}): ${title}`);
      }
    }
  }),
);
browser.kill();
if (measured === 0) throw new Error(`No headings found. Is ${site} running?`);
console.log(holes.sort((a, b) => parseInt(b) - parseInt(a)).join('\n'));
console.log(`${measured} headings, ${holes.length} with more than ${limit}px`);
process.exitCode = holes.length > 0 ? 1 : 0;
