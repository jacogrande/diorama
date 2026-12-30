// Sets a project up for a kit, then installs it. It works in a project that has never used the
// shadcn CLI: it writes components.json, adds the `@/` alias, runs the install and turns the kit's
// linter rules on. Run it again at any time. It only adds what is missing.
//
// Usage, from the project's root:
//   curl -fsSL https://jacogrande.github.io/diorama/init.js | node - water
//   curl -fsSL https://jacogrande.github.io/diorama/init.js | node - water-button water-dialog
//   curl -fsSL https://jacogrande.github.io/diorama/init.js | node - water --dry-run
//
// It has no dependencies, and it is CommonJS so that Node can read it from a pipe.
'use strict';

const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const registry =
  process.env.DIORAMA_REGISTRY || 'https://jacogrande.github.io/diorama/r/{name}.json';
const args = process.argv.slice(2).filter((arg) => arg !== '-');
const dry = args.includes('--dry-run');
const noInstall = args.includes('--no-install');
const items = args.filter((arg) => !arg.startsWith('--'));
if (items.length === 0) items.push('water');
const kits = [...new Set(items.map((item) => item.split('-')[0]))];

const done = [];
const todo = [];
const exists = (file) => fs.existsSync(file);
const read = (file) => fs.readFileSync(file, 'utf8');

function write(file, text, what) {
  if (!dry) fs.writeFileSync(file, text);
  done.push(`${file}: ${what}`);
}

function stop(message) {
  console.error(`\n${message}\n`);
  process.exit(1);
}

/** Reads JSON that may have comments and trailing commas, as a tsconfig does. */
function parse(text) {
  let out = '';
  for (let i = 0; i < text.length; i += 1) {
    const two = text.slice(i, i + 2);
    if (text[i] === '"') {
      const start = i;
      for (i += 1; i < text.length && text[i] !== '"'; i += 1) if (text[i] === '\\') i += 1;
      out += text.slice(start, i + 1);
    } else if (two === '//') {
      while (i < text.length && text[i] !== '\n') i += 1;
    } else if (two === '/*') {
      i = text.indexOf('*/', i + 2);
      if (i < 0) return undefined;
      i += 1;
    } else {
      out += text[i];
    }
  }
  try {
    return JSON.parse(out.replace(/,(\s*[}\]])/g, '$1'));
  } catch {
    return undefined;
  }
}

if (!exists('package.json'))
  stop('There is no package.json here. Run this in the root of the project.');
const pack = parse(read('package.json')) || {};
const deps = { ...pack.dependencies, ...pack.devDependencies };
if (!deps.react) todo.push('This project has no React yet. The kit needs React 18 or 19.');

// 1. The `@/` alias, which says where the kit's files go.

const configs = ['tsconfig.json', 'tsconfig.app.json', 'jsconfig.json'].filter(exists);
if (!configs.some((file) => file !== 'tsconfig.app.json')) {
  stop(
    'There is no tsconfig.json here. The kit is written in TypeScript and the shadcn CLI reads the\n' +
      '`@/` alias from that file, so add one first. Then run this again.',
  );
}

