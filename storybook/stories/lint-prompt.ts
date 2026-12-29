import type { Level, LintConfig, Rule } from 'virtual:lint';

/** A rule's level and options, whichever way the config wrote them. */
export interface Setting {
  level: Level;
  options: unknown[];
}

export type Settings = Record<string, Setting>;

const off: Setting = { level: 'off', options: [] };

function toSetting(entry: NonNullable<LintConfig['rules']>[string]): Setting {
  if (typeof entry === 'string') return { level: entry, options: [] };
  const [level, ...options] = entry;
  return { level, options };
}

function toEntry({ level, options }: Setting) {
  return level === 'off' || options.length === 0 ? level : [level, ...options];
}

export function isSame(a: Setting, b: Setting) {
  return JSON.stringify(toEntry(a)) === JSON.stringify(toEntry(b));
}

/** The kits a kit extends, nearest first. */
export function parentsOf(kit: string, configs: Record<string, LintConfig>): string[] {
  return (configs[kit].extends ?? []).flatMap((file) => {
    const parent = file.split('/').at(-2) ?? '';
    return configs[parent] ? [parent, ...parentsOf(parent, configs)] : [];
  });
}

type JsPlugin = NonNullable<LintConfig['jsPlugins']>[number];
const nameOf = (plugin: JsPlugin) => (typeof plugin === 'string' ? plugin : plugin.name);
const specifierOf = (plugin: JsPlugin) => (typeof plugin === 'string' ? plugin : plugin.specifier);

const loadsA11y = (kits: string[], configs: Record<string, LintConfig>) =>
  kits.some((kit) => configs[kit].plugins?.includes('jsx-a11y'));

/** What the linter does with each rule when it reads these kits, listed nearest first. */
export function settingsFor(
  kits: string[],
  configs: Record<string, LintConfig>,
  rules: Rule[],
): Settings {
  // Oxlint turns on a built-in plugin's own defaults, as warnings, once a config loads it.
  const byDefault: Setting = loadsA11y(kits, configs) ? { level: 'warn', options: [] } : off;
  const written = Object.assign({}, ...kits.toReversed().map((kit) => configs[kit].rules));
  return Object.fromEntries(
    rules.map(({ id }) => [
      id,
      written[id] ? toSetting(written[id]) : id.startsWith('jsx-a11y/') ? byDefault : off,
    ]),
  );
}

interface Request {
  kit: string;
  configs: Record<string, LintConfig>;
  rules: Rule[];
  /** Whether the kit should build on another kit's rules, and which kit's. */
  parent: string | undefined;
  settings: Settings;
  newRules: string;
}

const code = (value: unknown) => `\`${JSON.stringify(value)}\``;

