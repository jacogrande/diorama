---
name: use-pico-kit
description: Build and review interfaces with the pico kit, the Diorama design kit on Base UI for official government software. Use when a project has components in components/ui/pico, when asked to install or use the pico kit, or when adding screens, forms, tables, records or dialogs to a project that uses it. Covers installing, importing, choosing a component, laying out record, list, form, settings and public pages, its tokens for margins, gaps, type, size, width and depth, and the kit's rules for buttons, status tags, colour, icons and words.
---

# Use the pico kit

The pico kit is a set of React components on [Base UI](https://base-ui.com), styled with CSS modules. It is for official government software: agendas, records, permits and bookings. It is plain, dense and exact. One strong colour, a blue-violet stamp ink, means that something is official or on. Your job is to compose its parts and not to restyle them.

Its files are copied into the project, so they are the reference. Every component has a comment above its export that says what it is, how it works, when to use it and when not to, with an example. Read it in `components/ui/pico/<name>.tsx` before you use a component for the first time.

## Check that it is installed

Look for `components/ui/pico` under the project's source folder. If it is there, skip to "Import".

To install it, the project needs React 18 or 19, a bundler that reads CSS modules (Vite and Next.js both do), and an `@/` alias for its source folder in `tsconfig.json` and in the bundler.

The quickest way is one command, run in the project's root. It works whether or not the project has used the shadcn CLI:

```sh
curl -fsSL https://jacogrande.github.io/diorama/init.js | node - pico
```

It writes `components.json` or adds the registry to it, adds the `@/` alias to the tsconfig files and to a Vite config, installs the kit with the project's package manager, and adds the kit's linter rules to `.oxlintrc.json`. It prints what it changed and what it left for you, so read that and do what is left. Add `--dry-run` to see the list first. To install only some components, name them in place of the kit: `node - pico-button pico-dialog`.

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
   bunx shadcn@latest add @diorama/pico
   bunx shadcn@latest add @diorama/pico-button @diorama/pico-dialog
   ```

   Use the project's own runner: `npx` and `pnpm dlx` work in place of `bunx`.

3. The install prints a few lines for `.oxlintrc.json`. Add them, so that the kit's linter rules run.

Without `components.json` the files land in a `pico` folder at the project's root, which is the wrong place. Installing any component also sets the background, text colour and font of `body`, so the page takes the kit's colours at once. Ask before you install into a project that has its own design system.

## Import

Each component has its own file. Import from it, and not from a barrel.

```tsx
import { Button } from '@/components/ui/pico/button';
import { Dialog } from '@/components/ui/pico/dialog';
import { Field } from '@/components/ui/pico/field';
import { Card } from '@/components/ui/pico/card';
```

The API is Base UI's: a component is an object of parts, such as `Dialog.Root`, `Dialog.Trigger` and `Dialog.Popup`, and each part takes Base UI's props. For how a part behaves, read the Base UI docs for that component. The kit adds a few layout parts, marked in each file:

- `Dialog.Intro` and `Dialog.Actions`, and the same on `AlertDialog`. `Drawer.Actions`.
- `Checkbox.Label`, `Switch.Label`, `NumberField.Label`: the label that wraps the control, so the words are part of what you press.
- `Select.Field`, `Combobox.Field`, `PasswordField.Field`, `OTPField.Field`: the label and control as one block.
- `RadioGroupItem` and `RadioGroupCaption`, `CheckboxGroupItem` and `CheckboxGroupCaption`, `ToggleGroupItem`, `InputLabel`.
- `Card`, `Table`, `Tag` and `Code`, which Base UI doesn't have.

A table is `Table.Container` round `Table.Root`, with `Table.Header`, `Table.Body` and `Table.Footer` in it, then `Table.Row`. A cell is a `Table.Head` for a column, a `Table.RowHead` for the cell that names its row, or a `Table.Cell`. `Table.SortHead` sorts, `data-selected` marks a chosen row, and `Table.Empty` stands in when there are no rows. Name every table with a `Table.Caption`, or with `aria-labelledby` that points at the title of its card.

The triggers of dialogs, drawers and menus are quiet buttons already. To give one another tone, pass it through `render`: `<Dialog.Trigger render={<Button />}>` for the main button, or `<Menu.Trigger render={<Button data-tone="flat" />}>` in a table.

## Choose a component

| For                                   | Use                                                                     |
| ------------------------------------- | ----------------------------------------------------------------------- |
| An action                             | `Button`                                                                |
| A part of a screen with a name        | `Card`                                                                  |
| Rows of records                       | `Table`. In a card, straight in `Card.Root`                             |
| The state of a record                 | `Tag`                                                                   |
| A code people copy or read out        | `Code`                                                                  |
| One line of text                      | `Field` with `Field.Control`, or `Input` alone                          |
| A number, a password, a one-time code | `NumberField`, `PasswordField`, `OTPField`                              |
| One of a few, all visible             | `RadioGroup`, or `ToggleGroup` for icons and single words               |
| One of many                           | `Select`. `Combobox` or `Autocomplete` when people will type to find it |
| On or off, at once                    | `Switch`                                                                |
| On or off, saved with a form          | `Checkbox`, `CheckboxGroup`                                             |
| A value on a scale                    | `Slider`. `Meter` and `Progress` to show one                            |
| Views of one record                   | `Tabs`                                                                  |
| Actions on a thing                    | `Menu`, `ContextMenu`, `Menubar`, `Toolbar`                             |
| A question, or up to four fields      | `Dialog`. `AlertDialog` when it can't be undone                         |
| More fields, or one row of a list     | `Drawer`                                                                |
| Extra detail in place                 | `Popover`, `Tooltip`, `PreviewCard`                                     |
| Hide and show                         | `Accordion`, `Collapsible`. Each is a card already                      |
| Word that something happened          | `Toast`                                                                 |
| Navigation of a public site           | `NavigationMenu`                                                        |
| A group of fields, a form             | `Fieldset`, `Form`                                                      |
| The rest                              | `Avatar`, `Listbox`, `ScrollArea`, `Separator`, `Toggle`                |

## Lay out a screen

Start from the kind of page:

- **A record**, such as a meeting or a permit. The title names the record, and under it are its state,
  in a `Tag`, and who last changed it. The buttons are across from the title, with the main one last.
  `Tabs` come next if there is more than one view. The content is a main column, with a side column
  for details, people and history.
- **A list**, such as all records requests. A search box and at most three filters sit in a row above
  one card. The card's title is the count, as in "24 requests". The first column names the record and
  links to it, the state is a `Tag`, and numbers are on the right. If each row has actions, they are
  one flat button at the end that opens a menu.
- **A form**. Each part with a name is a card, or a `Fieldset` when there are only a few fields. Ask
  for what identifies the record first. The main button is at the end of the form, and on the left,
  because that is where people finish. If a form has more than about ten fields, split it into pages
  and say which step it is.
- **Settings**. One card for each subject. A switch acts at once and needs no save button. Don't mix
  switches with fields that have to be saved in one card.
- **A page for the public**. No sidebar: use `NavigationMenu` or a row of links at the top. Put one
  column in the middle, as wide as `--pico-measure`, and ask or say one thing at a time.

A record page has this shape. The classes are yours, and take their lengths from the tokens below.

```tsx
<main className={s.Main}>
  <header className={s.Header}>
    <div>
      <h1>Planning Commission, 14 January</h1>
      <p>
        <Tag>Draft</Tag> Saved 30 December at 4:12 pm
      </p>
    </div>
    <div className={s.Actions}>
      <Button data-tone="quiet">Preview packet</Button>
      <Button>Publish revision 3</Button>
    </div>
  </header>
  <div className={s.Columns}>
    <Card.Root>{agenda}</Card.Root>
    <div className={s.Side}>
      <Card.Root>{details}</Card.Root>
      <Card.Root>{history}</Card.Root>
    </div>
  </div>
</main>
```

```css
.Main {
  max-width: var(--pico-page-width);
  padding: var(--pico-margin-page) var(--pico-margin-page) var(--pico-margin-foot);
  font: var(--pico-type-text);
}

.Header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--pico-gap-title) var(--pico-space-7);
  margin-bottom: var(--pico-gap-cards);

  h1 {
    margin: 0 0 var(--pico-space-1);
    font: var(--pico-type-page);
  }
}

.Actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--pico-gap-buttons);
}

.Columns {
  display: grid;
  grid-template-columns: minmax(0, 1fr) var(--pico-side-width);
  align-items: start;
  gap: var(--pico-gap-cards);

  @media (max-width: 68rem) {
    grid-template-columns: minmax(0, 1fr);
  }
}

.Side {
  display: grid;
  gap: var(--pico-gap-cards);
}
```

**Margins and gaps** are named for their job. Use these first, and never type a length by hand. The two margins of a page get smaller by themselves on a narrow screen.

| Token                | Size                     | What it is for                      |
| -------------------- | ------------------------ | ----------------------------------- |
| `--pico-margin-page` | 24px, or 16px on a phone | The sides and top of a page         |
| `--pico-margin-foot` | 48px, or 32px on a phone | The foot of a page                  |
| `--pico-margin-card` | 16px                     | The padding of a card               |
| `--pico-gap-label`   | 4px                      | A label and its control             |
| `--pico-gap-buttons` | 8px                      | Buttons side by side                |
| `--pico-gap-title`   | 12px                     | A card's title and what is under it |
| `--pico-gap-fields`  | 16px                     | One field and the next              |
| `--pico-gap-cards`   | 16px                     | One card and the next               |
| `--pico-gap-parts`   | 32px                     | Parts of a long page                |

**Space** is the scale those names point to. Use a step when no name fits. The gap inside a group is smaller than the gap round it.

| Token            | Size | What it goes between                                  |
| ---------------- | ---- | ----------------------------------------------------- |
| `--pico-space-1` | 2px  | Rows in a sidebar. A page title and the line under it |
| `--pico-space-2` | 4px  | A dialog's title and its text                         |
| `--pico-space-3` | 6px  | An icon and its word. One tick box and the next       |
| `--pico-space-4` | 8px  | A tag and the words beside it                         |
| `--pico-space-5` | 12px | Tabs and their panel                                  |
| `--pico-space-6` | 16px | Two groups inside a card                              |
| `--pico-space-7` | 24px | A title and the buttons across from it                |
| `--pico-space-8` | 32px | Use a named margin or gap                             |
| `--pico-space-9` | 48px | Use a named margin or gap                             |

**Type** has seven ranks, from the most important down. Each token is a whole `font`, so write `font: var(--pico-type-title)`. Reset the margin of a heading or a paragraph yourself.

| Token                 | Size and line | Weight | What it sets                                      |
| --------------------- | ------------- | ------ | ------------------------------------------------- |
| `--pico-type-page`    | 24px on 30px  | 660    | The one title of a page                           |
| `--pico-type-title`   | 16px on 24px  | 620    | The title of a card, a dialog or a part of a form |
| `--pico-type-label`   | 14px on 20px  | 560    | The name of a field                               |
| `--pico-type-strong`  | 14px on 20px  | 520    | The name of a record in a row, and what you press |
| `--pico-type-text`    | 14px on 20px  | 450    | Everything else you read                          |
| `--pico-type-heading` | 13px on 18px  | 560    | The heading of a column or of a group in a menu   |
| `--pico-type-small`   | 13px on 18px  | 450    | A note, and who did something and when            |

**Size** is for your own parts that sit beside the kit's, such as a link in a sidebar. The components have their sizes already.

| Token                  | Size | What it is                                 |
| ---------------------- | ---- | ------------------------------------------ |
| `--pico-control`       | 32px | A button, a field, a row in a sidebar      |
| `--pico-control-small` | 26px | A flat button                              |
| `--pico-target`        | 24px | The least that anything you press measures |
| `--pico-row`           | 28px | A row in a menu or a list, and a tab       |
| `--pico-row-table`     | 38px | A row in a table                           |
| `--pico-box`           | 17px | A tick box or a radio                      |
| `--pico-icon`          | 16px | An icon in a control                       |
| `--pico-icon-large`    | 18px | An icon in a sidebar                       |

**Depth** has three levels: the page, a card, and what opens over them. Surface, shadow, corner and layer go together.

| Level                          | Surface                  | Shadow         | Corner          | Layer                 |
| ------------------------------ | ------------------------ | -------------- | --------------- | --------------------- |
| The page                       | `--pico-page`            | none           | none            | none                  |
| A card                         | `--pico-surface`         | `--pico-card`  | `--pico-r-card` | none                  |
| What stays as the page scrolls | that of the page or card | none           | none            | `--pico-layer-sticky` |
| What opens over the page       | `--pico-surface`         | `--pico-float` | `--pico-r-card` | `--pico-layer-float`  |
| A toast                        | `--pico-surface`         | `--pico-float` | `--pico-r-card` | `--pico-layer-toast`  |

**Width**

| Token                  | Width | What it is                              |
| ---------------------- | ----- | --------------------------------------- |
| `--pico-sidebar-width` | 13rem | The sidebar                             |
| `--pico-field-width`   | 16rem | A field, on any screen                  |
| `--pico-side-width`    | 18rem | The column of cards beside the main one |
| `--pico-dialog-width`  | 24rem | A dialog                                |
| `--pico-measure`       | 32rem | The longest line of text                |
| `--pico-page-width`    | 80rem | Everything beside the sidebar           |

The rules:

- **Group with cards, one level deep.** Each part of a screen with a name is a `Card`, and cards sit `--pico-gap-cards` apart. Never put a card inside a card. Inside one, group with a `Fieldset` or space.
- **Fields stay 16rem wide** on any screen. Extra width becomes another column of fields, or stays empty.
- **Two breakpoints.** The side column goes under the main one below 68rem, and a sidebar goes on top below 56rem. Write them out, because a media query can't read a variable.
- **The page never scrolls sideways.** `Table.Container` scrolls by itself, so always wrap `Table.Root` in it.
- **Start everything at the left edge.** Only a dialog is centred.
- **Rank with size, weight and `--pico-muted`.** Don't rank with capitals, a colour or an underline.
- **Text stops at the measure.** Give a paragraph `max-width: var(--pico-measure)`.

## Records

These rules are what make software feel official. Follow them on any screen that shows a record.

- **Say its state at the top, in words**, in a `Tag` beside who changed it last and when.
- **`official` is for the public record only:** published, adopted or signed. `ok` is ready, `warn` needs a person to act and `bad` failed or is late. Leave the tone off for a state that needs no attention, such as "Draft".
- **Lock what is official.** Once it is published, take away the buttons that change it and disable its fields. A change is a new revision.
- **Don't disable the main button because something is missing.** Let people press it, then say what is missing beside the thing itself, and move focus there.
- **Confirm what reaches other people.** Before publishing or sending, a `Dialog` says who it goes to. When it is done, a `Toast` says so in the same words, and the record shows it too.
- **Write the empty state.** Say why there is nothing and what to do, where the rows would be.

## Rules to keep

These are what make a screen read as this kit. Break one only when the person asks.

- **One main button per view.** A plain `Button` is the filled one. Give the others `data-tone="quiet"`, `flat` for one that repeats down a list, or `danger` for what can't be undone. In an alert dialog, mark the button that goes through with it `data-color="red"`. The linter reports a tone that doesn't exist.
- **Use the kit's control.** Don't write a `<button>`, an `<input>` or a hand-made menu when the kit has one. The linter reports it.
- **Indigo means official or on.** Don't use `--pico-accent` for emphasis, a heading or a chart.
- **Round ends mean a state.** Only a `Tag` is a pill. Don't round a button, and don't make a tag that you can press.
- **Don't add depth.** Cards, buttons and what floats have their own shadows. Don't add a `box-shadow` of your own, a gradient or a glow, and never write a `z-index` as a number.
- **Don't add motion.** No transitions, hover effects or entrance animations of your own.
- **Don't override the kit's classes.** Lay controls out with a wrapper of your own. A `className` that sets a width is fine. If a component must change, change its file in `components/ui/pico`, so that every use changes.
- **A label for every control.** Use the `Label` part or `Field.Label`, and `aria-label` on a button that is only an icon.
- **Colour is never the only sign.** Say a state, an error or a change in words too.

## Your own styles

Write CSS modules, and take every colour, size and time from the kit's variables. They are set on `:root` by `theme.module.css` and change with dark mode by themselves, so never write a raw colour.

| Variable                                       | What it is                                                  |
| ---------------------------------------------- | ----------------------------------------------------------- |
| `--pico-page`, `--pico-surface`                | The page, and a card or anything that floats over it        |
| `--pico-ink`, `--pico-muted`                   | Text, and secondary text                                    |
| `--pico-line`, `--pico-divide`                 | A fine line between rows, and a stronger one between groups |
| `--pico-hover`, `--pico-press`                 | A row under the pointer, and one that is pressed            |
| `--pico-mark`, `--pico-wash`                   | Text for a link or the current item, and the fill behind it |
| `--pico-accent`, `--pico-on-accent`            | Indigo as a fill, and the text on it                        |
| `--pico-ok`, `--pico-warn`, `--pico-bad`       | Status text. Add `-wash` for the fill behind it             |
| `--pico-focus`                                 | The focus ring: `outline: 2px solid var(--pico-focus)`      |
| `--pico-r-small`, `--pico-r-inner`, `--pico-r` | Corners, from the inside of a control to a control          |
| `--pico-r-card`                                | The corner of a card or anything that floats                |
| `--pico-font`, `--pico-code`                   | The typeface, and the one for codes                         |

Dark mode follows `prefers-color-scheme`, so don't build a theme switch unless asked.

## Numbers and codes

- An amount, a total or a count is in the sans with figures of equal width, on the right of its column. `data-numeric` on a `Table.Cell` and on its `Table.Head` does both.
- A code that people copy or read out goes in `<Code>`.
- Record numbers, dates and times are plain text. Don't set them in monospace.

## Icons

Icons are [Phosphor](https://phosphoricons.com), which installs with the kit. `icons.tsx` has the ones the components need, at 16px. Import any other from the package, and use no other library beside it.

```tsx
import { FolderIcon } from '@phosphor-icons/react/ssr';

<FolderIcon size={18} aria-hidden />;
```

Use the regular weight, at 16px in controls and 18px in a sidebar. Put an icon on a place, such as a section in a sidebar, and on a tool too small for a word. A button that says what it does doesn't need one.

## Words

Sentence case everywhere. A button says what it does and to what, as in "Publish revision 3", and never "Submit" or "OK". An error says how to fix it, as in "Enter a location before you publish." Write out dates, as in "14 January", so that nobody has to guess the order. No em dashes: the linter reports them. If the `improve-microcopy` skill is available, use it for the text.

## Before you finish

Run the project's linter, and fix what the kit's rules report. Look through the styles you wrote for a length, a font size or a colour typed by hand, and put a token in its place. Check the screen in light and dark, at 390px wide, and with a keyboard: every control should show the focus ring.