/** The folder that `@/` stands for: one that a config already names, or `src` when there is one. */
function findBase() {
  for (const file of configs) {
    const target = parse(read(file))?.compilerOptions?.paths?.['@/*']?.[0];
    if (target) return target.replace(/^\.\//, '').replace(/\/?\*$/, '');
  }
  return exists('src') ? 'src' : '';
}
const base = findBase();
const inBase = (file) => (base ? `${base}/${file}` : file);

function addAlias(file) {
  const text = read(file);
  const json = parse(text);
  if (!json)
    return todo.push(
      `Could not read ${file}. Add "paths": { "@/*": ["./${inBase('*')}"] } to its compilerOptions.`,
    );
  if (json.compilerOptions?.paths?.['@/*']) return undefined;

  const entry = `"@/*": ["./${inBase('*')}"]`;
  const comma = (object) => (Object.keys(object).length > 0 ? ',' : '');
  let next;
  if (json.compilerOptions?.paths) {
    next = text.replace(
      /"paths"\s*:\s*\{/,
      (found) => `${found} ${entry}${comma(json.compilerOptions.paths)}`,
    );
  } else if (json.compilerOptions) {
    next = text.replace(
      /"compilerOptions"\s*:\s*\{/,
      (found) => `${found}\n    "paths": { ${entry} }${comma(json.compilerOptions)}`,
    );
  } else {
    next = text.replace('{', `{\n  "compilerOptions": { "paths": { ${entry} } }${comma(json)}`);
  }
  if (!parse(next)?.compilerOptions?.paths?.['@/*']) {
    return todo.push(`Could not edit ${file}. Add "paths": { ${entry} } to its compilerOptions.`);
  }
  return write(file, next, 'added the `@/` alias');
}
configs.forEach(addAlias);

// Vite doesn't read the alias from tsconfig, so it needs its own.
const vite = ['vite.config.ts', 'vite.config.mts', 'vite.config.js', 'vite.config.mjs'].find(
  exists,
);
if (vite) {
  const text = read(vite);
  const alias = `resolve: { alias: { '@': fileURLToPath(new URL('./${base || '.'}', import.meta.url)) } },`;
  const typed = vite.endsWith('ts') ? Boolean(deps['@types/node']) : true;
  if (/['"]@['"]\s*:|find:\s*['"]@['"]|tsconfigPaths/.test(text)) {
    // It has one already.
  } else if (typed && !/\bresolve\s*:/.test(text) && /defineConfig\(\s*\{/.test(text)) {
    const start = text.includes('fileURLToPath')
      ? ''
      : "import { fileURLToPath } from 'node:url';\n";
    write(
      vite,
      start + text.replace(/defineConfig\(\s*\{/, (found) => `${found}\n  ${alias}`),
      'added the `@` alias',
    );
  } else {
    todo.push(
      `Add this to resolve.alias in ${vite}:\n` +
        `    '@': fileURLToPath(new URL('./${base || '.'}', import.meta.url)),\n` +
        "  with this at the top: import { fileURLToPath } from 'node:url';" +
        (typed ? '' : '\n  That import needs @types/node in the project.'),
    );
  }
} else if (!deps.next) {
  todo.push(
    'Check that your bundler knows the `@/` alias. Vite and webpack each need it in their own config.',
  );
}

// 2. components.json, which the shadcn CLI reads.

const css = [
  'index.css',
  'app/globals.css',
  'styles/globals.css',
  'globals.css',
  'App.css',
  'main.css',
]
  .map(inBase)
  .find(exists);

if (exists('components.json')) {
  let json;
  try {
    json = JSON.parse(read('components.json'));
  } catch {
    stop(
      `Could not read components.json. Add this to its "registries":\n  "@diorama": "${registry}"`,
    );
  }
  if (json.registries?.['@diorama'] !== registry) {
    json.registries = { ...json.registries, '@diorama': registry };
    write('components.json', `${JSON.stringify(json, null, 2)}\n`, 'added the @diorama registry');
  }
} else {
  const json = {
    $schema: 'https://ui.shadcn.com/schema.json',
    style: 'new-york',
    rsc: Boolean(deps.next),
    tsx: true,
    // The kits don't use Tailwind, but the CLI needs this block.
    tailwind: {
      config: '',
      css: css || inBase('index.css'),
      baseColor: 'neutral',
      cssVariables: true,
    },
    aliases: { components: '@/components', ui: '@/components/ui', utils: '@/lib/utils' },
    registries: { '@diorama': registry },
  };
  write('components.json', `${JSON.stringify(json, null, 2)}\n`, 'created');
}

// 3. The install itself, with the project's own package manager.

function findRunner() {
  const named = String(pack.packageManager || '').split('@')[0];
  if (named === 'bun' || exists('bun.lock') || exists('bun.lockb')) return ['bunx'];
  if (named === 'pnpm' || exists('pnpm-lock.yaml')) return ['pnpm', 'dlx'];
  return ['npx', '--yes'];
}

/** The script itself may have come down a pipe, so questions are asked on the terminal. */
function terminal() {
  if (process.stdin.isTTY) return 'inherit';
  try {
    return fs.openSync('/dev/tty', 'r');
  } catch {
    return 'ignore';
  }
}

const names = items.map((item) => `@diorama/${item}`);
const [command, ...first] = findRunner();
const rest = [...first, 'shadcn@latest', 'add', ...names, '--yes'];
const line = [command, ...rest].join(' ');

if (dry || noInstall) {
  todo.push(`Install with: ${line}`);
} else {
  console.log(`\n${line}\n`);
  const result = spawnSync(command, rest, {
    stdio: [terminal(), 'inherit', 'inherit'],
    shell: process.platform === 'win32',
  });
  if (result.error || result.status !== 0) {
    stop(
      `The install did not finish. What was set up before it is in place, so you can run it again:\n  ${line}`,
    );
  }
  done.push(`${inBase('components/ui')}: installed ${items.join(', ')}`);
}

// 4. The kit's linter rules. The CLI can't edit a config, so it only prints these lines.

function lint() {
  const file = '.oxlintrc.json';
  const json = exists(file) ? parse(read(file)) : {};
  const lines = kits.map((kit) => `./lint/${kit}/oxlint.json`);
  if (!dry && !lines.every(exists)) {
    return todo.push(
      'The linter rules are not installed yet. Run this again after the install to turn them on.',
    );
  }
  if (!json)
    return todo.push(`Could not read ${file}. Add ${lines.join(' and ')} to its "extends".`);

  const before = JSON.stringify(json);
  json.extends = [...new Set([...(json.extends || []), ...lines])];
  json.settings = json.settings || {};
  json.settings.outtrue = {
    primitives: `@/components/ui/${kits[0]}`,
    ...(base === 'src' ? {} : { alias: { '@/': base ? `${base}/` : '' } }),
    ...json.settings.outtrue,
  };
  if (JSON.stringify(json) === before) return undefined;
  return write(
    file,
    `${JSON.stringify(json, null, 2)}\n`,
    `turned on the linter rules of ${kits.join(', ')}`,
  );
}
lint();

// 5. Say what happened.

const list = (title, lines) => {
  if (lines.length > 0) console.log(`\n${title}\n${lines.map((entry) => `  ${entry}`).join('\n')}`);
};
list(dry ? 'This would change:' : 'Changed:', done);
list('Left for you:', todo);
if (done.length === 0 && todo.length === 0) console.log('\nEverything was already set up.');
if (!dry && !noInstall) {
  const kit = kits[0];
  console.log(
    `\nThe ${kit} kit is in ${inBase(`components/ui/${kit}`)}. Import a component by its file:\n` +
      `  import { Button } from '@/components/ui/${kit}/button';\n` +
      'It sets the background, text colour and font of the page as soon as one is imported.\n',
  );
}
