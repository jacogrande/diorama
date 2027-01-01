# Pico kit

**The subject is the stamp on a public record.** Pico is for official government software: agendas,
records, permits and bookings. The one strong colour is the blue-violet of a records office stamp
pad. The same ink, thinned out, tints every grey, line and shadow.

```tsx
import { Button } from '@diorama/pico';

<Button>Publish revision 3</Button>
<Button data-tone="quiet">Preview packet</Button>
<Button data-tone="flat">Edit</Button>
<Button data-tone="danger">Withdraw notice</Button>
```

## Rules of the kit

- **One ink.** Lines, outlines, grooves and shadows are all made from `--pico-shade`, a dark violet
  blue. The dim behind a dialog is the exception: it covers the whole window, so it's nearly neutral. In dark mode, lines are made from its pale partner,
  `--pico-gleam`. Never add a plain grey, a pure black or a pure white.
- **Buttons are keys.** The face of a button is one flat colour, and two pixels of its side show
  below it. Press it and the face drops onto the page, as a key does on a desk calculator. A toggle
  is a key that stays down, filled with ink, until you press it again. Only buttons do this. A select is raised but doesn't travel, because it lines up with the fields around it.
- **Everything else is flat.** Depth is one fine line and one short shadow. Nothing glows, and only
  cards and what floats over the page cast a longer shadow.
- **What you press stands up, and what you fill in is pressed down.** Buttons, selects and the
  chosen tab are raised. Tabs, toolbars, toggle groups and menu bars are a groove of flat choices. The
  tab you're on stands up in it, and a toggle that's on is filled with ink.
  A collapsible or an accordion is a card that opens, not a button. Fields, tick boxes and tracks are sunk and tinted. A raised
  control sinks while you hold it or while its menu is open.
- **The strong colour means official or on.** It fills the main button, the `official` tag on a
  record and whatever is switched on. It also marks links, the chosen item and the section you are
  in. An amount, such as a meter or a progress bar, is near-black.
- **Round means a state, squared means a control.** Tags are pills, and nothing with words
  on it that you press is. A
  status next to a button never looks like a second button.
- **Slim.** Controls are 32 pixels high, rows in a menu are 28 and rows in a table are 38. Staff have
  these screens open all day, and a full agenda has to fit on one.
- **Errors are raspberry** and always say what to do in words. A
  destructive button is a quiet one with raspberry text.
- **One main button per view.** `Button` is the main one. Use `data-tone="quiet"` for the rest,
  and `flat`, which is smaller, for an action that repeats down a list. The
  triggers of dialogs, drawers and menus are quiet already. For a main one, pass it in:
  `<Dialog.Trigger render={<Button />}>`.

## Colour and type

The palette starts from the one on Mercury's public website. Its indigo, `#5266eb`, is moved about
six degrees towards purple and made more saturated, which gives `#5c54f3`. That still reads as blue.
Go much further and it becomes the purple that so much software uses. White text on it passes WCAG
AA.

Every colour is cool. Whites, greys and blacks share one hue, a violet blue at 283 degrees in OKLCH,
and only their lightness and strength differ. Status colours move towards it as far as they can
without losing their meaning: green becomes teal, amber becomes gold and red becomes raspberry.
Gold is the one colour that stays a little warm. A warning has to stand out, and yellow is the
opposite of violet.

Dark mode has its own values. Surfaces get lighter as they come closer, lines are pale instead
of dark, and shadows are nearly black. It follows the operating system.

The type is IBM Plex Sans. Its squared shapes read like a well-made official form, and its capital I
has bars, so it is hard to mistake for a small l. It covers Vietnamese, Greek and Cyrillic as well as
Latin. Codes are in its partner, IBM Plex Mono. Both install with the kit from Fontsource.

- **Five weights.** 450 for text and the choices in a menu, list or select, because Plex is thin at 400. 520 for buttons, tabs and table rows. 560 for labels and tags. 620 for section titles and the
  main button. 660 for the page title. Codes are set in the medium weight of Plex Mono.
- **Four sizes.** 13 pixels for the small print and column headings, 14 for nearly everything, 16 for section titles and
  24 for the page title.
- **Amounts, totals and counts** are in the sans with figures of equal width, aligned right.
  `data-numeric` on a table cell does both.
- **Codes** go in `<Code>`: access codes, confirmation codes and anything else that people copy or
  read out one character at a time. The fields for a one-time code match.
- **Record numbers, dates and times** stay in the sans. A page full of monospace looks like a tool for
  developers.

All of this is in `src/components/theme.module.css`, as `--pico-*` variables. The same file has the
few surfaces that components share, such as `Control`, `Well`, `Popup` and `Row`. There are four
corner sizes and four speeds, and things leave faster than they arrive. **It also colours
the page:** installing any component sets the background, text colour and font of `body`.

In Windows high contrast mode, where shadows disappear, every surface gets a real
border, and a chosen toggle takes the system's highlight colour.

