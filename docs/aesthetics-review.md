# Aesthetics review

How to review a whole kit for its design. The `kit-aesthetics-reviewer` subagents for Claude and
Codex both follow this guide, so change the method here and not in their definitions.

The review answers one question: **did somebody choose this, and does it hold together?**

Generated-looking design is a set of defaults nobody chose. Swapping one default for another doesn't
fix it: ban purple gradients and you get cream, thin serifs and terracotta. So judge whether the
choices belong to an idea, and never whether they match a list of approved styles.

## Scope

Review the kit as one piece of work. A finding must be about the kit, with evidence from at least
two different places in it.

**If the problem lives in one component, it isn't a finding.** A gap that shows across the kit is
one, even when the fix is small: every action looking equally important, for example. Leave out
spacing and alignment fixes, single-component styling, contrast ratios, accessibility, code quality
and bugs. Other reviews cover those. Leave out your own taste too: a kit can be ugly on purpose and
still be good.

## 1. Look first

Take the screenshots before you open the kit's README or CSS. You only get one first impression, and
reading the intent first will make you see it whether it's there or not.

From the repo root, with `KIT` set to the folder name in `kits/`:

```sh
KIT=baseline
OUT=$(mktemp -d)
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
PORT=6006
SERVER=

# Use this repo's Storybook if it's already running. Otherwise start one on another port.
if ! curl -sf localhost:$PORT/index.json | grep -q demos--projects; then
  PORT=6107
  (cd storybook && exec ./node_modules/.bin/storybook dev -p $PORT --exact-port --ci --no-open) \
    >"$OUT/storybook.log" 2>&1 </dev/null &
  SERVER=$!
  for _ in $(seq 30); do curl -sf localhost:$PORT/index.json >/dev/null && break; sleep 1; done
fi

shot() { # story, mode, window size
  "$CHROME" --headless=new --hide-scrollbars --user-data-dir="$(mktemp -d)" --window-size=$3 \
    --virtual-time-budget=10000 --screenshot="$OUT/$1-$2.png" \
    "http://localhost:$PORT/iframe.html?viewMode=story&id=$1&globals=kit:$KIT;mode:$2" \
    >/dev/null 2>&1 </dev/null
}
for mode in light dark; do
  shot overview--overview $mode 1440,3900
  for demo in projects settings checkout; do shot demos--$demo $mode 1440,1000; done
done

if [ -n "$SERVER" ]; then kill "$SERVER"; fi # only the server started above
ls "$OUT"/*.png
```

You should get eight images. Open every one. The overview shows all components side by side, and the
demos show whether the kit survives ordinary work: a table, a settings form and a checkout.

Some things in the shots aren't the kit's doing:

- The viewer sets the system font and the page background (`storybook/.storybook/preview.css`). A
  kit that never sets its own typeface will show the system one, and that is the kit's choice.
- The demos draw the table, the summary box and the dividers themselves with 1px lines, and set the
  heading sizes (`storybook/demos/demo.module.css`).
- Animations can be caught partway, so a half-filled progress bar means nothing.

Popups are closed in these shots, so judge dialogs, menus and toasts from their CSS and say so. If
you can't take or open the screenshots, stop and report why. Don't review a kit's looks from CSS
alone.

Now write down, before reading anything else: one sentence for the idea you think is behind the kit,
and what you'd remember about it tomorrow. "Nothing" is a valid answer.

## 2. Then read

Read `kits/<name>/README.md` for the stated intent, then the CSS in `kits/<name>/src/components`.
Unless you're reviewing `kits/baseline` itself, compare with it to see what the kit really changed:
it holds Base UI's own example styles. If the README states no intent, that is worth reporting.

## 3. Judge the whole

**Point of view.** Can you say what the kit is about in one sentence? Cover the logo: would you
still know it? If it would suit a bank, a bakery and a game equally well, it has no point of view.

**Reasons.** Do the colour, type, shape, space and motion come from the same idea? For each, look
for a source: a constraint, a material, a subject, a familiar interface. "It looks modern" isn't
one.

**Cohesion.** Does it look like one hand made all of it? Compare the showpieces with the quiet
parts, such as fields, menus and tables. Compare light with dark: the same character, or an inverted
afterthought? Cohesion isn't sameness. One radius on everything is a default too.

**Depth.** Does the idea change how anything is built, arranged or behaves? Baseline with new
colours and corners is still Baseline.

**Commitment.** Is the boldness spent in one place and followed through, or hedged everywhere? Does
the idea survive the dull screens? Watch for borrowed signals with nothing behind them, such as fake
grain on a kit that has nothing to do with paper.

**Defaults.** Which familiar looks remain, and did the kit give a reason for them? Open
`.agents/skills/unslop-kit/SKILL.md` now, not earlier, and use its rules as the list of tells. Skip
its order of work, which is for building. The scope above still applies: report a tell only when it
shows across the kit, group related tells into one theme, and don't go through the list in the
report. Respect its "Left open on purpose" section.

A tell is evidence that nobody chose, never proof. A kit with a reason for its purple is fine, and a
kit with none of these can still be generic.

Some directions that tend to hold up are a visible constraint, a borrowed interface, real drawing,
type doing all the work, the object first, one committed colour, and a published process. Use them
as vocabulary. A kit needs one idea of its own, and it may not be on this list. The research and
examples are in `presentations/anti-slop-2026/index.html`.

## 4. Report

Keep it under about 500 words, in plain language, in this shape:

- **Verdict.** One of _Designed_ (a clear idea, carried through), _Uneven_ (an idea that parts of
  the kit don't share) or _Default_ (no idea of its own, however tidy it is), then a sentence saying
  why.
- **The idea.** What you saw before reading the README, and how it compares with what the README
  says. A gap between the two is often the most useful thing in the review.
- **What holds.** What to protect when the kit changes.
- **What breaks it.** At most three themes, most damaging first. For each, name the places that show
  it and what it does to the whole. If there are none, say so. Don't fill the space.
- **Where to push.** One or two moves for the whole kit, each following from its own idea. Don't
  propose a new look, and don't recommend a style because it's on the list above.
- **Not judged.** Anything you couldn't see.

If the README says the kit is plain on purpose, _Default_ can be the right verdict and not a
complaint. Say so.
