---
name: unslop-kit
description: House design rules for the kits in kits/, so they look chosen and not generated. Use when creating, restyling or extending a kit, when writing a kit's README or interface text, or when asked to remove AI slop or generic styling from a kit. Skip for kits/baseline, code-only changes and general prose.
---

# Unslop a kit

Generated-looking design is a set of defaults nobody chose. These rules help you notice a default
and replace it with a choice that belongs to the kit.

`kits/baseline` is exempt. It keeps Base UI's stock styles on purpose, so never restyle it.

## How to use the rules

- **A tell is evidence, not proof.** One alone means little. Several together mean nobody chose.
- **A written reason beats any rule.** The user's brief is a reason. So is one line in the kit's
  README that ties the choice to the kit's idea. "It looks modern" isn't a reason, and neither is
  one invented afterwards to keep a default.
- **Don't trade one default for another.** Purple swapped for emerald, or Inter for Geist, is the
  same problem again. Take the replacement from the kit's own idea.
- **Cover the name.** If the kit would suit a bank, a gym and a to-do app equally well, it's still
  the default, however tidy it is.

## Order of work

1. **Find the idea.** Name the kit's subject and say its idea in one sentence. Write both in the
   kit's README. If the user gave no subject, propose one and say that you did.
2. **Set the values.** Choose colours for light and dark, type, corners, lines, spacing and timings
   as one small named set.
3. **Restyle every component** from those values, with all its states.
4. **Look at it.** Open the Overview and the Projects, Settings and Checkout demos in light and
   dark. Judge what you see, because CSS alone hides most of these problems.
5. **Go through the rules below.** Fix each tell, or write its reason in the README.
6. **Get a fresh review.** Don't review a kit in the session that built it. Use the
   `kit-aesthetics-reviewer` subagent, as the root README describes. If you can't start one, say
   that the review is still to do.

When asked to fix an existing kit, start at step 4 and keep the idea it already has. For a small
change, apply only the rules it touches.

## The whole kit

- **The tidy default.** White cards, thin grey lines, small corners, one safe sans and no idea. This
  is where a kit lands when it only avoids things, so a kit with no tells can still fail.
- **More than a colour scheme.** The idea must also change type, shape, density or behaviour. A
  recoloured Baseline isn't a kit.
- **Signature details.** Give the kit one to three details that only it would have. Use them the
  same way everywhere.
- **Start from the subject.** Take colour, type and shape from its materials, tools and words.
- **Don't paint the subject on.** Grain, stamps, bevels and hand-drawn type count only when
  something in the kit needs them.
- **Be bold in one place.** Keep everything around it quiet.
- **A small set of values.** Corners, lines, weights and spacing come from one set, with no
  near-duplicates such as 9, 10 and 12px corners.
- **The same role looks the same.** One button shape, one field style and one icon style throughout.
- **Dark mode is its own design.** Give it its own layers and contrast. If a shadow disappears in
  dark, something else must show the depth.
- **Prove it on a dull screen.** An idea isn't part of the kit until it works on a settings form or
  a table.

## Colour

- **Purple by default.** Indigo or violet as the main colour, or a purple-to-blue gradient.
- **Cream and terracotta.** A warm off-white page, a thin serif and a clay accent.
- **Near-black with one neon accent**, often with terminal type.
- **The safe escapes.** Emerald or teal because purple is out. Navy or slate to look serious.
- **Gradient text.** Use a solid colour.
- **Glows, halos and blobs.** Coloured blurred shadows, light behind panels, floating blurred
  shapes.
- **One colour leads.** Don't use several at the same strength, or a different accent on each item.
- **Tint every grey.** Tint greys, blacks and whites slightly toward the kit's main hue. If a warm
  tint turns the page cream, use less of it.
- **Named colours.** Components use named colour variables, never raw values.
- **Status colours belong to the kit.** Mix red, green and amber to suit the palette. Say the status
  in words too.

## Type

- **No small label above a heading**, in capitals, a pill or anything else. The heading is enough.
- **No spaced-out capitals** on labels, tags or table headers. Use the body face in sentence case.
- **No special word in a headline.** Keep a heading to one weight, style and colour.
- **Monospace is for code and measurements.** Don't use it on labels to look technical.
- **The usual fonts.** Inter, Roboto and the system font are defaults. So are the usual escapes:
  Geist, Space Grotesk, Fraunces and Instrument Serif. Any of them needs a reason.
- **Sizes you can tell apart.** If two sizes are within a pixel or two, merge them.
- **Display type stays out of controls.** Keep it off labels, buttons and data.
- **Finish the details.** Use tabular numerals in columns, curly quotes, and `text-wrap: balance` on
  headings.