## Layout

The kit has tokens for margins, gaps, type, sizes, widths and depth, beside its colours in `theme.module.css`. Take every
length that you lay out with from them. The **Layout** page in Storybook shows each step, and the
**Meetings** page is a whole screen made with them. Both are in `src/pages`.

### Margins and gaps

Use these first. Each is named for its job, so a layout says what it means, and a change to one
changes every screen.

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

The two margins of a page get smaller by themselves below 56rem, so you don't write a media query for
them.

### Space

The scale that those names point to. Use a step when no name fits.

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

- **Space shows what belongs together.** The gap inside a group is smaller than the gap round it: 4px
  from a label to its control, 16px to the next field.
- **Things that differ get a card, not a bigger gap.** Cards sit 16px apart, whatever is in them.
- **A few lengths inside a control** are set by eye, such as the padding of a button. They are not on
  the scale, and you don't need them to lay out a screen.

### Type

Seven ranks, from the most important down. Each token is a whole `font`: weight, size, line height
and typeface.

```css
.Title {
  margin: 0;
  font: var(--pico-type-title);
}
```

| Token                 | Size and line | Weight | What it sets                                      |
| --------------------- | ------------- | ------ | ------------------------------------------------- |
| `--pico-type-page`    | 24px on 30px  | 660    | The one title of a page                           |
| `--pico-type-title`   | 16px on 24px  | 620    | The title of a card, a dialog or a part of a form |
| `--pico-type-label`   | 14px on 20px  | 560    | The name of a field                               |
| `--pico-type-strong`  | 14px on 20px  | 520    | The name of a record in a row, and what you press |
| `--pico-type-text`    | 14px on 20px  | 450    | Everything else you read                          |
| `--pico-type-heading` | 13px on 18px  | 560    | The heading of a column or of a group in a menu   |
| `--pico-type-small`   | 13px on 18px  | 450    | A note, and who did something and when            |

- **One page title to a screen**, then card titles. Don't go deeper than a `Fieldset` in a card.
- **Rank with size, weight and `--pico-muted`.** Don't rank with capitals, a colour or an underline.
- **Small is for what people can skip.** An instruction or an error is never small.
- **Text stops at the measure**, `--pico-measure`, which is about seventy characters.

### Size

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

- **Lay out with these, and don't set the height of a component yourself.** They are for your own
  parts that sit beside the kit's, such as a link in a sidebar.
- **Make what you press at least 24px** each way, however small it looks.

### Depth

Three levels, and no more. Surface, shadow and corner go together, and none of them is decoration.

| Level                          | Surface                  | Shadow         | Corner          | Layer                 |
| ------------------------------ | ------------------------ | -------------- | --------------- | --------------------- |
| The page                       | `--pico-page`            | none           | none            | none                  |
| A card                         | `--pico-surface`         | `--pico-card`  | `--pico-r-card` | none                  |
| What stays as the page scrolls | that of the page or card | none           | none            | `--pico-layer-sticky` |
| What opens over the page       | `--pico-surface`         | `--pico-float` | `--pico-r-card` | `--pico-layer-float`  |
| A toast                        | `--pico-surface`         | `--pico-float` | `--pico-r-card` | `--pico-layer-toast`  |

- **A card never lies on a card.** Inside one, group with a `Fieldset`, a line or space.
- **What opens last is on top.** Menus, dialogs and drawers share one layer, so a menu in a dialog
  covers the dialog. Toasts are over everything.
- **Never write a `z-index` as a number.**

### Width

| Token                  | Width | What it is                              |
| ---------------------- | ----- | --------------------------------------- |
| `--pico-sidebar-width` | 13rem | The sidebar                             |
| `--pico-field-width`   | 16rem | A field, on any screen                  |
| `--pico-side-width`    | 18rem | The column of cards beside the main one |
| `--pico-dialog-width`  | 24rem | A dialog                                |
| `--pico-measure`       | 32rem | The longest line of text                |
| `--pico-page-width`    | 80rem | Everything beside the sidebar           |

- **Extra width becomes another column, or stays empty.** A field doesn't stretch, because its length
  hints at how much to write.
- **The side column goes under the main one** below 68rem. **The sidebar goes on top** below 56rem.
  Write those two widths out, because a media query can't read a variable.
- **A wide table scrolls inside its card.** The page never scrolls sideways.

### Screens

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

### Recommendations

- **Say the state of a record at the top, in words.** Staff and the public should never have to work
  out whether something is official.
- **Lock what is official.** Once a record is published, take away the buttons that change it and
  disable its fields. A change is a new revision.
- **Let people press the main button before everything is ready.** Then say what is missing, beside
  the thing itself, and move focus to it. A disabled button doesn't say why.
- **Confirm what reaches other people.** Before publishing or sending, a `Dialog` says who it goes to.
  Use `AlertDialog` only for what can't be undone.
