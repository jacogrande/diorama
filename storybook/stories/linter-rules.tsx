import * as React from 'react';
import { configs, kitRules, sharedRules, type Level, type Rule } from 'virtual:lint';
import { isSame, parentsOf, settingsFor, toPrompt, type Setting } from './lint-prompt';
import s from './linter-rules.module.css';

const levels: Record<Level, string> = { off: 'Off', warn: 'Warning', error: 'Error' };

type Filter = 'all' | 'on' | 'differs' | 'edited';

/** Every rule the kit could use: the shared ones, its own, and any others its config names. */
function rulesFor(kits: string[]): Rule[] {
  const known = [...kits.flatMap((kit) => kitRules[kit]), ...sharedRules];
  const ids = new Set(known.map((rule) => rule.id));
  const others = new Set(kits.flatMap((kit) => Object.keys(configs[kit].rules ?? {})));
  return [
    ...known,
    ...[...others].filter((id) => !ids.has(id)).map((id) => ({ id, group: 'Other' })),
  ];
}

export function LinterRules({ kit }: { kit: string }) {
  if (!configs[kit]) throw new Error(`There is no "${kit}" kit. Choose one from the toolbar.`);
  const parents = parentsOf(kit, configs);
  // Any kit can build on baseline, except baseline and the kits it builds on itself.
  const candidate =
    parents[0] ??
    (kit !== 'baseline' && configs.baseline && !parentsOf('baseline', configs).includes(kit)
      ? 'baseline'
      : undefined);

  const [inherits, setInherits] = React.useState(parents.length > 0);
  const [edits, setEdits] = React.useState<Record<string, Setting>>({});
  const [newRules, setNewRules] = React.useState('');
  const [search, setSearch] = React.useState('');
  const [filter, setFilter] = React.useState<Filter>('all');
  // Clears what the options fields hold, which isn't in `edits` while it's invalid.
  const [resets, setResets] = React.useState(0);

  const parent = inherits ? candidate : undefined;
  const lineage = candidate ? [candidate, ...parentsOf(candidate, configs)] : [];
  const rules = rulesFor([...new Set([kit, ...lineage])]);
  // A kit that starts to build on another keeps the rules it wrote and takes the rest from there.
  const current = settingsFor([kit, ...(inherits ? lineage : parents)], configs, rules);
  const inherited = settingsFor(lineage, configs, rules);
  const settings = { ...current, ...edits };
  const prompt = toPrompt({ kit, configs, rules, parent, settings, newRules });

  const filters: Partial<Record<Filter, string>> = {
    all: 'All rules',
    on: 'Rules that are on',
    ...(candidate && { differs: `Different from ${candidate}` }),
    edited: 'Your changes',
  };
  const differs = ({ id }: Rule) => !isSame(settings[id], inherited[id]);
  const isEdited = ({ id }: Rule) => !isSame(settings[id], current[id]);
  const words = search.toLowerCase().split(/\s+/);
  const shown = rules.filter((rule) => {
    const text = `${rule.id} ${rule.group} ${rule.description ?? ''}`.toLowerCase();
    if (!words.every((word) => text.includes(word))) return false;
    if (filter === 'on') return settings[rule.id].level !== 'off';
    if (filter === 'differs') return differs(rule);
    return filter === 'all' || isEdited(rule);
  });
  const groups = [...new Set(shown.map((rule) => rule.group))];

  const change = (id: string, setting: Setting) =>
    setEdits((previous) => ({ ...previous, [id]: setting }));
  const reset = () => {
    setInherits(parents.length > 0);
    setEdits({});
    setNewRules('');
    setResets(resets + 1);
  };

  return (
    <main className={s.Page}>
      <div className={s.Rules}>
        <header className={s.Header}>
          <h1>Linter rules for {kit}</h1>
          <p>
            {rules.filter(({ id }) => settings[id].level !== 'off').length} of {rules.length} rules
            are on. In a project that uses this kit, each one reports what’s described below it.
          </p>
        </header>

        {candidate && (
          <fieldset className={s.Source}>
            <legend>Start from</legend>
            <label>
              <input
                type="radio"
                name="source"
                checked={inherits}
                onChange={() => setInherits(true)}
              />
              The {candidate} rules, with changes
            </label>
            <label>
              <input
                type="radio"
                name="source"
                checked={!inherits}
                onChange={() => setInherits(false)}
              />
              Its own full set
            </label>
            {!inherits && (
              <button
                type="button"
                onClick={() =>
                  setEdits(
                    Object.fromEntries(rules.map(({ id }) => [id, { level: 'off', options: [] }])),
                  )
                }
              >
                Turn every rule off
              </button>
            )}
          </fieldset>
        )}

        <div className={s.Filters}>
          <label>
            Search
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </label>
          <label>
            Show
            <select value={filter} onChange={(event) => setFilter(event.target.value as Filter)}>
              {Object.entries(filters).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>
        </div>

        {shown.length === 0 && (
          <p className={s.Empty}>
            {filter === 'edited' && !search
              ? 'You haven’t changed any rules yet.'
              : 'No rules match. Try another search, or show all rules.'}
          </p>
        )}

        {groups.map((group) => (
          <section key={group} aria-label={group}>
            <h2>{group}</h2>
            <ul className={s.List}>
              {shown
                .filter((rule) => rule.group === group)
                .map((rule) => (
                  <RuleRow
                    key={`${rule.id} ${resets}`}
                    rule={rule}
                    setting={settings[rule.id]}
                    was={isEdited(rule) ? current[rule.id] : undefined}
                    parent={parent && differs(rule) ? parent : undefined}
                    onChange={(setting) => change(rule.id, setting)}
                  />
                ))}
            </ul>
          </section>
        ))}
      </div>

      <aside className={s.Panel} aria-label="Prompt">
        <label className={s.Field}>
          Rules to add
          <textarea
            rows={4}
            value={newRules}
            placeholder="Dialogs have at most two buttons."
            onChange={(event) => setNewRules(event.target.value)}
          />
        </label>
        <Prompt text={prompt} onReset={reset} />
      </aside>
    </main>
  );
}

interface RuleRowProps {
  rule: Rule;
  setting: Setting;
  /** The setting in the kit's file, if you changed it. */
  was: Setting | undefined;
  /** The kit this rule is inherited from, if its setting differs there. */
  parent: string | undefined;
  onChange: (setting: Setting) => void;
}

function RuleRow({ rule, setting, was, parent, onChange }: RuleRowProps) {
  const id = React.useId();
  const [plugin, name] = rule.id.split(/\/(.*)/);
  const hasOptions = Boolean(rule.options?.length) || setting.options.length > 0;

  return (
    <li className={s.Rule} data-edited={was ? '' : undefined}>
      <div className={s.About}>
        <h3 id={id}>
          {name || plugin} {name && <span>{plugin}</span>}
        </h3>
        {rule.description && (
          <p>
            {rule.description
              .split('`')
              .map((part, index) => (index % 2 ? <code key={index}>{part}</code> : part))}
          </p>
        )}
        {(was || parent) && (
          <p className={s.Status}>
            {!was
              ? `Different from ${parent}`
              : was.level === setting.level
                ? 'Options changed'
                : `Changed from ${levels[was.level].toLowerCase()}`}
          </p>
        )}
        {hasOptions && setting.level !== 'off' && (
          <Options rule={rule} setting={setting} onChange={onChange} />
        )}
      </div>
      <select
        aria-labelledby={id}
        value={setting.level}
        onChange={(event) => onChange({ ...setting, level: event.target.value as Level })}
      >
        {Object.entries(levels).map(([value, label]) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>
    </li>
  );
}

function Options({ rule, setting, onChange }: Pick<RuleRowProps, 'rule' | 'setting' | 'onChange'>) {
  const errorId = React.useId();
  const [first, ...rest] = setting.options;
  const [text, setText] = React.useState(first === undefined ? '' : JSON.stringify(first, null, 2));
  const [invalid, setInvalid] = React.useState(false);

  const update = (value: string) => {
    setText(value);
    try {
      const options = value.trim() ? [JSON.parse(value), ...rest] : [];
      setInvalid(false);
      onChange({ ...setting, options });
    } catch {
      setInvalid(true);
    }
  };

  return (
    <details className={s.Options}>
      <summary>Options</summary>
      <label className={s.Field}>
        <span>
          JSON
          {rule.options?.length ? `, with any of: ${rule.options.join(', ')}. ` : '. '}
          {rule.url && (
            <a href={rule.url} target="_blank" rel="noreferrer">
              How to write them
            </a>
          )}
        </span>
        <textarea
          rows={3}
          spellCheck={false}
          value={text}
          aria-invalid={invalid}
          aria-describedby={invalid ? errorId : undefined}
          onChange={(event) => update(event.target.value)}
        />
      </label>
      {invalid && (
        <p id={errorId} className={s.Error}>
          This isn’t valid JSON, so the prompt still has the last version that was.
        </p>
      )}
    </details>
  );
}

function Prompt({ text, onReset }: { text: string | undefined; onReset: () => void }) {
  const [result, setResult] = React.useState<{ text: string; copied: boolean }>();
  const field = React.useRef<HTMLTextAreaElement>(null);

  if (!text) {
    return <p className={s.Empty}>Change a rule and a prompt for Claude appears here.</p>;
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setResult({ text, copied: true });
    } catch {
      field.current?.select();
      setResult({ text, copied: false });
    }
  };
  // A later edit makes the copy out of date.
  const status = result?.text === text ? result : undefined;

  return (
    <>
      <label className={`${s.Field} ${s.Prompt}`}>
        Prompt for Claude
        <textarea ref={field} readOnly value={text} />
      </label>
      <div className={s.Actions}>
        <button type="button" onClick={copy}>
          Copy prompt
        </button>
        <button type="button" onClick={onReset}>
          Discard changes
        </button>
      </div>
      <p className={s.Copied} role="status">
        {status &&
          (status.copied
            ? 'Copied. Paste it into Claude Code in this repo.'
            : 'The browser blocked copying. The prompt is selected, so copy it with your keyboard.')}
      </p>
    </>
  );
}
