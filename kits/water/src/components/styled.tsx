import * as React from 'react';
import '@fontsource-variable/uncut-sans/index.css';

// The kit's colours, timings and shapes. The registry only follows `from`, so this can't be a bare import.
export { default as theme } from './theme.module.css';

/*
 * The ripple. A press sends one ring out from the point you touched, as a stone does in water. The
 * ring is a circle round that point, and it pushes what it passes straight away from the point and
 * draws it back behind: an SVG filter moves the control's own pixels, so its edge and its text move.
 * The push starts weak, so the words under your finger stay readable, is strongest a little before
 * half way, and then wears off. Nothing is blurred: pixels are only moved. The theme marks what
 * can ripple with --water-pressable.
 */
const SVG = 'http://www.w3.org/2000/svg';

interface Water {
  /** A white disc. The ring is the gap between two of these. */
  disc: string;
  /** Which way is away from the middle of the picture: red for across, green for down. */
  away: string;
  host: SVGSVGElement;
}

let water: Water | undefined;

function pour(): Water | undefined {
  const canvas = document.createElement('canvas');
  const pen = canvas.getContext('2d');
  if (!pen) return undefined;

  canvas.width = 256;
  canvas.height = 256;
  pen.fillStyle = 'white';
  pen.arc(128, 128, 128, 0, Math.PI * 2);
  pen.fill();
  const disc = canvas.toDataURL();

  // A direction only depends on the angle, so one picture serves at any size. At the very middle
  // there is no direction, so it fades to none there.
  const data = pen.createImageData(256, 256);
  for (let y = 0; y < 256; y += 1) {
    for (let x = 0; x < 256; x += 1) {
      const dx = x - 127.5;
      const dy = y - 127.5;
      const far = Math.hypot(dx, dy);
      const sure = Math.min(1, far / 8) / far;
      data.data.set(
        [127.5 - 127.5 * dx * sure, 127.5 - 127.5 * dy * sure, 128, 255],
        (y * 256 + x) * 4,
      );
    }
  }
  pen.putImageData(data, 0, 0);
  const away = canvas.toDataURL();

  const host = document.createElementNS(SVG, 'svg');
  host.setAttribute('aria-hidden', 'true');
  host.setAttribute('width', '0');
  host.setAttribute('height', '0');
  host.style.position = 'absolute';
  document.body.append(host);
  return { disc, away, host };
}

function part(parent: Element, tag: string, attributes: Record<string, string | number>) {
  const el = document.createElementNS(SVG, tag);
  for (const [name, value] of Object.entries(attributes)) el.setAttribute(name, String(value));
  parent.append(el);
  return el;
}

const clamp = (value: number, least: number, most: number) =>
  Math.max(least, Math.min(most, value));

/** Eases from 0 to 1 as `value` goes from 0 to 1, and holds outside that. */
const smooth = (value: number) => {
  const t = clamp(value, 0, 1);
  return t * t * (3 - 2 * t);
};

const rippling = new WeakMap<HTMLElement, () => void>();
let ripples = 0;

/**
 * Sends a ring out from a point in `el`, given in pixels from its top left corner. `force` scales
 * how hard it pushes. `spill` is how far outside its own box `el` paints, for one with a shadow,
 * so that the shadow is moved with it and not cut off.
 */
