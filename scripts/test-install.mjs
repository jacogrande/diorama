// Installs a component from every kit into an empty app, as the shadcn CLI would, and checks that
// the kit's linter rules came with it and work there.
// Usage: bun run test:install
import { execFile } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { isDeepStrictEqual, promisify } from 'node:util';

const run = promisify(execFile);
const shadcn = path.resolve('node_modules/.bin/shadcn');
const oxlint = path.resolve('node_modules/.bin/oxlint');
const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'diorama-install-'));
const registry = path.join(temp, 'registry');

/** One mistake for each place the rules come from: Oxlint, Outtrue and our own plugins. */
const mistakes = {
  'jsx-a11y/alt-text': '<img src="photo.png" />',
  'outtrue/no-rebuilt-primitives': '<button type="button">Save</button>',
  'baseline/no-em-dash': '<p>Save \u2014 then close</p>',
  'pico/known-tone': '<Tag data-tone="offical">Published</Tag>',
};

const app = {
  'package.json': { name: 'app', private: true, type: 'module' },
  'tsconfig.json': { compilerOptions: { jsx: 'react-jsx', paths: { '@/*': ['./src/*'] } } },
  'components.json': {
    style: 'new-york',
    rsc: false,
    tsx: true,
    tailwind: { config: '', css: 'src/index.css', baseColor: 'neutral', cssVariables: true },
    aliases: { components: '@/components', ui: '@/components/ui', utils: '@/lib/utils' },
  },
};

async function readRules(bin, cwd) {
  const { stdout } = await run(bin, ['--print-config', 'src'], { cwd });
  return JSON.parse(stdout).rules;
}

async function testKit(kit) {
  const item = path.join(registry, `${kit}-button.json`);
  if (!fs.existsSync(item)) {
    throw new Error(`Add kits/${kit}/registry.json to "include" in the root registry.json.`);
  }

  const cwd = path.join(temp, kit);
  fs.mkdirSync(path.join(cwd, 'src'), { recursive: true });
  fs.writeFileSync(path.join(cwd, 'src/index.css'), '');
  for (const [name, content] of Object.entries(app)) {
    fs.writeFileSync(path.join(cwd, name), JSON.stringify(content));
  }

  // Ends stdin, so a question from the CLI fails the test and doesn't hang it.
  const install = run(shadcn, ['add', item, '--yes'], { cwd, timeout: 180_000 });
  install.child.stdin.end();
  await install;

  // Use the config that the install tells people to paste.
  const { docs } = JSON.parse(fs.readFileSync(item, 'utf8'));
  const config = docs.slice(docs.indexOf('{'), docs.lastIndexOf('}') + 1);
  fs.writeFileSync(path.join(cwd, '.oxlintrc.json'), config);

  const installedOxlint = path.join(cwd, 'node_modules/.bin/oxlint');
  const expected = await readRules(oxlint, path.join('kits', kit));
  const installed = await readRules(installedOxlint, cwd);
  if (!isDeepStrictEqual(installed, expected)) {
    throw new Error('The installed rules differ from the ones in the kit.');
  }

  const planted = Object.keys(mistakes).filter(
    (rule) => expected[rule.replace('jsx-a11y', 'jsx_a11y')],
  );
  if (planted.length === 0) {
    throw new Error('No mistake here breaks its rules. Add one that does to `mistakes`.');
  }
  const elements = planted.map((rule) => mistakes[rule]).join('\n    ');
  fs.writeFileSync(
    path.join(cwd, 'src/page.tsx'),
    `export const Page = () => (\n  <main>\n    ${elements}\n  </main>\n);\n`,
  );

  // Oxlint exits with 1 when it reports an error.
  const { stdout } = await run(installedOxlint, ['-f', 'json', 'src/page.tsx'], { cwd }).catch(
    (error) => error,
  );
  const reported = JSON.parse(stdout).diagnostics.map(({ code }) => code);
  const missed = planted.filter((rule) => !reported.includes(rule.replace(/\/(.+)/, '($1)')));
  if (missed.length > 0) throw new Error(`Nothing reported ${missed.join(', ')}.`);

  return `installs, and reports ${planted.join(', ')}`;
}

try {
  await run(shadcn, ['build', '--output', registry]);
  const kits = fs
    .readdirSync('kits')
    .filter((kit) => fs.existsSync(path.join('kits', kit, 'package.json')));
  const results = await Promise.allSettled(kits.map(testKit));
  results.forEach(({ status, value, reason }, index) => {
    if (status === 'fulfilled') return console.log(`${kits[index]}: ${value}`);
    process.exitCode = 1;
    console.error(`${kits[index]}: ${reason.message}\n${reason.stdout ?? ''}`);
  });
} finally {
  fs.rmSync(temp, { recursive: true, force: true });
}
