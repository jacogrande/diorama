# Diorama

A directory of design kits built on [Base UI](https://base-ui.com).

| Kit                               | What it is                                           |
| --------------------------------- | ---------------------------------------------------- |
| [baseline](./kits/baseline)       | Base UI with the stock styles from its docs examples |
| [crayon](./kits/crayon)           | Cut paper and wax crayon, with animated pictures     |
| [swiss-fluid](./kits/swiss-fluid) | A Swiss sheet where ink moves like a lava lamp       |

```sh
pnpm install
pnpm storybook   # http://localhost:6006
```

One Storybook shows every kit. In its toolbar, pick a **kit** from the menu and switch between light
and dark with the **sun/moon** button. The **Linter rules** page edits the chosen kit's rules.

## Layout

- `kits/<name>/src/components`: a kit's components and styles.
- `kits/<name>/src/pages`: pages that only this kit has. Optional, and they don't install with it.
- `kits/<name>/oxlint.json`: the linter rules that install with the kit.
- `storybook`: the viewer, with the component examples and demo pages that all kits share.
- `.agents/skills/unslop-kit`: our design rules, as a skill for Codex and Claude. Claude reads it
  through a link in `.claude/skills`.

## Add a kit

1. Copy `kits/baseline` to `kits/<name>` and change `name` in its `package.json` to
   `@diorama/<name>`.
2. Replace its `oxlint.json` with `{ "extends": ["../baseline/oxlint.json"] }`, so it starts from the
   baseline rules, and delete its `oxlint-plugin-baseline.mjs`.
3. Run `pnpm install` and restart Storybook. The kit appears in the toolbar menu.
4. Restyle the CSS, following the `unslop-kit` skill. For dark mode, use
   `@media (prefers-color-scheme: dark)`; the viewer's mode button controls it.
5. Run `pnpm typecheck` and `pnpm lint`. The first fails if the kit is missing a component that the
   examples use.
6. Run `pnpm registry` to write the kit's `registry.json`, which is what the shadcn CLI installs
   from, and add that file to `include` in the root `registry.json`.

A page of the kit's own goes in `src/pages`. To show it, add a story like
`storybook/stories/crayon.stories.tsx`, and restart Storybook.

## Linter rules

Every kit has [Oxlint](https://oxc.rs/docs/guide/usage/linter) rules that check the projects it's
installed in. The baseline rules come from [Outtrue](https://github.com/jakubkrehel/outtrue) and
Oxlint's own accessibility rules, plus our own ban on em dashes. They cover JSX and Tailwind classes, but not CSS files.

A kit's `oxlint.json` can do one of two things:

- **Build on another kit's rules.** Extend `../<kit>/oxlint.json` and list only what differs. A rule
  you list replaces the inherited one, options included.
- **Have its own full set.** Leave out `extends`.

To write new rules for a kit, put them in an
[Oxlint JS plugin](https://oxc.rs/docs/guide/usage/linter/js-plugins.html) in the kit's folder,
named `oxlint-plugin-<kit>.mjs`, and load it with a `./` path in `jsPlugins`. Keep the plugin in one file, because only that file installs.

To change a kit's rules, open **Linter rules** in Storybook and pick the kit in the toolbar. Set the
rules you want, copy the prompt and paste it into Claude Code in this repo.

After any change, run `pnpm lint`, which checks each kit's components against its own rules, and
`pnpm registry`. If a kit extends another, `pnpm registry` also copies the inherited rules to
`kits/<name>/inherited`. Commit those copies, but don't edit them.

### In a project that installs a kit

Installing a kit, or any one component, also installs Oxlint and puts the rules in `lint/<kit>`. The
shadcn CLI can't edit an existing config, so it prints the lines to add to `.oxlintrc.json`:

```json
{
  "extends": ["./lint/baseline/oxlint.json"],
  "settings": { "outtrue": { "primitives": "@/components/ui/baseline" } }
}
```

`primitives` is the folder the kit is in. If `@/` isn't `src/` in the project, add
`"alias": { "@/": "" }` beside it, with the right folder.

## Checks

GitHub runs these on every pull request and on `main`. To run them yourself:

| Check                  | Command                                          |
| ---------------------- | ------------------------------------------------ |
| Registry is up to date | `pnpm registry`, then commit any file it changes |
| Typecheck              | `pnpm typecheck`                                 |
| Lint                   | `pnpm lint`                                      |
| Storybook build        | `pnpm build-storybook`                           |
| Test install           | `pnpm test:install`                              |
| Formatting             | `pnpm format:check`, or `pnpm format` to fix it  |

The test install puts a component from each kit into an empty app and checks that the kit's linter
rules work there. If a kit has none of the rules it tests, add a mistake that breaks one of them to
`scripts/test-install.mjs`.

## Design a kit

The `unslop-kit` skill holds the rules that keep a kit from looking generated. Name it when you ask
for design work, with `/unslop-kit` in Claude Code or `$unslop-kit` in Codex:

> /unslop-kit Make a kit based on airport signs.

To change a rule, edit [SKILL.md](./.agents/skills/unslop-kit/SKILL.md). The reviewer below uses the
same list.

## Review a kit

The `kit-aesthetics-reviewer` subagent judges a whole kit: whether it has a clear idea, feels
intentional and holds together.

In Claude Code, ask for it by name:

> Use the kit-aesthetics-reviewer agent on baseline.

In Codex, point to the file, because current models
[can't pick a custom agent by name](https://github.com/openai/codex/issues/31097):

> Spawn a subagent with no parent history. Tell it to follow the developer_instructions in
> .codex/agents/kit-aesthetics-reviewer.toml and review the baseline kit.

Both versions follow [docs/aesthetics-review.md](./docs/aesthetics-review.md), so edit the method
there. It needs Google Chrome for the screenshots.
