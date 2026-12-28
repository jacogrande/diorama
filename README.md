# Diorama

A directory of design kits built on [Base UI](https://base-ui.com).

| Kit                         | What it is                                           |
| --------------------------- | ---------------------------------------------------- |
| [baseline](./kits/baseline) | Base UI with the stock styles from its docs examples |

```sh
pnpm install
pnpm storybook   # http://localhost:6006
```

One Storybook shows every kit. In its toolbar, pick a **kit** from the menu and switch between light
and dark with the **sun/moon** button.

## Layout

- `kits/<name>/src/components`: a kit's components and styles.
- `storybook`: the viewer, with the component examples and demo pages that all kits share.
- `.agents/skills/unslop-kit`: our design rules, as a skill for Codex and Claude. Claude reads it
  through a link in `.claude/skills`.

## Add a kit

1. Copy `kits/baseline` to `kits/<name>` and change `name` in its `package.json` to
   `@diorama/<name>`.
2. Run `pnpm install` and restart Storybook. The kit appears in the toolbar menu.
3. Restyle the CSS, following the `unslop-kit` skill. For dark mode, use
   `@media (prefers-color-scheme: dark)`; the viewer's mode button controls it.
4. Run `pnpm typecheck`. It fails if the kit is missing a component that the examples use.
5. Run `pnpm registry` to write the kit's `registry.json`, which is what the shadcn CLI installs
   from, and add that file to `include` in the root `registry.json`.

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