function ripple(el: HTMLElement, x: number, y: number, force = 1, spill = 0) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  water ??= pour();
  if (!water) return;
  rippling.get(el)?.();

  const width = el.offsetWidth;
  const height = el.offsetHeight;
  const small = Math.min(width, height);
  const reach = Math.hypot(Math.max(x, width - x), Math.max(y, height - y));
  // How far the crest moves what is under it, how wide the crest is, and how soft.
  // A small control has little room to move in, so a full push shakes all of it at once. One the
  // size of an icon button or a tick box gets about a third of the push of a wide button.
  const compact = clamp(Math.max(width, height) / 96, 0.3, 1);
  const push = clamp(small * 0.4, 5, 12) * compact * force;
  const band = clamp(small * 0.7, 10, 24);
  const soft = band * 0.3;
  const pad = push / 2 + soft * 2 + spill;
  const id = `water-ripple-${(ripples += 1)}`;
  const box = { x: -pad, y: -pad, width: width + pad * 2, height: height + pad * 2 };

  const filter = part(water.host, 'filter', {
    id,
    filterUnits: 'userSpaceOnUse',
    'color-interpolation-filters': 'sRGB',
    ...box,
  });
  // Three discs, one inside the next. The crest is between the first two, the trough between the last two.
  const discs = ['front', 'middle', 'back'].map((result) =>
    part(filter, 'feImage', { href: water!.disc, preserveAspectRatio: 'none', result }),
  );
  part(filter, 'feComposite', { in: 'front', in2: 'middle', operator: 'out', result: 'crest' });
  part(filter, 'feComposite', { in: 'middle', in2: 'back', operator: 'out' });
  part(filter, 'feColorMatrix', {
    values: '0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.6 0',
    result: 'trough',
  });
  const ring = part(filter, 'feMerge', {});
  part(ring, 'feMergeNode', { in: 'crest' });
  part(ring, 'feMergeNode', { in: 'trough' });
  part(filter, 'feGaussianBlur', { stdDeviation: soft, result: 'ring' });
  // Mid grey is still water. The crest is lighter and the trough darker.
  part(filter, 'feFlood', { 'flood-color': 'rgb(128 128 128)', result: 'still' });
  const wave = part(filter, 'feMerge', { result: 'wave' });
  part(wave, 'feMergeNode', { in: 'still' });
  part(wave, 'feMergeNode', { in: 'ring' });
  // The picture of directions, centred on the point and big enough to cover the control.
  const far = reach + pad;
  part(filter, 'feImage', {
    href: water.away,
    preserveAspectRatio: 'none',
    x: x - far,
    y: y - far,
    width: far * 2,
    height: far * 2,
    result: 'away',
  });
  // Away from the point on the crest, back toward it in the trough, and nothing where the water is still.
  part(filter, 'feComposite', {
    in: 'away',
    in2: 'wave',
    operator: 'arithmetic',
    k1: 2,
    k2: -1,
    k3: -1,
    k4: 1,
    result: 'bend',
  });
  const bent = part(filter, 'feDisplacementMap', {
    in: 'SourceGraphic',
    in2: 'bend',
    xChannelSelector: 'R',
    yChannelSelector: 'G',
  });

  const before = el.style.filter;
  el.style.filter = `url(#${id})`;
  const time = clamp(250 + reach, 300, 580);
  // The crest starts under your finger and ends once the trough has left the far corner.
  const last = reach + band * 1.5 + soft * 2;
  const started = performance.now();
  let frame = 0;
  const stop = () => {
    cancelAnimationFrame(frame);
    el.style.filter = before;
    filter.remove();
    rippling.delete(el);
  };
  const draw = (now: number) => {
    const t = (now - started) / time;
    // The filter was cut to the control's size at the press. If that changes, the ripple ends.
    const resized = el.offsetWidth !== width || el.offsetHeight !== height;
    if (t >= 1 || !el.isConnected || resized) return stop();
    const crest = last * t ** 1.3;
    [crest + band / 2, crest - band / 2, crest - band * 1.5].forEach((radius, index) => {
      const r = Math.max(0, radius);
      const disc = discs[index];
      disc.setAttribute('x', String(x - r));
      disc.setAttribute('y', String(y - r));
      disc.setAttribute('width', String(r * 2));
      disc.setAttribute('height', String(r * 2));
    });
    // How hard the ring pushes. It starts weak, so the words under your finger are hardly moved. It
    // is strongest a little before half way. Then it wears off, and is gone before the ring
    // reaches the far corner. All the while it falls with the square root of how far the ring has
    // come, as a ring on water does while it widens.
    const gather = smooth(t / 0.45);
    const spread = 1 / Math.sqrt(1 + Math.max(0, crest) / (small * 1.5));
    const spent = 1 - smooth((t - 0.45) / 0.4);
    bent.setAttribute('scale', String(push * gather * spread * spent));
    frame = requestAnimationFrame(draw);
  };
  rippling.set(el, stop);
  draw(started);
}

/** The nearest thing that can ripple, from `from` outward. */
function pressed(from: Element | null) {
  for (let el = from; el; el = el.parentElement) {
    if (getComputedStyle(el).getPropertyValue('--water-pressable').trim() !== '1') continue;
    return el instanceof HTMLElement && !el.matches('[data-disabled], :disabled') ? el : undefined;
  }
  return undefined;
}

/** Where the pointer last went down, and when. A dialog that opens ripples from that side. */
let press: { x: number; y: number; at: number } | undefined;

