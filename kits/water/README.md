# Water kit

**The subject is still water.** The page is a cool, plain sheet ruled in one typeface, and every
control on it is a round drop of ink that behaves as a drop does: it swells when you point at it, a
ring crosses it when you press it, and it stretches thin before it gathers again.

```sh
curl -fsSL https://jacogrande.github.io/diorama/init.js | node - water
```

```tsx
import { Button } from '@/components/ui/water/button';

<Button>Save changes</Button>
<Button data-tone="quiet">Cancel</Button>
```

The first command sets a project up and installs the kit, whether or not the project has used the
shadcn CLI before. [Install a kit](../../README.md#install-a-kit) says what it does, and how to do it
by hand. Every component has a comment above it that says what it is, how it works, and when to use
it and when not to. Your editor shows it when you point at the component's name. The
`use-water-kit` skill in [`ui-skills`](../../ui-skills/skills/use-water-kit/SKILL.md) tells Claude
how to build with the kit in a project that has it.

## Rules of the kit

- **Everything is round.** Buttons, fields, switches, tabs and chips are pills. Menus, dialogs and
  lists have one larger corner, sized so that a row's corner nests inside it. A tick box keeps small
  corners so that it doesn't read as a radio.
- **Point, and it fills. Alone, it swells too.** A button that stands alone grows a little and
  fills, and on a quiet button the outline turns to ink as well. A cell packed in a row or a panel
  only fills, because it has no room to grow: a toggle, a tab, a toolbar button, a menu bar item.
  A button that a menu or a popover hangs from only fills too. If it grew, its sheet would move.
- **What you can press shows a hand.** Buttons, toggles, tabs, switches, tick boxes, radios, rows
  in a menu and links all have the pointer cursor. A disabled one has the plain arrow.
- **Press, and it ripples.** One ring goes out from the exact point you touched, as a circle, the
  way it does from a stone in water. It pushes what it passes straight away from that point and
  draws it back behind, so the control's edge and its words move. The push starts weak, so
  the words under your finger stay readable. It is strongest a little before half way, and then it
  wears off. Nothing is blurred: the control's pixels are only moved. A small control gets a smaller
  push: an icon button or a tick box moves about a third as far as a wide button.
  Buttons, toggles, tick boxes and radios ripple. Fields and rows in a list don't. Tabs and the
  switch don't either, because their blob already moves. A button inside an outlined container, such as
  the steppers in a number field or a toggle in a group, ripples inside that outline and is cut
  off at it.
- **On is ink, from where you touched.** A toggle, tick box or radio fills from the point you
  pressed and drains back to it.
- **A blob that travels stretches.** Under the tabs and in a switch, the head arrives at once and
  the tail holds on. So the blob is one pill that reaches across, thins a little, and gathers when
  the tail lets go. The side it is leaving stays exactly where it was until then. It never reaches
  back past it, even when the tab it is going to is wider. Under the tabs it lands fat and narrow,
  as a drop does, then settles into the shape of the tab.
- **A menu has one blob of ink.** It doesn't switch off on one row and on in the next. It stretches
  from the row you left to the row you are on and gathers there, quickly, because a pointer crosses
  a menu faster than a row of tabs. The words under it are knocked out of the ink, wherever the ink
  is. Menus, selects, comboboxes and the navigation sheet all do this.
- **One focus ring.** A two pixel ink ring starts inside the control's edge and comes away from
  it. The ring itself stays still: it is what tells you where you are, so nothing shakes it. A
  field's outline turns to ink as well. Nothing ripples when focus arrives, by click or by
  keyboard. Where there is no
  room, the ring stays closer. In a panel it stops short of the panel's outline. A button inside a
  field keeps it inside its own edge. A row in a sheet has no ring and has the ink over it, as a
  row in a menu does.
- **Ink runs in one channel.** A slider, a meter and a progress bar share it. The ink in it has
  round ends, as the channel does. While a progress bar has no value, a drop runs along the channel
  and stretches as it goes. A toast that is waiting has the same drop along its foot.
- **Icons are lines.** The kit has its own set, drawn with round ends and nothing filled in. So a
  tick draws itself when you tick a box, and when one icon is swapped for another, the first turns
  into the second. The plus at the end of an accordion row turns into a minus while its panel is
  open. It stays ink on a pale ground the whole time, so that you can see it change. See "Icons" below.
- **Sheets grow out of their button.** A dialog has no button to grow from, so it swells in place,
  and a ripple crosses it as it does. The ring starts at the point on the dialog nearest to where
  you pressed to open it, so it comes from the side its button is on. Opened from the keyboard, it
  starts in the middle. It pushes a little less than a button's does, because a dialog has
  sentences in it. A drawer slides in and doesn't ripple.
- **Shadows are for what floats.** A menu, a popover, a select's list or a toast has a short
  shadow and a faint line round its edge. A dialog or a drawer is higher up, so its shadow is
  longer. In dark mode a shadow hardly shows, so the sheet is also lighter than the page and its
  edge is lit. Nothing on the page has a shadow.
- **One outline for every control.** A quiet button, a field, a tick box, a radio, a switch and a
  panel of toggles all have the same grey outline, and it turns to ink under the pointer.
- **A table is ruled.** An ink line opens it, a fine one closes each row, and ink closes it off above a
  total. A chosen row has a pale wash, because ink over a whole row would shout.
- **One main button per view.** `Button` and `Dialog.Trigger` are main buttons. Add
  `data-tone="quiet"` for the rest, and `data-color="red"` for one that deletes. In an alert dialog,
  the red button that goes through with it is the filled one.

Five pages in Storybook belong to this kit. **Motion**, `src/pages/motion.tsx`, has each of these
to try. **States**, `src/pages/states.tsx`, shows what the component examples leave out: disabled,
wrong, waiting, and the kinds of toast. **Icons**, `src/pages/icon-set.tsx`, has the whole set, and
lets you draw the icons and turn one into another. **Fonts**, `src/pages/fonts.tsx`, sets the faces and pairs that could replace Uncut Sans, and lets you try one across the kit. Most load from Google Fonts while that page is open. Three are files in `src/pages/faces`, each beside its licence. Vercetti's licence doesn't let it be passed on in public, so git ignores its file, and the page says where to get it when the file is missing. **Layout**, `src/pages/layout.tsx`, shows the steps of space, type and width, and one screen laid out with them.

## Colour and type

An off-white page and off-black ink, both cool. **Everything you set is ink:** a ticked box, a switch that is on, the current
tab, the filled part of a slider, meter or progress bar. **Red is only an error or a button that
deletes**, so on a screen with nothing wrong, the one red thing is the one that can't be undone. A
field, tick box, radio or switch that is wrong has a red outline, and red ink once it is on. A toast
that reports a failure has a red outline and a red title.

**One hue tints every neutral.** The page, sheets, washes, greys, lines, ink, shadows and the veil
all take their hue from `--water-hue`, so nothing on a screen leans warm while something beside it
leans cool. It is 240, the blue of still water under a pale sky. Change that one number to move the
whole kit.

**Nothing is plain white or plain black.** The page is an off white, and sheets are a step whiter
so that a field or a menu stands off it. Ink is an off black, the blue-black of deep water. Text
in ink on the page has a contrast of 15 to 1.

Dark mode is deep water: an off-black page with off-white ink. The red is lighter there and carries dark text.

Uncut Sans sets everything, in three weights. Controls use three sizes, and a screen adds two for its titles: see "Layout". Of the faces free to ship with a kit,
it is the plainest grotesque, so the type stays still while the controls move, and it installs with the kit from
Fontsource. Numbers in columns are tabular.

All of this is in `src/components/theme.module.css`, as `--water-*` variables. The shapes that
components share are there too, as classes that each stylesheet takes with `composes`. **It also
colours the page:** installing any component sets the background, text colour and font of `body`,
and the font of `h1`, `h2` and `h3`.

## Size

Every button, field and row in a menu is one height, `--water-control`. It is 28px with a mouse, so a
table or a form fits more rows, and 36px where there is a touch screen. Text is 14px in both.

Tick boxes, radios and the switch are marks beside a label, not buttons, so they are smaller: 16px
and 20px with a mouse, a quarter bigger for a finger. The label is part of what you press.

Accordions, collapsibles and groups of fields are ruled, not boxed, which saves the padding a box
would need. An accordion is 24rem wide, a measure to read its answers at, and narrower only
where its place is. Opening an item never changes its width. The answer stops short of the column
the marks are in, and comes up with the panel as it opens. A listbox and a scroll area keep a box, because they scroll and the box shows where.

## Layout

The kit has tokens for space, type and width, beside its colours in `theme.module.css`. Its own
components are built from them, and so is anything you lay out with it. A length typed by hand is
one that nobody chose. The **Layout** page in Storybook shows every step.

### Space

One scale, `--water-space-1` to `--water-space-11`, for every gap, padding and margin.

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

- **Space shows what belongs together.** The gap inside a group is at least one step smaller than
  the gap round it: 4px from a label to its control, 16px to the next field, 32px to the next part,
  48px to the next section.
- **A heading sits on what it heads.** It has 8px under it and at least 32px over it.
- **Rule, don't box.** A section starts with a one pixel line in `--water-rule`, and a list or a
  table opens with one in `--water-ink`. Nothing is put in a card. Only what scrolls keeps a box.
- **Flush left.** A page, a form and a block of text all start on one left edge. Nothing is centred
  but a dialog. The buttons at the foot of a dialog sit at its right, with the main one last.
- **Width goes to columns, not to fields.** On a wide screen a field is still 16rem and a line of
  text still stops at the measure. The room left over becomes a second column, or stays empty.

A few gaps inside a control, such as the padding of a row in a menu, are set by eye so that the
words sit true in a pill. Those are not on the scale, and they are the only lengths that aren't.

### Type

Five steps, each a size with its own line height. Controls and sheets use the first three.

| Step     | Token                   | Size and line | Weight     | What it sets                                   | Class           |
| -------- | ----------------------- | ------------- | ---------- | ---------------------------------------------- | --------------- |
| Small    | `--water-text-small`    | 12px on 16px  | 400        | A caption, a group's name in a menu, a tooltip | `minor`         |
| Text     | `--water-text`          | 14px on 20px  | 400 or 500 | Everything else you read or press              | `note`, `label` |
| Title    | `--water-text-title`    | 18px on 24px  | 600        | The title of a dialog or a section             | `title`         |
| Headline | `--water-text-headline` | 28px on 32px  | 600        | The one title of a screen                      | `headline`      |
| Display  | `--water-text-display`  | 36px to 68px  | 600        | The opening line of a page that has room       | `display`       |

Each line height is the token with `leading` in place of `text`, as in `--water-leading-title`. The
weights are `--water-weight-text`, 400, `--water-weight-label`, 500, and `--water-weight-title`, 600. The classes are in `theme.module.css`: take one with `composes`, and it sets size, line
height, weight and colour together.

- **One headline to a screen.** Sections under it have titles. Nothing goes more than three steps
  deep.
- **Rank with size, weight and ink.** What matters less is `--water-dim`, not smaller. Nothing is
  ranked with capitals, a colour or an underline.
- **500 is for what you press or fill in:** labels and the words on controls. **600 is for
  titles.** Running text is 400 throughout, with no bold in the middle of a sentence.
- **A line of text stops at the measure**, `--water-measure`, which is about seventy characters.
- **Numbers in a column are tabular**, and line up on the right.

### Shape and width

| Token                 | Value | What it is                                     |
| --------------------- | ----- | ---------------------------------------------- |
| `--water-control`     | 28px  | The height of a button, a field and a row      |
| `--water-round`       | 14px  | The corner of a control, which makes it a pill |
| `--water-sheet-round` | 18px  | The corner of a menu, a dialog or a panel      |
| `--water-field-width` | 16rem | A field, and so a form                         |
| `--water-column`      | 24rem | A dialog, an accordion, a narrow column        |
| `--water-measure`     | 34rem | The longest line of text                       |
| `--water-page-width`  | 72rem | A whole page                                   |

Lines are one pixel: `--water-rule` between things, `--water-bound` round a control. The two
shadows, `--water-lift` and `--water-lift-high`, are only for what floats.

## Timings

| What                            | Variable        | Time  |
| ------------------------------- | --------------- | ----- |
| A change of colour              | `--water-quick` | 90ms  |
| A move, or a change of size     | `--water-flow`  | 200ms |
| Ink filling, or a sheet sliding | `--water-lag`   | 240ms |
| The tail of a blob              | `--water-goo`   | 400ms |
| Leaving                         | `--water-exit`  | 130ms |

The slower one, `--water-lag`, is for ink welling up in a tick box, a toggle or a channel, and for
things that cross more of the screen: a drawer, a toast, the navigation sheet changing size.

A ripple keeps its own time, from about three tenths of a second on a small button to nearly six
tenths on a wide one, because a wave has further to go. Nothing swings back and forth. With reduced motion on,
all five are zero, nothing ripples, and the running drop rests in the middle of its channel.

## Icons

`icons.tsx` holds the kit's own set of 51. It sits between Lucide and Phosphor: Lucide's plain
geometry, and Phosphor's softer bends and lighter line.

| What                | Value                           |
| ------------------- | ------------------------------- |
| Square              | 16 units, shown at 16px         |
| Line                | 1.25 units, `--water-icon-line` |
| Ends and joins      | Round                           |
| A bend in a line    | Rounded by 1.25 units           |
| The corner of a box | Rounded by 2.5 units            |
| A closed shape      | A circle or a pill where it can |

The kit's controls are round, so the icons are too: nothing in the set has a sharp corner, and the
corner of a box is rounder than in either of those sets.

Every icon is strokes only, and each stroke is kept as a run of curves. Two things come from that.

**An icon can draw itself.** Give any icon `draw` and its strokes are drawn one after another when
it appears, in 240ms. Give it a number from 0 to 1, as in `draw={0.5}`, and it holds part drawn, so
you can drive it from a scroll or a slider. You can also set or move `--water-icon-drawn` on anything
that holds an icon. That is how the tick in a tick box draws itself.

**Any icon can turn into any other.** `<Icon name="plus" />` shows one icon by name. Change the
name and it turns into the new one in 200ms: first stroke to first stroke, second to second, each
cut into the same number of curves and moved point by point. A stroke with no partner grows out of
a point or shrinks to one. The named icons, such as `CheckIcon`, do this as well. If one is taken
away and another put in the same place, the new one starts from the shape of the old one. So an
example that swaps `EyeIcon` for `EyeOffIcon` gets the change without asking for it.

`heartFilled` is the one icon with an inside. It is the heart's line with the inside filled, so it
draws and changes like the rest. `CursorGrowIcon` is a picture of a pointer and not an icon, and it
is left as Base UI has it.

To add an icon, add its strokes to `shapes` in `icons.tsx` with the pen there: `line`, `ring`,
`poly` for lines with rounded bends, and `box`. Put its main stroke first.

## How the ripple works

CSS can't bend what is inside an element, so the ripple is an SVG filter, and `styled.tsx` runs it.
It listens for a press anywhere on the page and finds the control by a variable, `--water-pressable`,
which the theme sets on everything that ripples. For the length of the ripple it puts a filter on
that control with three parts:

- three discs centred on the point you touched, each inside the next. The gap between the first two
  is the crest of the ring, and the gap between the last two is the trough behind it;
- a picture that says, for every place round the point, which way is away from it;
- a displacement map made from the two, which moves the control's own pixels away from the point on
  the crest and back toward it in the trough.

How hard the ring pushes is one number, set again on every frame. It rises until a little before
half way, falls again, and is zero with about a seventh of the time still to go. All the while it
also falls with the square root of how far the ring has come, because the same push is spread round
a longer ring.

It also writes the point to `--water-x` and `--water-y`, which is where a toggle or a tick box fills from.
A press from the keyboard starts in the middle. The filter is cut to the control's size at the
press, so if the control changes size, the ripple ends.

To make something of your own ripple, compose the theme's class in its stylesheet:
`composes: ripple from './theme.module.css'`.

## How the blob in a menu works

The theme has two classes for this. `pool` goes on the list, and `row` on each row in it. The pool
draws one blob, and `styled.tsx` tells it where the current row is: it watches for the
`data-highlighted` attribute that Base UI puts on the current row, and writes that row's place and
size to variables on the pool. CSS does the rest with two followers, a quick one and a slow one, as
under the tabs.

The blob lies over the rows and turns what is under it from light to dark and dark to light, with
`backdrop-filter`. So the words change colour exactly where the ink is, and not on a timer. The
filter is `--water-knock`. Its numbers are worked out from the sheet, ink and on-ink colours, so
that the sheet comes out as dark as ink and the words come out as light as words on ink. Work them
out again if you change those colours. Three things follow from that:

- a pool paints the sheet's colour behind its rows, because the blob needs something solid to
  invert;
- a browser without `backdrop-filter` gets a plain grey blob under the words;
- a picture in a row is inverted too while the ink is over it. This kit's rows hold words and
  icons, so nothing shows it. If you put a picture in a row, leave that list out of the pool, and
  its rows fill with ink one at a time as they did before.

A row that isn't highlighted by Base UI, such as a link in the navigation sheet, sets `--water-row: 2`,
and is current while the pointer or the focus is on it.

## Reasons

These go against the usual advice, on purpose:

- **Blobs, and a ripple that moves the control.** The brief asked for controls that behave like a
  fluid, and for a ripple that moves the edge and the text and not a colour on the surface. It also
  asked for this to stay serious. So a blob is a solid shape with a hard edge, there is one ring and
  it crosses once, and nothing changes colour.
- **Three things take longer than 300ms.** A drop takes its time to gather. The tail of a blob takes 400ms, the
  blob under the tabs settles for another 200ms after that, and a ripple takes up to 580ms to cross
  a wide button. The head of a blob, and every change of state, has arrived by 240ms, so nothing you
  are waiting for is slow. The blob in a menu is the quick one: its head arrives in 90ms and its
  tail in 200ms.
- **The blob under the tabs overshoots once.** It lands a little fat and eases back. It doesn't
  swing past its place or come back for a second go.
- **One thing loops.** The drop that runs along a channel while something is waiting takes 1.2s and
  repeats until the wait is over. It is the only motion that isn't an answer to a touch.
- **The highlight in a menu travels.** The brief asked for each highlight to become the next. A
  blob that slides can trail the pointer, so its head takes 90ms, and it never stretches further
  than a row and a half. On a longer jump the head drags the tail along.
- **The ink in a menu is a shade greyer than ink.** It is the sheet turned dark, so it has the
  sheet's faint tint and not ink's stronger one. It is as dark as ink.
- **Off black and off white, with one bright colour.** Red is rare so that it is always worth looking at.
- **Text in a field is 16px on a touch screen**, one size outside the set, so that phones don't
  zoom the page when you tap it.

## Same as baseline

The API is Base UI's, with the same extra parts as the [baseline kit](../baseline/README.md). The
linter rules extend baseline's.
