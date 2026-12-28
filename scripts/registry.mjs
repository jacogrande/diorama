// Writes kits/<kit>/registry.json: one item for the whole kit and one per component.
// Usage: pnpm registry
import fs from 'node:fs';
import path from 'node:path';

const schema = 'https://ui.shadcn.com/schema/registry.json';

for (const kit of fs.readdirSync('kits')) {
  const root = path.join('kits', kit);
  if (!fs.existsSync(path.join(root, 'package.json'))) continue;

  const { dependencies } = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
  const npm = Object.entries(dependencies).map(([name, version]) => `${name}@${version}`);
  const components = path.join(root, 'src/components');

  const toFile = (name) => ({
    path: `src/components/${name}`,
    type: 'registry:file',
    target: `@ui/${kit}/${name}`,
  });
  const license = {
    path: 'LICENSE-base-ui',
    type: 'registry:file',
    target: `@ui/${kit}/LICENSE-base-ui`,
  };

  // Follows relative imports, so every item installs on its own.
  const collect = (name, found = new Set()) => {
    if (found.has(name)) return found;
    found.add(name);
    if (!name.endsWith('.tsx')) return found;
    const source = fs.readFileSync(path.join(components, name), 'utf8');
    for (const [, target] of source.matchAll(/from '\.\/([^']+)'/g)) {
      collect(target.endsWith('.css') ? target : `${target}.tsx`, found);
    }
    return found;
  };

  const all = fs.readdirSync(components).sort();
  const helpers = new Set(['styled.tsx', 'icons.tsx']);
  const names = all.filter((name) => name.endsWith('.tsx') && !helpers.has(name));

  const items = [
    {
      name: kit,
      type: 'registry:item',
      title: `${kit} kit`,
      description: `Every component in the ${kit} kit.`,
      dependencies: npm,
      files: [...all.map(toFile), license],
    },
    ...names.map((name) => ({
      name: `${kit}-${path.basename(name, '.tsx')}`,
      type: 'registry:item',
      title: `${kit} ${path.basename(name, '.tsx')}`,
      dependencies: npm,
      files: [...[...collect(name)].sort().map(toFile), license],
    })),
  ];

  fs.writeFileSync(
    path.join(root, 'registry.json'),
    `${JSON.stringify({ $schema: schema, items }, null, 2)}\n`,
  );
  console.log(`${root}/registry.json: ${items.length} items`);
}