/** Instructions for Claude, or undefined if nothing would change. */
export function toPrompt({ kit, configs, rules, parent, settings, newRules }: Request) {
  const config = configs[kit];
  const file = `kits/${kit}/oxlint.json`;
  const parents = parentsOf(kit, configs);
  const current = settingsFor([kit, ...parents], configs, rules);
  const changed = rules.filter(({ id }) => !isSame(settings[id], current[id]));
  const switches = parent !== parents[0];
  const request = newRules.trim();
  if (!switches && changed.length === 0 && !request) return undefined;

  const sections = [`Change the linter rules of the ${kit} kit, in \`${file}\`.`];

  const heirs = Object.keys(configs).filter((name) => parentsOf(name, configs).includes(kit));
  if (heirs.length > 0) {
    sections.push(`These kits extend ${kit}, so they change too: ${heirs.join(', ')}.`);
  }

  if (switches) {
    const lineage = parent ? [parent, ...parentsOf(parent, configs)] : [];
    const inherited = settingsFor(lineage, configs, rules);
    const used = rules.filter(({ id }) => settings[id].level !== 'off');
    const a11y = used.some(({ id }) => id.startsWith('jsx-a11y/'));
    const written = rules.filter(({ id }) =>
      parent
        ? !isSame(settings[id], inherited[id])
        : settings[id].level !== 'off' || (a11y && id.startsWith('jsx-a11y/')),
    );
    const isUsed = (plugin: string) => used.some(({ id }) => id.startsWith(`${plugin}/`));
    const sources = [kit, ...(parent ? [] : parents)];
    const jsPlugins = sources
      .flatMap((name) => configs[name].jsPlugins ?? [])
      .filter((plugin) => isUsed(nameOf(plugin)));
    const next: LintConfig = {
      ...(parent && { extends: [`../${parent}/oxlint.json`] }),
      ...(!parent && a11y && { plugins: ['jsx-a11y'] }),
      ...(jsPlugins.length > 0 && { jsPlugins }),
      rules: Object.fromEntries(
        written.map(({ id }) => [id, toEntry(settings[id])]),
      ) as LintConfig['rules'],
    };
    sections.push(
      parent
        ? `Make it extend the ${parent} kit and keep only what differs. Replace \`extends\`, \`plugins\`, \`jsPlugins\` and \`rules\` with these, and leave its other keys alone:`
        : `Give it its own full set of rules, so it no longer extends another kit. Replace \`extends\`, \`plugins\`, \`jsPlugins\` and \`rules\` with these, and leave its other keys alone:`,
      `\`\`\`json\n${JSON.stringify(next, null, 2)}\n\`\`\``,
    );
    if (!parent) {
      const files = parents.flatMap((name) =>
        (configs[name].jsPlugins ?? [])
          .filter((plugin) => jsPlugins.includes(plugin))
          .map(specifierOf)
          .filter((specifier) => specifier.startsWith('.'))
          .map((specifier) => `\`kits/${name}/${specifier.slice(2)}\``),
      );
      if (files.length > 0) sections.push(`Copy ${files.join(' and ')} into \`kits/${kit}\`.`);
    }
  } else if (changed.length > 0) {
    const inherited = settingsFor(parents, configs, rules);
    const lines = changed.map(({ id }) => {
      const now = `It is ${code(toEntry(current[id]))} now.`;
      return parent && config.rules?.[id] && isSame(settings[id], inherited[id])
        ? `- Remove \`${id}\`, so the kit uses ${parent}'s ${code(toEntry(inherited[id]))} again. ${now}`
        : `- Set \`${id}\` to ${code(toEntry(settings[id]))}. ${now}`;
    });
    const lineage = [kit, ...parents];
    const turnedOn = (plugin: string) =>
      changed.some(({ id }) => id.startsWith(`${plugin}/`) && settings[id].level !== 'off');
    if (turnedOn('jsx-a11y') && !loadsA11y(lineage, configs)) {
      lines.push(
        '- Add `"jsx-a11y"` to `plugins`. That turns on its other rules as warnings, so set each one that isn’t listed here to `"off"`.',
      );
    }
    const loaded = lineage.flatMap((name) => (configs[name].jsPlugins ?? []).map(nameOf));
    for (const [name, { jsPlugins = [] }] of Object.entries(configs)) {
      for (const plugin of jsPlugins) {
        if (loaded.includes(nameOf(plugin)) || !turnedOn(nameOf(plugin))) continue;
        loaded.push(nameOf(plugin));
        const local = specifierOf(plugin).startsWith('.');
        const copy = `Copy \`kits/${name}/${specifierOf(plugin).slice(2)}\` into \`kits/${kit}\` and add`;
        lines.push(`- ${local ? copy : 'Add'} ${code(plugin)} to \`jsPlugins\`.`);
      }
    }
    sections.push(`In \`rules\`:\n\n${lines.join('\n')}`);
  }

  if (request) {
    sections.push(
      `Also add these rules:\n\n${request.replace(/^/gm, '> ')}`,
      `If Oxlint or Outtrue already has a rule that does this, turn that on. Otherwise write it in \`kits/${kit}/oxlint-plugin-${kit}.mjs\`, an [Oxlint JS plugin](https://oxc.rs/docs/guide/usage/linter/js-plugins.html) in one file with no imports. Load it with \`{ "name": "${kit}", "specifier": "./oxlint-plugin-${kit}.mjs" }\` in \`jsPlugins\`, and turn each rule on as \`${kit}/<rule>\`. Give each rule a one-sentence \`meta.docs.description\` that says what it reports. Check each one against code that should fail and code that should pass.`,
    );
  }

  sections.push(
    'Then run `bun run registry`, so installs get the new rules, and `bun run lint`. If the linter reports something, show me and suggest a fix. Don’t change a component, turn off a rule or add a disable comment to make it pass.',
  );
  return `${sections.join('\n\n')}\n`;
}