/** Ripples from where you touched, and tells CSS that point so that ink can fill from it. */
function touch(event: PointerEvent) {
  press = { x: event.clientX, y: event.clientY, at: performance.now() };
  const el = pressed(event.target as Element | null);
  const box = el?.getBoundingClientRect();
  if (!el || !box?.width || !box.height) return;
  const x = (event.clientX - box.left) / box.width;
  const y = (event.clientY - box.top) / box.height;
  el.style.setProperty('--water-x', `${x * 100}%`);
  el.style.setProperty('--water-y', `${y * 100}%`);
  ripple(el, x * el.offsetWidth, y * el.offsetHeight);
}

/** A key press has no point, so everything starts from the middle. */
function strike(event: KeyboardEvent) {
  if (event.repeat || (event.key !== ' ' && event.key !== 'Enter')) return;
  const el = pressed(document.activeElement);
  if (!el) return;
  el.style.removeProperty('--water-x');
  el.style.removeProperty('--water-y');
  ripple(el, el.offsetWidth / 2, el.offsetHeight / 2);
}

/**
 * A dialog ripples into place. The theme marks one with --water-arrives. The ring starts at the point
 * on the dialog nearest to where you pressed to open it, so it crosses from the side its button is
 * on. Opened from the keyboard, it starts in the middle. It pushes less than a button's does,
 * because there are sentences to read in a dialog.
 */
function arrive(el: Element) {
  if (!(el instanceof HTMLElement) || mark(el, '--water-arrives') !== '1') return;
  const box = el.getBoundingClientRect();
  if (!box.width || !box.height) return;
  const recent = press && performance.now() - press.at < 1000 ? press : undefined;
  const x = recent ? clamp((recent.x - box.left) / box.width, 0, 1) : 0.5;
  const y = recent ? clamp((recent.y - box.top) / box.height, 0, 1) : 0.5;
  ripple(el, x * el.offsetWidth, y * el.offsetHeight, 0.8, 80);
}

/*
 * The blob in a menu. A list of rows shares one blob of ink, which sits under the current row and
 * moves to the next. The theme marks such a list with --water-pool and its rows with --water-row, and
 * draws the blob. This tells the list where its current row is.
 */

/** The value of one of the theme's marks on `el`. */
function mark(el: Element, name: string) {
  return getComputedStyle(el).getPropertyValue(name).trim();
}

function pool(row: Element) {
  for (let el = row.parentElement; el; el = el.parentElement) {
    if (mark(el, '--water-pool') === '1') return el;
  }
  return undefined;
}

/** The lists whose blob is out, and the row it is under. */
const pooled = new Map<HTMLElement, HTMLElement>();
/** When a list's blob last went away. One that comes straight back travels from where it was. */
const gone = new WeakMap<HTMLElement, number>();

/** Puts the blob of `list` under `row`, or takes it away. */
function settle(list: HTMLElement, row?: HTMLElement) {
  if (!row) {
    if (pooled.delete(list)) gone.set(list, performance.now());
    return list.style.setProperty('--water-row-on', '0');
  }
  let top = 0;
  let left = 0;
  let el: Element | null = row;
  for (; el instanceof HTMLElement && el !== list; el = el.offsetParent) {
    top += el.offsetTop;
    left += el.offsetLeft;
  }
  if (el !== list) return;
  // A blob that was away appears in place. It only travels from one row to the next, and across
  // the gap between two rows, where for a moment no row is current.
  const waking = !pooled.has(list) && performance.now() - (gone.get(list) ?? -Infinity) > 200;
  pooled.set(list, row);
  if (waking) list.style.setProperty('--water-row-moving', '0');
  list.style.setProperty('--water-row-top', `${top}px`);
  list.style.setProperty('--water-row-left', `${left}px`);
  list.style.setProperty('--water-row-width', `${row.offsetWidth}px`);
  list.style.setProperty('--water-row-height', `${row.offsetHeight}px`);
  list.style.setProperty('--water-row-on', '1');
  if (waking) {
    requestAnimationFrame(() =>
      requestAnimationFrame(() => list.style.setProperty('--water-row-moving', '1')),
    );
  }
}

