// Writes kits/<kit>/registry.json: one item for the whole kit and one per component. Every item also
// installs the kit's linter rules.
// Usage: bun run registry
import fs from 'node:fs';
import path from 'node:path';

const schema = 'https://ui.shadcn.com/schema/registry.json';
const readJson = (file) => JSON.parse(fs.readFileSync(file, 'utf8'));
const tools = readJson('package.json').devDependencies;

/**
 * The files and packages behind a kit's linter rules, including the kits it extends.
 *
 * A registry can't list files outside its own folder, so the rules a kit inherits are copied to
 * `inherited/<kit>`. Installed, each kit's rules are in `lint/<kit>`, where `extends` still works.
 */
function collectLint(kit) {
  const root = path.join('kits', kit);
  const packages = new Set(['oxlint']);
  const files = [];
  fs.rmSync(path.join(root, 'inherited'), { recursive: true, force: true });

  const add = (from) => {
    const config = readJson(path.join('kits', from, 'oxlint.json'));
    const plugins = (config.jsPlugins ?? []).map((plugin) => plugin.specifier ?? plugin);
    const local = plugins.filter((plugin) => plugin.startsWith('.'));
    for (const plugin of plugins) if (!local.includes(plugin)) packages.add(plugin);

    for (const name of ['oxlint.json', ...local.map((plugin) => path.posix.normalize(plugin))]) {
      if (name.startsWith('..')) {
        throw new Error(`kits/${from}/oxlint.json loads ${name}. Move that plugin into the kit.`);
      }
      const file = from === kit ? name : `inherited/${from}/${name}`;
      if (from !== kit) {
        fs.mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
        fs.copyFileSync(path.join('kits', from, name), path.join(root, file));
      }
      files.push({ path: file, type: 'registry:file', target: `~/lint/${from}/${name}` });
    }

    for (const parent of config.extends ?? []) {
      const [, name] = parent.match(/^\.\.\/([^/]+)\/oxlint\.json$/) ?? [];
      if (!name) {
        throw new Error(`kits/${from}/oxlint.json extends ${parent}. Use ../<kit>/oxlint.json.`);
      }
      add(name);
    }
  };
  add(kit);

  const versions = { ...tools, ...readJson(path.join(root, 'package.json')).devDependencies };
  const devDependencies = [...packages].map((name) => {
    if (!versions[name]) throw new Error(`Add ${name} to devDependencies in package.json.`);
    return `${name}@${versions[name]}`;
  });

  // Oxlint doesn't inherit `settings`, so the project has to say where the kit is.
  const setup = {
    extends: [`./lint/${kit}/oxlint.json`],
    ...(packages.has('outtrue') && {
      settings: { outtrue: { primitives: `@/components/ui/${kit}` } },
    }),
  };
  const docs = `The ${kit} kit's linter rules are in lint/${kit}. To turn them on, add this to .oxlintrc.json:\n\n${JSON.stringify(setup, null, 2)}\n${packages.has('outtrue') ? '\n`primitives` is the folder the kit is in.\n' : ''}`;

  return { files, devDependencies, docs };
}

for (const kit of fs.readdirSync('kits')) {
  const root = path.join('kits', kit);
  if (!fs.existsSync(path.join(root, 'package.json'))) continue;

  const { dependencies } = readJson(path.join(root, 'package.json'));
  const npm = Object.entries(dependencies).map(([name, version]) => `${name}@${version}`);
  const components = path.join(root, 'src/components');
  const lint = collectLint(kit);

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
      devDependencies: lint.devDependencies,
      files: [...all.map(toFile), license, ...lint.files],
      docs: lint.docs,
    },
    ...names.map((name) => ({
      name: `${kit}-${path.basename(name, '.tsx')}`,
      type: 'registry:item',
      title: `${kit} ${path.basename(name, '.tsx')}`,
      dependencies: npm,
      devDependencies: lint.devDependencies,
      files: [...[...collect(name)].sort().map(toFile), license, ...lint.files],
      docs: lint.docs,
    })),
  ];

  fs.writeFileSync(
    path.join(root, 'registry.json'),
    `${JSON.stringify({ $schema: schema, items }, null, 2)}\n`,
  );
  console.log(`${root}/registry.json: ${items.length} items`);
}
