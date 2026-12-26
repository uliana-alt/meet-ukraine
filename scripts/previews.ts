/**
 * Makes the images shown when a page is shared: `npm run previews`.
 * Needs Google Chrome or Chromium. Set CHROME_PATH if it is not found.
 */
import { spawn, spawnSync } from 'node:child_process';
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { tmpdir } from 'node:os';
import { dirname, extname, join, relative } from 'node:path';

const chrome = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].find((path) => path && existsSync(path));
if (!chrome) throw new Error('Chrome not found. Set CHROME_PATH.');

const build = spawnSync('npx', ['astro', 'build'], {
  env: { ...process.env, PREVIEWS: 'true', INCLUDE_DRAFTS: 'true' },
  encoding: 'utf8',
});
if (build.status !== 0) throw new Error(build.stdout + build.stderr);

const root = 'dist/previews';
const pages = readdirSync(root, { recursive: true })
  .map(String)
  .filter((file) => file.endsWith('index.html'))
  .map((file) => relative(root, join(root, dirname(file))));

const types: Record<string, string> = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.woff2': 'font/woff2',
};
const server = createServer((request, response) => {
  const path = join('dist', decodeURIComponent(request.url ?? '/'));
  const file = path.endsWith('/') ? join(path, 'index.html') : path;
  if (!existsSync(file)) {
    response.writeHead(404).end();
    return;
  }
  response.writeHead(200, { 'Content-Type': types[extname(file)] ?? '' });
  response.end(readFileSync(file));
});
await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
const { port } = server.address() as AddressInfo;

const profile = mkdtempSync(join(tmpdir(), 'previews-'));
const browser = spawn(chrome, [
  '--headless',
  '--hide-scrollbars',
  '--remote-debugging-port=0',
  `--user-data-dir=${profile}`,
]);
const debugPort = await new Promise<string>((resolve, reject) => {
  browser.once('exit', () => reject(new Error('Chrome stopped')));
  browser.stderr.on('data', (data) => {
    const found = /127\.0\.0\.1:(\d+)/.exec(String(data));
    if (found?.[1]) resolve(found[1]);
  });
});

interface Reply {
  data?: string;
  result?: { value?: unknown };
}

const contents: Record<string, string> = {};

async function photograph(page: string) {
  const tab = await fetch(`http://127.0.0.1:${debugPort}/json/new`, {
    method: 'PUT',
  }).then(
    (response) =>
      response.json() as Promise<{ id: string; webSocketDebuggerUrl: string }>,
  );
  const socket = new WebSocket(tab.webSocketDebuggerUrl);
  await new Promise((resolve) => socket.addEventListener('open', resolve));
  const waiting = new Map<number, (reply: Reply) => void>();
  let last = 0;
  socket.addEventListener('message', ({ data }) => {
    const { id, result } = JSON.parse(String(data));
    waiting.get(id)?.(result ?? {});
  });
  const send = (method: string, params = {}) =>
    new Promise<Reply>((resolve) => {
      waiting.set(++last, resolve);
      socket.send(JSON.stringify({ id: last, method, params }));
    });
  await send('Emulation.setDeviceMetricsOverride', {
    width: 1200,
    height: 630,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await send('Page.navigate', {
    url: `http://127.0.0.1:${port}/previews/${page}/`,
  });
  // Wait for the page and its fonts, not for a fixed time.
  for (let ready = false; !ready;) {
    await new Promise((resolve) => setTimeout(resolve, 100));
    const { result } = await send('Runtime.evaluate', {
      expression: `document.body?.dataset.preview === ${JSON.stringify(page)} &&
        document.readyState === 'complete' &&
        document.fonts.ready.then(() => document.fonts.size > 0)`,
      awaitPromise: true,
      returnByValue: true,
    });
    ready = result?.value === true;
  }
  const { result: content } = await send('Runtime.evaluate', {
    expression: 'document.body.dataset.content',
  });
  contents[page] = String(content?.value);
  const { data } = await send('Page.captureScreenshot', {
    format: 'jpeg',
    quality: 82,
  });
  const file = join('src/previews', `${page}.jpg`);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, Buffer.from(data ?? '', 'base64'));
  // Closing the tab also closes the socket, so there is no reply to wait for.
  socket.close();
  await fetch(`http://127.0.0.1:${debugPort}/json/close/${tab.id}`);
}

try {
  const queue = [...pages];
  await Promise.all(
    Array.from({ length: 4 }, async () => {
      for (let page = queue.pop(); page; page = queue.pop())
        await photograph(page);
    }),
  );
  // Remembers what each image shows, so that the build can tell when it is old.
  writeFileSync(
    'src/previews/pages.json',
    `${JSON.stringify(contents, Object.keys(contents).sort(), 2)}\n`,
  );
  console.log(`${pages.length} preview images written to src/previews/`);
} finally {
  browser.removeAllListeners('exit');
  await new Promise((resolve) => {
    browser.once('exit', resolve);
    browser.kill();
  });
  server.close();
  server.closeAllConnections();
  rmSync(profile, { recursive: true, force: true, maxRetries: 5 });
  // This build held pages that must not be published.
  rmSync('dist', { recursive: true, force: true });
}
