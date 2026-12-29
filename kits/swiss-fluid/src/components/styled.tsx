import * as React from 'react';
import '@fontsource-variable/uncut-sans/index.css';

// The kit's colours, timings and shapes. The registry only follows `from`, so this can't be a bare import.
export { default as theme } from './theme.module.css';

/*
 * The ripple. A press sends one ring across the control you pressed, and the control swells where
 * the ring is and draws in behind it: an SVG filter moves its own pixels, so its edge and its text
 * move. The ring sets off at once, gathers a little speed and pushes hardest at the end, so the side
 * furthest from your finger moves most. The theme marks what can ripple with --sf-pressable.
 */
const SVG = 'http://www.w3.org/2000/svg';

interface Water {
  /** A white disc. The ring is the gap between two of these. */
  disc: string;
  /** Which way is outward from the middle of a control: red for across, green for down. */
  outward: string;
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

  canvas.width = 32;
  canvas.height = 32;
  const data = pen.createImageData(32, 32);
  for (let y = 0; y < 32; y += 1) {
    for (let x = 0; x < 32; x += 1) {
      data.data.set([255 * (1 - x / 31), 255 * (1 - y / 31), 128, 255], (y * 32 + x) * 4);
    }
  }
  pen.putImageData(data, 0, 0);
  const outward = canvas.toDataURL();

  const host = document.createElementNS(SVG, 'svg');
  host.setAttribute('aria-hidden', 'true');
  host.setAttribute('width', '0');
  host.setAttribute('height', '0');
  host.style.position = 'absolute';
  document.body.append(host);
  return { disc, outward, host };
}

function part(parent: Element, tag: string, attributes: Record<string, string | number>) {
  const el = document.createElementNS(SVG, tag);
  for (const [name, value] of Object.entries(attributes)) el.setAttribute(name, String(value));
  parent.append(el);
  return el;
}

const clamp = (value: number, least: number, most: number) =>
  Math.max(least, Math.min(most, value));

const rippling = new WeakMap<HTMLElement, () => void>();
let ripples = 0;

/** Sends a ring out from a point in `el`, given in pixels from its top left corner. */
function ripple(el: HTMLElement, x: number, y: number) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  water ??= pour();
  if (!water) return;
  rippling.get(el)?.();

  const width = el.offsetWidth;
  const height = el.offsetHeight;
  const small = Math.min(width, height);
  const reach = Math.hypot(Math.max(x, width - x), Math.max(y, height - y));
  // How far the crest moves what is under it, how wide the crest is, and how soft.
  const push = clamp(small * 0.5, 6, 16);
  const band = clamp(small * 0.7, 10, 24);
  const soft = band * 0.3;
  const pad = push / 2 + soft * 2;
  const id = `sf-ripple-${(ripples += 1)}`;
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
  part(filter, 'feImage', {
    href: water.outward,
    preserveAspectRatio: 'none',
    ...box,
    result: 'outward',
  });
  // Outward on the crest, inward in the trough, and nothing where the water is still.
  part(filter, 'feComposite', {
    in: 'outward',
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
  const time = clamp(300 + reach * 1.2, 360, 700);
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
    if (t >= 1 || !el.isConnected) return stop();
    const crest = last * t ** 1.3;
    [crest + band / 2, crest - band / 2, crest - band * 1.5].forEach((radius, index) => {
      const r = Math.max(0, radius);
      const disc = discs[index];
      disc.setAttribute('x', String(x - r));
      disc.setAttribute('y', String(y - r));
      disc.setAttribute('width', String(r * 2));
      disc.setAttribute('height', String(r * 2));
    });
    bent.setAttribute('scale', String(push * (0.4 + 0.6 * t)));
    frame = requestAnimationFrame(draw);
  };
  rippling.set(el, stop);
  draw(started);
}

/** The nearest thing that can ripple, from `from` outward. */
function pressed(from: Element | null) {
  for (let el = from; el; el = el.parentElement) {
    if (getComputedStyle(el).getPropertyValue('--sf-pressable').trim() !== '1') continue;
    return el instanceof HTMLElement && !el.matches('[data-disabled], :disabled') ? el : undefined;
  }
  return undefined;
}

/** Ripples from where you touched, and tells CSS that point so that ink can fill from it. */
function touch(event: PointerEvent) {
  const el = pressed(event.target as Element | null);
  const box = el?.getBoundingClientRect();
  if (!el || !box?.width || !box.height) return;
  const x = (event.clientX - box.left) / box.width;
  const y = (event.clientY - box.top) / box.height;
  el.style.setProperty('--sf-x', `${x * 100}%`);
  el.style.setProperty('--sf-y', `${y * 100}%`);
  ripple(el, x * el.offsetWidth, y * el.offsetHeight);
}

/** A key press has no point, so everything starts from the middle. */
function strike(event: KeyboardEvent) {
  if (event.repeat || (event.key !== ' ' && event.key !== 'Enter')) return;
  const el = pressed(document.activeElement);
  if (!el) return;
  el.style.removeProperty('--sf-x');
  el.style.removeProperty('--sf-y');
  ripple(el, el.offsetWidth / 2, el.offsetHeight / 2);
}

const listening = Symbol.for('diorama.swiss-fluid.listening');
if (typeof document !== 'undefined' && !(listening in document)) {
  Object.defineProperty(document, listening, { value: true });
  document.addEventListener('pointerdown', touch, { capture: true, passive: true });
  document.addEventListener('keydown', strike, { capture: true, passive: true });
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
