---
name: use-water-kit
description: Build and review interfaces with the water kit, the Diorama design kit on Base UI. Use when a project has components in components/ui/water, when asked to install or use the water kit, or when adding screens, forms, menus or dialogs to a project that uses it. Covers installing, importing, choosing a component, its tokens for space, type and width, and the kit's rules for layout, buttons, colour, shadows, icons and motion.
---

# Use the water kit

The water kit is a set of React components on [Base UI](https://base-ui.com), styled with CSS modules. Its page is a cool, plain sheet. Every control on it is a round drop of ink that fills when you point at it and ripples when you press it. The kit does the motion. Your job is to compose its parts and not to restyle them.

Its files are copied into the project, so they are the reference. Before you use a component, read its `.tsx` file: it is short, and it lists every part.

## Check that it is installed

Look for `components/ui/water` under the project's source folder. If it is there, skip to "Import".

To install it, the project needs React 18 or 19, a bundler that reads CSS modules (Vite and Next.js both do), and an `@/` alias for its source folder in `tsconfig.json` and in the bundler.

The quickest way is one command, run in the project's root. It works whether or not the project has used the shadcn CLI:

```sh
curl -fsSL https://jacogrande.github.io/diorama/init.js | node - water
```

It writes `components.json` or adds the registry to it, adds the `@/` alias to the tsconfig files and to a Vite config, installs the kit with the project's package manager, and adds the kit's linter rules to `.oxlintrc.json`. It prints what it changed and what it left for you, so read that and do what is left. Add `--dry-run` to see the list first. To install only some components, name them in place of the kit: `node - water-button water-dialog`.

If you can't run it, do the same by hand:

1. Add a `components.json` at the project's root, or add the `registries` entry to the one it has. The project doesn't need Tailwind, but the file needs the `tailwind` block, and `css` should name a stylesheet that exists.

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

2. Install the whole kit, or only what the task needs. Shared files come along with any one component.

   ```sh
   bunx shadcn@latest add @diorama/water
   bunx shadcn@latest add @diorama/water-button @diorama/water-dialog
   ```

   Use the project's own runner: `npx` and `pnpm dlx` work in place of `bunx`.

3. The install prints a few lines for `.oxlintrc.json`. Add them, so that the kit's linter rules run.

Without `components.json` the files land in a `water` folder at the project's root, which is the wrong place. Installing any component also sets the background, text colour and font of `body`, so the page takes the kit's colours at once. Ask before you install into a project that has its own design system.

## Import

Each component has its own file. Import from it, and not from a barrel.

```tsx
import { Button } from '@/components/ui/water/button';
import { Dialog } from '@/components/ui/water/dialog';
import { Field } from '@/components/ui/water/field';
import { PlusIcon } from '@/components/ui/water/icons';
```

The API is Base UI's: a component is an object of parts, such as `Dialog.Root`, `Dialog.Trigger` and `Dialog.Popup`, and each part takes Base UI's props. For how a part behaves, read the Base UI docs for that component. The kit adds a few layout parts, marked in each file:

- `Dialog.Intro` and `Dialog.Actions`, and the same on `AlertDialog`. `Drawer.Actions`.
- `Checkbox.Label`, `Switch.Label`, `NumberField.Label`: the label that wraps the control, so the words are part of what you press.
- `Select.Field`, `Combobox.Field`, `PasswordField.Field`, `OTPField.Field`: the label and control as one block.
- `RadioGroupItem` and `RadioGroupCaption`, `CheckboxGroupItem` and `CheckboxGroupCaption`, `ToggleGroupItem`, `TogglePanel`, `InputLabel`.

To make a trigger look like a button of another tone, pass it through `render`: `<Menu.Trigger render={<Button data-tone="quiet" />}>`.

## Choose a component

| For                                   | Use                                                                     |
| ------------------------------------- | ----------------------------------------------------------------------- |
| An action                             | `Button`                                                                |
| One line of text                      | `Field` with `Field.Control`, or `Input` alone                          |
| A number, a password, a one-time code | `NumberField`, `PasswordField`, `OTPField`                              |
| One of a few, all visible             | `RadioGroup`, or `ToggleGroup` for icons                                |
| One of many                           | `Select`. `Combobox` or `Autocomplete` when people will type to find it |
| On or off, at once                    | `Switch`                                                                |
| On or off, saved with a form          | `Checkbox`, `CheckboxGroup`                                             |
| A value on a scale                    | `Slider`. `Meter` and `Progress` to show one                            |
| Rows that share the same columns      | `Table`                                                                 |
| Views of one thing                    | `Tabs`                                                                  |
| Actions on a thing                    | `Menu`, `ContextMenu`, `Menubar`, `Toolbar`                             |
| A question that blocks                | `Dialog`. `AlertDialog` when it can't be undone                         |
| A side sheet                          | `Drawer`                                                                |
| Extra detail in place                 | `Popover`, `Tooltip`, `PreviewCard`                                     |
| Hide and show                         | `Accordion`, `Collapsible`                                              |
| Word that something happened          | `Toast`                                                                 |
| Site navigation                       | `NavigationMenu`                                                        |
| A group of fields, a form             | `Fieldset`, `Form`                                                      |
| The rest                              | `Avatar`, `Listbox`, `ScrollArea`, `Separator`                          |

A table is `Table.Container` round `Table.Root`, with `Table.Header`, `Table.Body` and `Table.Footer` in it. Name it with a `Table.Caption`, name each row with a `Table.RowHead`, and put `data-numeric` on a column of numbers. Base UI has no table, so read `table.tsx` for the rest.

There is no card. Group things with space and one ruled line, as the accordion and fieldset do.

Every component has a comment above its export that says what it is, how it works, when to use it and when not to, with an example. Read it in `components/ui/water/<name>.tsx` before you use a component for the first time.

## Lay out a screen

The kit has tokens for space, type and width. Use them for everything you lay out, and never type a length by hand.

**Space** is one scale. The gap inside a group is at least one step smaller than the gap round it.

| Token              | Size | What it goes between                                |
| ------------------ | ---- | --------------------------------------------------- |
| `--water-space-1`  | 2px  | Rows packed in a panel                              |
| `--water-space-2`  | 4px  | A label and its control                             |
| `--water-space-3`  | 6px  | An icon and its word. A title and the line under it |
| `--water-space-4`  | 8px  | Controls side by side. A heading and its text       |
| `--water-space-5`  | 12px | Rows in a list. A control and the note beside it    |
| `--water-space-6`  | 16px | One field and the next                              |
| `--water-space-7`  | 20px | The padding of a dialog                             |
| `--water-space-8`  | 24px | Groups in a section. The side padding of a page     |
| `--water-space-9`  | 32px | Parts of one section                                |
| `--water-space-10` | 48px | One section and the next. The top of a page         |
| `--water-space-11` | 64px | The foot of a page                                  |

**Type** has five steps. Each is a class in `theme.module.css` that sets size, line height, weight and colour together. Take it with `composes: headline from '<path>/theme.module.css'`, with the relative path to the kit's folder. Or set `font-size` and `line-height` from the tokens: the line height of `--water-text-title` is `--water-leading-title`, and so on.

| Step     | Class           | Token                   | Size         | Weight     | What it sets                         |
| -------- | --------------- | ----------------------- | ------------ | ---------- | ------------------------------------ |
| Display  | `display`       | `--water-text-display`  | 36px to 68px | 600        | The opening line of a page with room |
| Headline | `headline`      | `--water-text-headline` | 28px on 32px | 600        | The one title of a screen            |
| Title    | `title`         | `--water-text-title`    | 18px on 24px | 600        | The title of a dialog or a section   |
| Text     | `note`, `label` | `--water-text`          | 14px on 20px | 400 or 500 | Everything else you read or press    |
| Small    | `minor`         | `--water-text-small`    | 12px on 16px | 400        | A caption, a group's name, a tooltip |

The weights are `--water-weight-text`, 400, for running text, `--water-weight-label`, 500, for labels and the words on controls, and `--water-weight-title`, 600, for titles.

**Width**: `--water-field-width`, 16rem, for a field and so a form. `--water-column`, 24rem, for a dialog or a narrow column. `--water-measure`, 34rem, for the longest line of text. `--water-page-width`, 72rem, for a whole page.

The rules:

- **One headline to a screen.** Sections under it have titles. Go no more than three steps deep.
- **A page** is at most `--water-page-width` wide, with `--water-space-10` above it, `--water-space-8` at its sides and `--water-space-11` below.
- **Rule, don't box.** Start a section with a one pixel line in `--water-rule`, and open a list or a table with one in `--water-ink`. Don't put content in cards. Only what scrolls keeps a box.
- **Flush left.** A page, a form and a block of text start on one left edge. Centre nothing but a dialog. In a dialog the buttons sit at the right, with the main one last.
- **A heading sits on what it heads:** `--water-space-4` under it, and at least `--water-space-9` over it.
- **Fields stay 16rem wide** on any screen. Extra width becomes a second column or stays empty. Don't stretch a field across the page.
- **Rank with size, weight and ink.** Make what matters less `--water-dim`. Don't rank with capitals, a colour or an underline, and don't put bold in the middle of a sentence.
- **Text stops at the measure.** Give a paragraph `max-width: var(--water-measure)`.

## Rules to keep

These are what make a screen read as this kit. Break one only when the person asks.

- **One main button per view.** A plain `Button` is the filled one. Give every other button `data-tone="quiet"`. Give a button that deletes `data-color="red"`. In an alert dialog, the red button that goes through with it is the filled one.
- **Use the kit's control.** Don't write a `<button>`, an `<input>` or a hand-made menu when the kit has one. The linter reports it.
- **No shadows on the page.** Only what floats has one, and the kit's menus, popovers, dialogs and toasts already do. Don't add `box-shadow` to anything you lay out.
- **Everything is round.** Don't set a `border-radius` of your own on a control. For a shape of your own, use `--water-round` for a pill and `--water-sheet-round` for a panel.
- **Ink is what is on. Red is what is wrong or can't be undone.** Don't bring in another colour, and don't use red for emphasis.
- **Don't add motion.** No transitions, hover effects or entrance animations of your own on the kit's controls. If something of yours must ripple when pressed, put `composes: ripple from '<path>/theme.module.css'` in its class, with the relative path to the kit's folder.
- **Don't override the kit's classes.** Lay controls out with a wrapper of your own. If a component must change, change its file in `components/ui/water`, so that every use changes.
- **A label for every control.** Use the `Label` part or `Field.Label`, and `aria-label` on a button that is only an icon.

## Your own styles

Write CSS modules, and take every colour, size and time from the kit's variables. They are set on `:root` by `theme.module.css` and change with dark mode by themselves, so never write a raw colour.

| Variable                                        | What it is                                               |
| ----------------------------------------------- | -------------------------------------------------------- |
| `--water-page`, `--water-sheet`                 | The page, and anything that sits on it or floats over it |
| `--water-wash`, `--water-wash-strong`           | A pale fill, and the one under the pointer               |
| `--water-ink`, `--water-on-ink`                 | Text and filled things, and the text on them             |
| `--water-dim`, `--water-faint`                  | Secondary text, and disabled or placeholder text         |
| `--water-rule`, `--water-bound`                 | A ruled line, and the outline of a control               |
| `--water-signal`, `--water-signal-text`         | Red as a fill, and as text                               |
| `--water-control`                               | The height of a button, field or row                     |
| `--water-round`, `--water-sheet-round`          | The corner of a control, and of a panel                  |
| `--water-quick`, `--water-flow`, `--water-exit` | A change of colour, a move, and leaving                  |
| `--water-font`                                  | The typeface                                             |

Space, type and width have tokens too: see "Lay out a screen". Headings take the kit's font by themselves. Use `font-variant-numeric: tabular-nums` for numbers in a column. Dark mode follows `prefers-color-scheme`, so don't build a theme switch unless asked.

## Icons

Use the kit's set from `icons.tsx`, and no other library beside it. Icons are lines with round ends at 16px, and they take the text colour.

```tsx
<Button data-tone="quiet"><DownloadIcon />Download</Button>
<Icon name={open ? 'minus' : 'plus'} />
<CheckIcon draw />
```

- A named icon, such as `SearchIcon` or `TrashIcon`, shows one icon. `iconNames` lists all of them.
- `<Icon name>` turns into the new icon when the name changes. Use it for a control with two states.
- `draw` draws the strokes as the icon appears. A number from 0 to 1 holds it part drawn.

If the set lacks an icon, add its strokes to `shapes` in `icons.tsx` with the pen functions there. Don't paste in an SVG from another set.

## Words

Sentence case everywhere. A button says what it does, as in "Save changes". No em dashes: the linter reports them. If the `improve-microcopy` skill is available, use it for the text.

## Before you finish

Run the project's linter, and fix what the kit's rules report. Look through the styles you wrote for a length, a font size or a colour typed by hand, and put a token in its place. Check the screen in light and dark, and with a keyboard: every control should show the ink focus ring.
