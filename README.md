# Diorama

A directory of design kits built on [Base UI](https://base-ui.com).

| Kit                         | What it is                                           |
| --------------------------- | ---------------------------------------------------- |
| [baseline](./kits/baseline) | Base UI with the stock styles from its docs examples |
| [crayon](./kits/crayon)     | Cut paper and wax crayon, with animated pictures     |
| [pico](./kits/pico)         | Stamp ink blue and keys to press, for government     |
| [water](./kits/water)       | A cool sheet where ink moves like drops of water     |

```sh
bun install
bun run storybook   # http://localhost:6006
```

One Storybook shows every kit. In its toolbar, pick a **kit** from the menu and switch between light
and dark with the **sun/moon** button. The **Linter rules** page edits the chosen kit's rules.

The documentation is there too, for the chosen kit. Each page under **Components** shows the comment from
that component's file. Under **Overview**, **README** and **Skill for agents** show the kit's Markdown
files. All of it is read from the files themselves.

## Install a kit

A kit installs into a project with the [shadcn CLI](https://ui.shadcn.com/docs/cli), which copies
its files in. The project needs React 18 or 19, a bundler that reads CSS modules, and an `@/` alias
for its source folder. It doesn't need Tailwind.

One command sets a project up and installs a kit. Run it in the project's root. It works in a
project that has never used the shadcn CLI:

```sh
curl -fsSL https://jacogrande.github.io/diorama/init.js | node - water
```

It does four things, and only what is missing:

- writes `components.json`, or adds the registry to the one that is there
- adds the `@/` alias to `tsconfig.json`, `tsconfig.app.json` and a Vite config
- installs the kit with the project's own package manager
- adds the kit's linter rules to `.oxlintrc.json`

Then it lists what it changed, and anything it left for you, such as a Vite config that it could
not edit safely. Add `--dry-run` to see that list and change nothing. To install only some
components, name them in place of the kit: `node - water-button water-dialog`. The script is
[`scripts/init.cjs`](scripts/init.cjs), and it has no dependencies.

To do the same by hand:

1. Add `components.json` at the project's root, or add the `registries` entry to the one it has:

   ```json
   {
     "$schema": "https://ui.shadcn.com/schema.json",
     "style": "new-york",
     "rsc": false,
     "tsx": true,
     "tailwind": {
       "config": "",
       "css": "src/index.css",
       "baseColor": "neutral",
       "cssVariables": true
     },
     "aliases": { "components": "@/components", "ui": "@/components/ui", "utils": "@/lib/utils" },
     "registries": { "@diorama": "https://jacogrande.github.io/diorama/r/{name}.json" }
   }
   ```

2. Install a whole kit by its name, or one component as `<kit>-<component>`:

   ```sh
   bunx shadcn@latest add @diorama/water
   bunx shadcn@latest add @diorama/water-button
   ```

   `npx` and `pnpm dlx` work in place of `bunx`.

3. Add the lines it prints to `.oxlintrc.json`. See
   [In a project that installs a kit](#in-a-project-that-installs-a-kit).

The files land in `components/ui/<kit>`, so a component is imported as
`@/components/ui/water/button`. Without `components.json` they land in a `<kit>` folder at the
project's root.

The registry is on GitHub Pages, beside this repo's Storybook at
<https://jacogrande.github.io/diorama>. The **Publish** workflow builds both on every push to
`main`: `bun run build-site` builds Storybook, then `shadcn build` writes one JSON file for each item
to `r/`, and `scripts/init.cjs` is copied in as `init.js`. For this to work, Pages must be on in the repo's settings, with **GitHub Actions** as its
source.

## Layout

- `kits/<name>/src/components`: a kit's components and styles.
- `kits/<name>/src/pages`: pages that only this kit has. Optional, and they don't install with it.
- `kits/<name>/oxlint.json`: the linter rules that install with the kit.
- `storybook`: the viewer, with the component examples and demo pages that all kits share.
- `.agents/skills/unslop-kit`: our design rules, as a skill for Codex and Claude. Claude reads it
  through a link in `.claude/skills`.
- `ui-skills/skills/<name>`: UI skills that every project shares. See "Shared skills" below.
- `.claude-plugin/marketplace.json`: what lets Claude Code install those skills from this repo.

## Add a kit

1. Copy `kits/baseline` to `kits/<name>` and change `name` in its `package.json` to
   `@diorama/<name>`.
2. Replace its `oxlint.json` with `{ "extends": ["../baseline/oxlint.json"] }`, so it starts from the
   baseline rules, and delete its `oxlint-plugin-baseline.mjs`.
3. Run `bun install` and restart Storybook. The kit appears in the toolbar menu.
4. Restyle the CSS, following the `unslop-kit` skill. For dark mode, use
   `@media (prefers-color-scheme: dark)`; the viewer's mode button controls it.
5. Run `bun run typecheck` and `bun run lint`. The first fails if the kit is missing a component that the
   examples use.
6. Run `bun run registry` to write the kit's `registry.json`, which is what the shadcn CLI installs
   from, and add that file to `include` in the root `registry.json`.

A page of the kit's own goes in `src/pages`. To show it, add a story like
`storybook/stories/crayon.stories.tsx`, and restart Storybook.

## Shared skills

The skills in `ui-skills/skills` aren't for this repo alone. Claude Code installs them from here
into every project on a machine, and fetches new versions as they are pushed to `main`.

| Skill                                                              | What it does                                      |
| ------------------------------------------------------------------ | ------------------------------------------------- |
| [improve-microcopy](./ui-skills/skills/improve-microcopy/SKILL.md) | Writes and reviews the text of an interface       |
| [use-water-kit](./ui-skills/skills/use-water-kit/SKILL.md)         | Installs the water kit and builds screens with it |
| [use-pico-kit](./ui-skills/skills/use-pico-kit/SKILL.md)           | Installs the pico kit and builds screens with it  |

Set it up once on each machine:

```sh
claude plugin marketplace add jacogrande/diorama
claude plugin install ui-skills@diorama
```

Both commands work for every project unless you pass `--scope`. Then turn on updates: run
`/plugin`, open **Marketplaces**, choose `diorama` and enable auto-update. It is off by default for
any marketplace that isn't Anthropic's. From then on Claude Code checks this repo a few minutes
into a session and takes whatever has changed. `/reload-plugins` loads it into a session that is
already running, and `claude plugin update ui-skills@diorama` fetches it at once.

A skill is called by its name after the plugin's, as in `/ui-skills:improve-microcopy`, and Claude
also picks one up by itself when its description fits the task.

To add a skill, make `ui-skills/skills/<name>/SKILL.md` with a `name` and a `description` at the
top, add a row to the table above, and run `claude plugin validate .`. Don't give the plugin a
`version`: without one, every commit counts as a new version, so a push is all an update takes.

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

After any change, run `bun run lint`, which checks each kit's components against its own rules, and
`bun run registry`. If a kit extends another, `bun run registry` also copies the inherited rules to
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

| Check                  | Command                                               |
| ---------------------- | ----------------------------------------------------- |
| Registry is up to date | `bun run registry`, then commit any file it changes   |
| Typecheck              | `bun run typecheck`                                   |
| Lint                   | `bun run lint`                                        |
| Storybook build        | `bun run build-storybook`                             |
| Test install           | `bun run test:install`                                |
| Formatting             | `bun run format:check`, or `bun run format` to fix it |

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
