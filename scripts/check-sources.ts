/**
 * Asks every address on other sites whether it still exists:
 * `npm run check:sources`. A workflow runs it once a month.
 *
 * Only an answer that the page is gone counts as a mistake. Many sites turn
 * programs away or are slow, which says nothing about the page itself: those
 * are counted, and a person can open them.
 */
import { readdirSync, readFileSync } from 'node:fs';

const found = new Map<string, string>();
for (const file of readdirSync('src/content', {
  recursive: true,
  encoding: 'utf8',
})) {
  if (!/\.(?:md|yaml)$|^apps\.ts$/.test(file) || file.endsWith('README.md'))
    continue;
  const text = readFileSync(`src/content/${file}`, 'utf8');
  for (const [, double, single, plain] of text.matchAll(
    /"(https?:\/\/[^"\s]+)"|'(https?:\/\/(?:[^'\s]|'')+)'|(https?:\/\/(?:[^\s()"<>]|\([^\s()]*\))+)/g,
  )) {
    const address = (
      double ??
      single?.replaceAll("''", "'") ??
      plain ??
      ''
    ).replace(/#.*$/, '');
    if (address && !found.has(address)) found.set(address, file);
  }
}

/** One queue for each site, so that no site gets many questions at once. */
const queues = new Map<string, string[]>();
for (const address of found.keys()) {
  const { host } = new URL(address);
  queues.set(host, [...(queues.get(host) ?? []), address]);
}

type Answer = 'here' | 'gone' | 'unknown';
async function ask(address: string): Promise<Answer> {
  try {
    const response = await fetch(address, {
      headers: { 'user-agent': 'generic-client/1.0' },
      signal: AbortSignal.timeout(15_000),
    });
    await response.body?.cancel();
    if (response.ok) return 'here';
    return response.status === 404 || response.status === 410
      ? 'gone'
      : 'unknown';
  } catch (error) {
    const { cause } = error as { cause?: { code?: string } };
    return cause?.code === 'ENOTFOUND' ? 'gone' : 'unknown';
  }
}

const gone: string[] = [];
const unknown: string[] = [];
const waiting = [...queues.values()].sort((a, b) => b.length - a.length);
await Promise.all(
  Array.from({ length: 24 }, async () => {
    for (let queue = waiting.shift(); queue; queue = waiting.shift())
      for (const address of queue) {
        const answer = await ask(address);
        const line = `${address}  (${found.get(address)})`;
        if (answer === 'gone') gone.push(line);
        if (answer === 'unknown') unknown.push(line);
        await new Promise((resolve) => setTimeout(resolve, 300));
      }
  }),
);
console.log(`Could not be checked:\n${unknown.sort().join('\n')}\n`);
console.log(`Gone:\n${gone.sort().join('\n')}\n`);
console.log(
  `${found.size} addresses, ${gone.length} gone, ${unknown.length} could not be checked`,
);
process.exitCode = gone.length > 0 ? 1 : 0;