- **Choose by size.** One question or up to four fields is a `Dialog`. More fields, or one row beside
  its list, is a `Drawer`. Anything people link to is a page.
- **Start everything at the left edge.** Only a dialog is centred, and its buttons are at the right
  with the main one last.
- **Show dense lists, and let people narrow them.** Don't hide columns that they compare. Don't open a
  screen with a row of big numbers unless someone acts on them.
- **Write the empty state.** Say why there is nothing and what to do, in the place where the rows
  would be.

## Icons

Icons are [Phosphor](https://phosphoricons.com), which installs with the kit under the MIT licence.
`src/components/icons.tsx` has the ones the components need, at 16 pixels. Import any other from the
package:

```tsx
import { FolderIcon } from '@phosphor-icons/react/ssr';

<FolderIcon size={18} aria-hidden />;
```

- Use the regular weight: 16 pixels in controls and menus, 18 in a sidebar.
- The marks inside a tick box are bold, because a thin white line is hard to see in a small box.
- Put icons on places, such as sections in a sidebar, and on tools too small for a word. A button
  that says what it does doesn't need one.

## Extra components

Base UI has no card, table, tag or code, and records need all four.

```tsx
import { Card, Code, Table, Tag } from '@diorama/pico';

<Card.Root>
  <Card.Header>
    <Card.Title id="items">7 items</Card.Title>
  </Card.Header>
  <Table.Container>
    <Table.Root aria-labelledby="items">…</Table.Root>
  </Table.Container>
</Card.Root>

<Tag data-tone="official">Published</Tag>
<Tag data-tone="warn">Needs a file</Tag>

<Code>Q7K0-M1BL</Code>
```

- `Table.Container` is a card by itself, with the name of the table in `Table.Caption`. In a card with
  a title and buttons, put it straight inside `Card.Root`, so its lines reach the card's edges, and
  point `aria-labelledby` at the title. It has parts for sorting, chosen rows, totals and no rows. Its
  comment lists them. Every kit has the same `Table`.
- `Tag` is the state of a record. Its tones are `official`, `ok`, `warn` and `bad`. Keep `official`
  for a record that has been published, adopted or signed. Leave the tone off for a state that needs
  no attention.

The **Meetings** page in Storybook puts it all together on one screen, where a clerk publishes a
meeting packet. The code is `src/pages/meetings.tsx`.

## Documentation

Every component has a comment above its export that says what it is, how it works, when to use it and
when not to, with an example. Storybook shows it on the component's page. The
[use-pico-kit](../../ui-skills/skills/use-pico-kit/SKILL.md) skill teaches an agent to install the kit
and build screens with it. Storybook shows this README and the skill too, under **Overview**, when Pico
is the chosen kit.

## Same as baseline

The API is Base UI's, with the same extra parts as the [baseline kit](../baseline/README.md). The
linter rules extend baseline's and add one, `pico/known-tone`. It reports a `data-tone` that `Tag` or
`Button` doesn't have, because a misspelled one looks like a neutral tag or a quiet button and nothing else says so. It can't
follow a tone that comes from a variable. The rule is in `oxlint-plugin-pico.mjs`, with the list of
tones.

## Search inside a Select-style popup

Install `bunx shadcn@latest add @diorama/pico-combobox` with the
[Diorama registry](../../README.md) configured. Import `Combobox` from
`@/components/ui/pico/combobox` if you use the default aliases.
The [working example](src/pages/examples/searchable-select.tsx) also uses
`@diorama/pico-select` for the Product field beside it.

For one choice, put `Combobox.Label` and `Combobox.SelectTrigger placeholder="Choose a module"`
in `Combobox.Field`. The trigger includes the current label and caret. Give the field a width
to keep long names on one line. Inside the portal and positioner, use `Combobox.SearchPopup`.
Give it a name with `aria-label`. Put `Combobox.SearchGroup` above the list with a labelled
`Combobox.Input` and an optional `Combobox.Clear` in `Combobox.ActionButtons`.
Give Clear an accessible name and `tabIndex={0}` so keyboard users can reach it.
On touch, tap the search field to bring up the keyboard.

Pass `items`, `value` and `onValueChange` to `Combobox.Root`. Store the selected object or
`null` when cleared. For objects with `label` and `value`, compare stable keys with
`isItemEqualToValue={(a, b) => a.value === b.value}`. Use `itemToStringLabel` for other name
fields. Keep the search text separate from the selection. For inline typing or multiple
choices, keep using the existing input or chips.

### Updating an existing project

shadcn copies files into your project. After the registry publishes the change, save your
work in Git and run the add command above on a branch. Decline overwrites for files you
have edited. For those files, run the same install in a clean temporary project with the same
aliases and merge the differences by hand. Check `combobox.tsx` and `combobox.module.css`
together with `select.module.css` and `icons.tsx`, which the trigger now shares with Select.
Review the diff for shared theme, lint and dependency changes before committing. Test both
controls and any existing editable or chip fields.
