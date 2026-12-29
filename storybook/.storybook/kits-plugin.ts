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

/** Every page in a folder, as a path without its extension, like `examples/select/hero`. */
function findPages(root: string, folder: string) {
  if (!fs.existsSync(path.join(root, folder))) return [];
  return fs
    .readdirSync(path.join(root, folder), { recursive: true, encoding: 'utf8' })
    .filter((file) => file.endsWith('.tsx'))
    .map((file) => path.posix.join(folder, file.split(path.sep).join('/').slice(0, -4)));
}

/** The examples and demos that all kits share, then the kit's own `src/pages`. Name to file. */
function findKitPages(kit: string) {
  const own = path.join(kitsDir, kit, 'src');
  return [
    ...['examples', 'demos'].flatMap((folder) =>
      findPages(viewer, folder).map((page) => [page, path.join(viewer, page)]),
    ),
    ...findPages(own, 'pages').map((page) => [page, path.join(own, page)]),
  ];
}

/**
 * Lets one set of examples run against every kit.
 *
 * `virtual:kits` exports each page once per kit, loaded as `page.tsx?kit=<name>`. Inside such a
 * page, `@kit/select` resolves to that kit's `select.tsx`. A kit can also have pages of its own, in
 * `kits/<name>/src/pages`.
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
        const pages = findKitPages(kit).map(([page, source]) => {
          const file = JSON.stringify(`${source}.tsx?kit=${kit}`);
          return `${JSON.stringify(page)}: () => import(${file})`;
        });
        return `${JSON.stringify(kit)}: {\n${pages.join(',\n')}\n}`;
      });
      return `export const kits = {\n${kits.join(',\n')}\n};`;
    },
  };
}
