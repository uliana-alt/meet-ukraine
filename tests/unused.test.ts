import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { basename, extname } from 'node:path';
import { test } from 'node:test';
import { artNames } from '../src/content/schemas.ts';

/** Everything git would keep is small enough to read at once. */
const files = ['src', 'integrations', 'scripts', 'tests', 'public']
  .flatMap((folder) =>
    readdirSync(folder, { recursive: true, withFileTypes: true })
      .filter((entry) => entry.isFile() && !entry.name.startsWith('.'))
      .map((entry) => `${entry.parentPath}/${entry.name}`),
  )
  .concat('astro.config.ts', 'site.config.ts', 'package.json');
const isText = /\.(?:ts|astro|css|json|yaml|md)$/;
const texts = new Map(
  files
    .filter((file) => isText.test(file))
    .map((file) => [file, readFileSync(file, 'utf8')]),
);

/** Whether a file other than those in `except` contains one of the words. */
const named = (words: string[], except: (file: string) => boolean) =>
  [...texts].some(
    ([file, text]) =>
      !except(file) && words.some((word) => text.includes(word)),
  );

test('every photo is shown on a page', () => {
  const content = [...texts]
    .filter(
      ([file]) =>
        !file.startsWith('src/content/photos/') && !file.startsWith('tests/'),
    )
    .map(([, text]) => text)
    .join('\n');
  const unused = readdirSync('src/content/photos', { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map(({ name }) => name)
    .filter(
      (name) => !new RegExp(`(?<![\\w-])${name}(?![\\w-])`).test(content),
    );
  assert.deepEqual(unused, []);
});

test('a photo folder holds only its picture and its texts', () => {
  const extra = files.filter((file) => {
    const [, folder, name] =
      /^src\/content\/photos\/([^/]+)\/(.+)$/.exec(file) ?? [];
    if (!folder || !name || name.endsWith('.yaml')) return false;
    return !texts
      .get(`src/content/photos/${folder}/shared.yaml`)
      ?.includes(name);
  });
  assert.deepEqual(extra, []);
});

test('every component, style, script and asset is used', () => {
  const unused = files.filter((file) => {
    if (/^src\/(?:pages|content)\/|^(?:tests|public)\//.test(file))
      return false;
    // Astro finds these by their names.
    if (/^src\/(?:middleware|content\.config|env\.d)\.ts$/.test(file))
      return false;
    if (/^src\/i18n\/ui\//.test(file) || file.endsWith('.md')) return false;
    const name = basename(file);
    const bare = basename(file, extname(file));
    return !named([name, `/${bare}'`, `/${bare}"`], (other) => other === file);
  });
  // The parts of a font are put together from their names in astro.config.ts.
  assert.deepEqual(
    unused.filter((file) => !file.startsWith('src/assets/fonts/arsenal/')),
    [],
  );
});

test('every drawing is used', () => {
  const content = [...texts]
    .filter(([file]) =>
      /^src\/(?:content\/(?:.+\.(?:md|yaml)|previews\.ts)|pages\/)/.test(file),
    )
    .map(([, text]) => text)
    .join('\n');
  const unused = artNames.filter(
    (name) =>
      !new RegExp(
        // The last one is a preview image with a drawing of its own.
        `[aA]rt: ${name}(?![\\w-])|name="${name}"|\\w+: '${name}',`,
      ).test(content),
  );
  assert.deepEqual(unused, []);
});

test('every drawing with styles of its own exists', () => {
  const classes = new Set(
    [...texts]
      .filter(([file]) => file.endsWith('.css'))
      .flatMap(([, text]) => text.match(/(?<=\.)art-[a-z-]+/g) ?? []),
  );
  const unused = [...classes].filter(
    (name) => !named([name], (file) => !file.endsWith('.astro')),
  );
  assert.deepEqual(unused, []);
});

test('every word of the interface is used', () => {
  const code = [...texts]
    .filter(
      ([file]) => /\.(?:ts|astro)$/.test(file) && !file.startsWith('tests/'),
    )
    .map(([, text]) => text)
    .join('\n');
  // Such as `tag.${tag}`: any key that begins and ends like it counts as used.
  const patterns = [...code.matchAll(/`([\w.-]*\$\{[^`]*)`/g)]
    .map(([, key = '']) => key)
    .filter(
      (key) => /^[a-z][\w-]*\./i.test(key) || /^\$\{[^}]+\}\.\w/.test(key),
    )
    .map(
      (key) =>
        new RegExp(
          `^${key
            .split(/\$\{[^}]*\}/)
            .map((part) => part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
            .join('.+')}$`,
        ),
    );
  const keys = Object.keys(
    JSON.parse(readFileSync('src/i18n/ui/en.json', 'utf8')) as object,
  );
  const unused = keys.filter(
    (key) =>
      !code.includes(`'${key}'`) && !patterns.some((one) => one.test(key)),
  );
  assert.deepEqual(unused, []);
});
