# Crayon kit

**The subject is a box of crayons and a pile of coloured paper.** Everything you use is cut clean
from paper. Crayon appears only where something has been coloured in.

```tsx
import { Button } from '@diorama/crayon';

<Button>Save changes</Button>
<Button data-tone="quiet">Cancel</Button>
```

## Rules of the kit

- **The slip.** Anything that lifts or presses has a second sheet that slips out behind it, down and
  to the right: buttons, switches, tick boxes, and whatever floats over the page. Pressing a button
  closes the gap. Everything else lies flat.
- **The writing line.** Fields have a line along the bottom instead, because you write on them.
- **No outlines and no soft shadows.**
- **The cut.** Corners are cut by hand, so the four corners of a piece never match.
- **Coloured in.** Wax means "on" or "this much": a ticked box, a switch, a pressed toggle, the
  chosen item in a list, and the filled part of a slider, meter or progress bar. It goes a little
  outside the lines. Hover and highlight stay clean paper, so rough always means it was chosen.
- **Clean circles.** Radios, switch thumbs, slider thumbs and avatars are perfect circles, like the
  eyes in the pictures.
- **Paper by layer.** Fields and buttons, menus, and dialogs each have their own colour of paper.
- **A table is strips.** Each row is its own strip of paper, and its headings and total are written on
  the page. A chosen row is a strip of the coloured paper.
- **One main button per view.** `Button` is the main one. Use `data-tone="quiet"` for the rest.

## Colour and type

The page is marigold and the writing is oxblood. In dark mode the page is oxblood and marigold moves to
the main button, with teal for the slip and orange for the wax, so each job keeps its own crayon. Every colour comes from the brief's crayons, except the red behind
small text and the main button's hover, which are a shade darker so they stay readable.

Newsreader sets headings and Inter sets everything else, both at the brief's tight spacing. They
install with the kit from Fontsource.

All of this is in `src/components/theme.module.css`, as `--crayon-*` variables. **It also colours the
page:** installing any component sets the background, text colour and font of `body`, and the font of
`h1` and `h2`.

## Pictures

`Picture` fills its parent with an animated crayon picture. The **Crayon** page in Storybook shows
three. The page is `src/pages/pictures.tsx`, and each picture is one file in `src/pages/art`.

```tsx
import { Picture, smooth, ticks, type Art } from '@diorama/crayon';

const sun: Art = {
  label: 'A sun that rises.',
  view: [0, 0, 400, 400],
  edge: 400,
  pieces: [
    {
      drawing: {
        shape: smooth([
          [200, 90],
          [310, 190],
          [215, 310],
          [95, 205],
        ]),
        color: '#F0A81C',
        under: '#D53927',
        ticks: ticks({
          along: [
            [130, 200],
            [280, 200],
          ],
          count: 14,
          spread: [40, 40],
          colors: ['#D53927'],
        }),
      },
      on: { at: [0, 0], pose: ({ arrive, sway }) => ({ y: 400 * (1 - arrive()) + sway(4) * 6 }) },
    },
  ],
};
```

- **A piece** has up to four layers: a second colour, the main colour, loose ticks, and clean dots.
  It is drawn once to its own canvas, so its rough edge moves with it and never flickers.
- **A joint** is what a piece moves with. Joints can hang from other joints, as a pupil does from an
  eye and an eye from a jaw.
- **A pose** gets `arrive` and `swing` for the entrance, `sway` and `blink` for afterwards, and the
  `cursor`. With reduced motion on, they all hold still at the finished picture.
- **`view`** is the part that always stays visible. Keep the drawing inside its left and top edges,
  which face the text, and run past the other two up to `edge` and beyond.

Entrances take 1.4 seconds, much longer than the kit's 120 and 240ms for controls, because here the
movement is the content.

## Same as baseline

The API is Base UI's, with the same extra parts as the [baseline kit](../baseline/README.md). The
linter rules extend baseline's.
