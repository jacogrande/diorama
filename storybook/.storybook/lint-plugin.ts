import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import outtrue from 'outtrue';
import type { LintConfig, Rule } from 'virtual:lint';
import type { Plugin } from 'vite';
import { a11yRules } from './a11y-rules';
import { findKits, kitsDir } from './kits-plugin';

interface LintRule {
  meta?: { docs?: { description?: string }; schema?: unknown };
}

const outtrueReadme = path.resolve(kitsDir, '../node_modules/outtrue/README.md');

/** Outtrue options about one project's folders and files, which a kit can't know. */
const projectOptions = ['alias', 'baseline', 'functions', 'primitives'];

function optionNames(rule: LintRule): string[] {
  const schema = Array.isArray(rule.meta?.schema) ? rule.meta.schema[0] : undefined;
  return Object.keys(schema?.properties ?? {}).filter((name) => !projectOptions.includes(name));
}

/** Outtrue describes its rules only in its README, in one table per group. */
function outtrueRules(): Rule[] {
  const described = new Map<string, Pick<Rule, 'group' | 'description'>>();
  let group = '';
  for (const line of fs.readFileSync(outtrueReadme, 'utf8').split('\n')) {
    if (line.startsWith('### ')) group = line.slice(4);
    const [, name, description] = line.match(/^\| `([\w-]+)`\s*\| (.+?)\s*\|/) ?? [];
    if (name) described.set(name, { group, description });
  }
  // In the README's order, then any rules it leaves out.
  const rules = outtrue.rules as Record<string, LintRule>;
  return [...new Set([...described.keys(), ...Object.keys(rules)])]
    .filter((name) => rules[name])
    .map((name) => ({
      id: `outtrue/${name}`,
      group: 'Other',
      ...described.get(name),
      url: 'https://github.com/jakubkrehel/outtrue/blob/main/OPTIONS.md',
      options: optionNames(rules[name]),
    }));
}

function sharedRules(): Rule[] {
  const rules = outtrueRules();
  const elements = Object.entries(a11yRules).map(([name, description]) => ({
    id: `jsx-a11y/${name}`,
    group: 'HTML and ARIA',
    description,
    url: `https://oxc.rs/docs/guide/usage/linter/rules/jsx_a11y/${name}.html`,
  }));
  return [...rules, ...elements];
}

/** `virtual:lint` exports every kit's linter rules, for the rule editor. */
export function lintPlugin(): Plugin {
  const virtualId = '\0virtual:lint';

  return {
    name: 'diorama-lint',

    resolveId: (source) => (source === 'virtual:lint' ? virtualId : null),

    async load(id) {
      if (id !== virtualId) return null;
      const configs: Record<string, LintConfig> = {};
      const kitRules: Record<string, Rule[]> = {};

      for (const kit of findKits()) {
        const file = path.join(kitsDir, kit, 'oxlint.json');
        if (!fs.existsSync(file)) this.error(`The "${kit}" kit has no oxlint.json.`);
        this.addWatchFile(file);
        const config: LintConfig = JSON.parse(fs.readFileSync(file, 'utf8'));
        configs[kit] = config;
        kitRules[kit] = [];

        for (const entry of config.jsPlugins ?? []) {
          const { name, specifier } =
            typeof entry === 'string' ? { name: undefined, specifier: entry } : entry;
          if (!specifier.startsWith('.')) continue;
          const pluginFile = path.join(kitsDir, kit, specifier);
          this.addWatchFile(pluginFile);
          // The query makes Node load the file again after an edit.
          const version = fs.statSync(pluginFile).mtimeMs;
          const { default: plugin } = await import(`${pathToFileURL(pluginFile)}?v=${version}`);
          for (const [rule, value] of Object.entries<LintRule>(plugin.rules)) {
            kitRules[kit].push({
              id: `${name ?? plugin.meta.name}/${rule}`,
              group: `Made for ${kit}`,
              description: value.meta?.docs?.description,
              options: optionNames(value),
            });
          }
        }
      }

      return Object.entries({ configs, kitRules, sharedRules: sharedRules() })
        .map(([name, value]) => `export const ${name} = ${JSON.stringify(value)};`)
        .join('\n');
    },
  };
}
