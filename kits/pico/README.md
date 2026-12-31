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
  and `flat` for an action that repeats down a list. The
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
- **Four sizes.** 13 pixels for the small print, 14 for nearly everything, 16 for section titles and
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
    <Card.Title>7 items</Card.Title>
  </Card.Header>
  <Table>…</Table>
</Card.Root>

<Tag data-tone="official">Published</Tag>
<Tag data-tone="warn">Needs a file</Tag>

<Code>Q7K0-M1BL</Code>
```

- `Table` goes straight inside `Card.Root`, so its lines reach the card's edges. Put `data-numeric`
  on cells that hold numbers.
- `Tag` is the state of a record. Its tones are `official`, `ok`, `warn` and `bad`. Keep `official`
  for a record that has been published, adopted or signed. Leave the tone off for a state that needs
  no attention.

The **Pico** page in Storybook puts it all together on one screen, where a clerk publishes a meeting
packet. The code is `src/pages/meetings.tsx`.

## Same as baseline

The API is Base UI's, with the same extra parts as the [baseline kit](../baseline/README.md). The
linter rules extend baseline's and add one, `pico/known-tone`. It reports a `data-tone` that `Tag` or
`Button` doesn't have, because a misspelled one looks like a neutral tag or a quiet button and nothing else says so. It can't
follow a tone that comes from a variable. The rule is in `oxlint-plugin-pico.mjs`, with the list of
tones.
