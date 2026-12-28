import fs from 'node:fs';
import path from 'node:path';
import type { Plugin } from 'vite';

const viewer = path.resolve(import.meta.dirname, '..');
export const kitsDir = path.resolve(viewer, '../kits');

export function findKits() {
  return fs
    .readdirSync(kitsDir)
    .filter((name) => fs.existsSync(path.join(kitsDir, name, 'src/components')))
    .sort();
}

/** Every example and demo page, as a path without its extension, like `examples/select/hero`. */
function findPages() {
  return ['examples', 'demos'].flatMap((folder) =>
    fs
      .readdirSync(path.join(viewer, folder), { recursive: true, encoding: 'utf8' })
      .filter((file) => file.endsWith('.tsx'))
      .map((file) => path.posix.join(folder, file.split(path.sep).join('/').slice(0, -4))),
  );
}

/**
 * Lets one set of examples run against every kit.
 *
 * `virtual:kits` exports each page once per kit, loaded as `page.tsx?kit=<name>`. Inside such a
 * page, `@kit/select` resolves to that kit's `select.tsx`.
 */
export function kitsPlugin(): Plugin {
  const virtualId = '\0virtual:kits';

  return {
    name: 'diorama-kits',
    enforce: 'pre',

    async resolveId(source, importer) {
      if (source === 'virtual:kits') return virtualId;

      const [importerFile, query] = importer?.split('?') ?? [];
      const kit = new URLSearchParams(query).get('kit');
      if (!kit) return null;

      if (source.startsWith('@kit/')) {
        const file = path.join(
          kitsDir,
          kit,
          'src/components',
          `${source.slice('@kit/'.length)}.tsx`,
        );
        if (!fs.existsSync(file)) this.error(`The "${kit}" kit has no ${path.basename(file)}.`);
        return file;
      }

      // Pages that import each other stay in the same kit.
      if (source.startsWith('.') && !source.endsWith('.css')) {
        const resolved = await this.resolve(source, importerFile, { skipSelf: true });
        return resolved && `${resolved.id}?kit=${kit}`;
      }
      return null;
    },

    load(id) {
      if (id !== virtualId) return null;
      const kits = findKits().map((kit) => {
        const pages = findPages().map((page) => {
          const file = JSON.stringify(`${path.join(viewer, page)}.tsx?kit=${kit}`);
          return `${JSON.stringify(page)}: () => import(${file})`;
        });
        return `${JSON.stringify(kit)}: {\n${pages.join(',\n')}\n}`;
      });
      return `export const kits = {\n${kits.join(',\n')}\n};`;
    },
  };
}
