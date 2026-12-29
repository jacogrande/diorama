---
name: use-water-kit
description: Build and review interfaces with the water kit, the Diorama design kit on Base UI. Use when a project has components in components/ui/water, when asked to install or use the water kit, or when adding screens, forms, menus or dialogs to a project that uses it. Covers installing, importing, choosing a component, and the kit's rules for buttons, colour, shadows, icons and motion.
---

# Use the water kit

The water kit is a set of React components on [Base UI](https://base-ui.com), styled with CSS modules. Its page is a cool, plain sheet. Every control on it is a round drop of ink that fills when you point at it and ripples when you press it. The kit does the motion. Your job is to compose its parts and not to restyle them.

Its files are copied into the project, so they are the reference. Before you use a component, read its `.tsx` file: it is short, and it lists every part.

## Check that it is installed

Look for `components/ui/water` under the project's source folder. If it is there, skip to "Import".

To install it, the project needs React 18 or 19, a bundler that reads CSS modules (Vite and Next.js both do), and an `@/` alias for its source folder in `tsconfig.json` and in the bundler.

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

There is no card. Group things with space and one ruled line, as the accordion and fieldset do.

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
| `--water-quick`, `--water-flow`, `--water-exit` | A change of colour, a move, and leaving                  |
| `--water-font`                                  | The typeface                                             |

Text is 14px, in weights 400, 500 and 600. Headings take the kit's font by themselves. Use `font-variant-numeric: tabular-nums` for numbers in a column. Dark mode follows `prefers-color-scheme`, so don't build a theme switch unless asked.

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

Run the project's linter, and fix what the kit's rules report. Check the screen in light and dark, and with a keyboard: every control should show the ink focus ring.