/** Base UI marks the current row of a menu or a list with data-highlighted. */
function highlights(records: MutationRecord[]) {
  const on = new Map<HTMLElement, HTMLElement>();
  const off = new Set<HTMLElement>();
  const see = (row: Element | null) => {
    if (!(row instanceof HTMLElement) || mark(row, '--water-row') !== '1') return;
    const list = pool(row);
    if (!(list instanceof HTMLElement)) return;
    if (row.hasAttribute('data-highlighted')) on.set(list, row);
    else off.add(list);
  };
  for (const record of records) {
    if (record.attributeName === 'data-starting-style') {
      // Base UI takes this off a frame after something appears, which is when it starts to move.
      const el = record.target as Element;
      if (!el.hasAttribute('data-starting-style')) arrive(el);
      continue;
    }
    if (record.type === 'attributes') see(record.target as Element);
    for (const node of record.addedNodes) {
      if (!(node instanceof Element)) continue;
      see(node.matches('[data-highlighted]') ? node : node.querySelector('[data-highlighted]'));
    }
    // Rows that come and go move the ones below them, so a blob that is out is placed again.
    if (record.type !== 'childList') continue;
    for (const [list, row] of pooled) {
      if (!list.isConnected || !row.isConnected) pooled.delete(list);
      else if (list.contains(record.target) && !on.has(list)) on.set(list, row);
    }
  }
  for (const [list, row] of on) settle(list, row);
  for (const list of off) {
    if (!on.has(list) && !list.querySelector('[data-highlighted]')) settle(list);
  }
}

/** Other rows are current while the pointer or the focus is on them. The theme marks those with 2. */
let warm: HTMLElement | undefined;

function point(event: Event) {
  let row: Element | null = event.target instanceof Element ? event.target : null;
  for (let steps = 0; row && steps < 4 && mark(row, '--water-row') !== '2'; steps += 1) {
    row = row.parentElement;
  }
  const list =
    row instanceof HTMLElement && mark(row, '--water-row') === '2' ? pool(row) : undefined;
  if (warm && warm !== list) settle(warm);
  warm = list instanceof HTMLElement ? list : undefined;
  if (warm) settle(warm, row as HTMLElement);
}

function leave(event: PointerEvent | FocusEvent) {
  if (warm && !event.relatedTarget) {
    settle(warm);
    warm = undefined;
  }
}

const listening = Symbol.for('diorama.water.listening');
if (typeof document !== 'undefined' && !(listening in document)) {
  Object.defineProperty(document, listening, { value: true });
  const quiet = { capture: true, passive: true };
  document.addEventListener('pointerdown', touch, quiet);
  document.addEventListener('keydown', strike, quiet);
  document.addEventListener('pointerover', point, quiet);
  document.addEventListener('focusin', point, quiet);
  document.addEventListener('pointerout', leave, quiet);
  document.addEventListener('focusout', leave, quiet);
  new MutationObserver(highlights).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-highlighted', 'data-starting-style'],
    childList: true,
    subtree: true,
  });
}

type ClassName = string | ((state: any) => string | undefined) | undefined;

/** The part itself for components (generics intact), or a component for a plain tag like 'div'. */
type Styled<P> = P extends keyof React.JSX.IntrinsicElements
  ? React.ComponentType<React.ComponentPropsWithRef<P>>
  : P;

function join(base: string, className: ClassName): ClassName {
  if (typeof className === 'function') {
    return (state: unknown) => [base, className(state)].filter(Boolean).join(' ');
  }
  return className ? `${base} ${className}` : base;
}

function create(part: React.ElementType, base: string, yieldsToRender: boolean) {
  const Part = part as React.ElementType;
  const Component = React.forwardRef<unknown, { className?: ClassName; render?: unknown }>(
    (props, ref) => {
      const skip = yieldsToRender && props.render !== undefined;
      return (
        <Part
          {...props}
          ref={ref}
          className={skip ? props.className : join(base, props.className)}
        />
      );
    },
  );
  Component.displayName =
    typeof part === 'string' ? part : ((part as { displayName?: string }).displayName ?? 'Styled');
  return Component;
}

/** Attaches a default class to a Base UI part or tag. A `className` you pass is added after it. */
export function styled<P extends React.ElementType>(part: P, className: string): Styled<P> {
  return create(part, className, false) as unknown as Styled<P>;
}

/**
 * Like `styled`, but the default class steps aside when you pass `render`, so
 * `<Dialog.Trigger render={<Button />}>` looks like your Button instead of mixing both styles.
 */
export function trigger<P extends React.ElementType>(part: P, className: string): Styled<P> {
  return create(part, className, true) as unknown as Styled<P>;
}