## Shape and components

- **One corner and shadow on everything.** Use them to show what sits on what, not as a coating.
- **Nested corners fit.** The inner corner equals the outer corner minus the gap.
- **Boxes inside boxes.** Group with space or a single line before adding another frame.
- **A thin border plus a big soft shadow.** Show depth one way. Popups that float over the page may
  use both.
- **A coloured stripe on one edge** is fine only for a real status or the selected item.
- **One main button.** Each view has one filled button, and the rest are quieter.
- **Dots and badges with nothing to say.** Each needs a real state that can change.
- **Glass and blur** only to separate a layer from what's behind it.
- **Controls stay recognisable.** Restyle freely, but a select still reads as a select and a switch
  as a switch.

## States

- **Design every state:** resting, hover, focus, pressed, disabled, loading and error, wherever the
  control has them.
- **Make them easy to tell apart** in light and dark, above all selected, focused and disabled.
- **States don't move things.** Changing state never changes a control's size or pushes its
  neighbours. Bold text on only the active tab is the usual cause.
- **A focus ring that belongs.** Style the ring, text cursor and text selection to match the kit.
  Never remove the ring.
- **Real content.** Try long text, no data and many rows.

## Space and layout

- **Space shows what belongs together.** Related things sit close, unrelated things far apart. A
  heading sits closer to its own content than to what came before.
- **01, 02, 03** only for a real sequence.
- **Empty space posing as calm.** Every gap needs a job.
- **The stock dashboard.** Sidebar, top bar, four number cards, a chart and a table that would suit
  any product.

## Motion

- **Motion shows what changed.** If you can't say what a movement tells people, leave it out.
- **Bounce** only in a kit that's playful on purpose.
- **One set of timings.** Share a few durations and easings, under 300ms, with exits a little faster
  than entrances.
- **Popups grow from their trigger.** Use Base UI's `transform-origin: var(--transform-origin)`.
  Centred dialogs don't need it.
- **No hover effect on things you can't click.**
- **Respect reduced motion.** Make movement gentler or remove it under `prefers-reduced-motion`.

## Icons and pictures

- **No emoji as icons** or bullets.
- **No icon in a tinted square.**
- **Stock icons, untouched.** A library such as Lucide is fine once its size, weight or corners suit
  the kit. Don't use sparkles or lightning to mean AI.
- **One icon family.** One line weight and one corner style, with no filled and outlined icons at
  the same level.
- **No drawings made from basic shapes.** No picture is better.

## Words

These cover everything a kit says: labels, messages, examples and its README.

- **Template punctuation.** No arrows after links or buttons, and no facts joined with dots or
  dashes.
- **Buttons say what happens.** "Save changes", not "Submit". The message that follows uses the same
  name: "Changes saved".
- **Errors help.** Say what went wrong and how to fix it, without an apology.
- **Empty screens explain themselves.** Say why it's empty and offer the one action that fills it.
- **Say it once.** No subtitle that repeats its title, and no reassurance under every button.
- **Don't describe the interface.** Cut text that explains the design or what people can already
  see.
- **Sentence case** for headings, buttons and labels.
- **Words that sell.** Cut seamless, powerful, effortless and supercharge. Cut praise for the design
  too, such as calm, thoughtful and crafted.
- **Stock names.** No Acme, John Doe, Priya, Marcus or m@example.com. Use names that suit the
  subject.
- **Invented numbers.** No made-up statistics, ratings or customer counts. Plain sample data is
  fine.
- **Slogan rhythm.** No "not just X, but Y", forced groups of three or one-line slogans.
- **No em dashes, ever.**

## Left open on purpose

We considered fixed rules for these and turned them down. Don't enforce one, and don't report any of
these as a fault by itself:

- How much of the screen the accent covers. A kit may commit to one strong colour everywhere.
- Using one typeface or two, and the letter spacing.
- Exact corner sizes, and pills.
- How many lines a screen shows.
- Things fading up as they appear, when the kit has a reason for it.
- Whether menus animate, and how a button reacts when pressed.

## In this repo

- The examples and demos in `storybook/` are shared by every kit. If one breaks a rule, tell the
  user and leave it alone unless they ask.
- `storybook/.storybook/preview.css` sets the system font and the page background. Set the kit's own
  typeface in the kit, or it will show the system one.
- `bun run registry` adds a shared file to a single component's install only if that component's `.tsx`
  imports it with `from './file'`. It doesn't follow `import './file.css'` or CSS `@import`. After
  adding a shared colour or type file, check that `registry.json` lists it for each component.

[sources.md](sources.md) lists the published skills behind each rule. Read it only if someone asks
where a rule came from.
