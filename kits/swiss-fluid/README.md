# Swiss fluid kit

**The subject is a lava lamp, set on a Swiss printed sheet.** The page is a plain ruled sheet in
one typeface, and every control on it is a round blob of ink that moves like warm wax: it swells
when you point at it, ripples when you press it, and stretches thin before it gathers again.

```tsx
import { Button } from '@diorama/swiss-fluid';

<Button>Save changes</Button>
<Button data-tone="quiet">Cancel</Button>
```

## Rules of the kit

- **Everything is round.** Buttons, fields, switches, tabs and chips are pills. Menus, dialogs and
  lists have one larger corner, sized so that a row's corner nests inside it. A tick box keeps small
  corners so that it doesn't read as a radio.
- **Point, and it swells.** A button grows a little and fills. On a quiet button the outline turns
  to ink as well.
- **Press, and it ripples.** One ring crosses it from the exact
  point you touched. The control swells where the ring is and draws in behind it, so its edge and
  its words move. The ring pushes harder the further it goes. Press one end of a button, and a
  moment later the other end swells most. Tabs don't ripple, because their blob already moves.
- **On is ink, from where you touched.** A toggle, tick box or radio fills from the point you
  pressed and drains back to it.
- **A blob that travels stretches.** Under the tabs and in a switch, the head arrives at once and
  the tail holds on. So the blob is one pill that reaches across, thins a little, and gathers when
  the tail lets go. Under the tabs it lands fat and narrow, as a drop does, then settles into the
  shape of the tab.
- **One focus ring.** A two pixel ink ring starts inside the control's edge and comes away from it.
  A field's outline turns to ink as well.
- **Sheets grow out of their button.** A dialog has no button to grow from, so it swells in place.
- **No shadows.** Whatever floats over the page has a frame: ink in light mode, and grey on a
  lighter sheet in dark mode.
- **One main button per view.** `Button` and `Dialog.Trigger` are main buttons. Add
  `data-tone="quiet"` for the rest, and `data-color="red"` for one that deletes. In an alert dialog,
  the red button that goes through with it is the filled one.

The **Motion** page in Storybook, `src/pages/motion.tsx`, has each of these to try.

## Colour and type

White paper and ink. **Everything you set is ink:** a ticked box, a switch that is on, the current
tab, the filled part of a slider, meter or progress bar. **Red is only an error or a button that
deletes**, so on a screen with nothing wrong, the one red thing is the one that can't be undone. The
greys lean very slightly warm.

Dark mode is black paper with pale ink. The red is lighter there and carries dark text.

Uncut Sans sets everything, in three weights and three sizes. Of the faces free to ship with a kit,
it is the nearest to the grotesques that Swiss printing used, and it installs with the kit from
Fontsource. Numbers in columns are tabular.

All of this is in `src/components/theme.module.css`, as `--sf-*` variables. The shapes that
components share are there too, as classes that each stylesheet takes with `composes`. **It also
colours the page:** installing any component sets the background, text colour and font of `body`,
and the font of `h1`, `h2` and `h3`.

## Size

Every control and every row in a menu is one height, `--sf-control`. It is 28px with a mouse, so a
table or a form fits more rows, and 36px where there is a touch screen. Text is 14px in both. Lists
are ruled, not boxed, which saves the padding a box would need.

## Timings

| What                             | Variable     | Time  |
| -------------------------------- | ------------ | ----- |
| A change of colour               | `--sf-quick` | 110ms |
| A move, or a change of size      | `--sf-flow`  | 240ms |
| Ink filling a control or a track | `--sf-lag`   | 290ms |
| The tail of a blob               | `--sf-goo`   | 480ms |
| Leaving                          | `--sf-exit`  | 150ms |

A ripple keeps its own time, from about a third of a second on a small button to seven tenths on a
wide one, because a wave has further to go. Nothing swings back and forth. With reduced motion on,
all five are zero and nothing ripples.

## How the ripple works

CSS can't bend what is inside an element, so the ripple is an SVG filter, and `styled.tsx` runs it.
It listens for a press anywhere on the page and finds the control by a variable, `--sf-pressable`,
which the theme sets on everything that ripples. For the length of the ripple it puts a filter on
that control with three parts:

- three discs centred on the point you touched, each inside the next. The gap between the first two
  is the crest of the ring, and the gap between the last two is the trough behind it;
- a picture that says which way is outward from the middle of the control;
- a displacement map made from the two, which moves the control's own pixels outward on the crest
  and inward in the trough.

It also writes the point to `--sf-x` and `--sf-y`, which is where a toggle or a tick box fills from.
A press from the keyboard starts in the middle.

To make something of your own ripple, compose the theme's class in its stylesheet:
`composes: ripple from './theme.module.css'`.

## Reasons

These go against the usual advice, on purpose:

- **Blobs, and a ripple that moves the control.** The brief asked for controls that behave like a
  fluid, and for a ripple that moves the edge and the text and not a colour on the surface. It also
  asked for this to stay serious. So a blob is a solid shape with a hard edge, there is one ring and
  it crosses once, and nothing changes colour.
- **Three things take longer than 300ms.** A lava lamp is slow. The tail of a blob takes 480ms, the
  blob under the tabs settles for another 240ms after that, and a ripple takes up to 700ms to cross
  a wide button. The head of a blob, and every change of state, has arrived by 240ms, so nothing you
  are waiting for is slow.
- **The blob under the tabs overshoots once.** It lands a little fat and eases back. It doesn't
  swing past its place or come back for a second go.
- **The highlight in a menu doesn't travel.** It is under the pointer at once and fades from the row
  you left. A blob that slid between rows would trail the pointer, and the text under it would
  change colour before it arrived.
- **Black and white, with one bright colour.** Red is rare so that it is always worth looking at.
- **Text in a field is 16px on a touch screen**, one size outside the set, so that phones don't
  zoom the page when you tap it.

## Same as baseline

The API is Base UI's, with the same extra parts as the [baseline kit](../baseline/README.md). The
linter rules extend baseline's.
