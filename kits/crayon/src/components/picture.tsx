import * as React from 'react';
import { styled } from './styled';
import s from './picture.module.css';

/*
 * Animated crayon pictures. A picture is a stack of cut-out pieces. Each piece is drawn once, with
 * its rough edge, to a canvas of its own. After that only the canvas moves, so the edge travels with
 * the piece and never flickers.
 */

export type Point = readonly [x: number, y: number];

/* ---------- Drawing ---------- */

export interface Tick {
  path: string;
  color: string;
  width: number;
}

export interface Dot {
  at: Point;
  radius: number;
  color: string;
}

export interface Drawing {
  /** Path data with absolute M, L, C, Q and Z only, as `smooth` and `cut` return it. */
  shape?: string;
  color?: string;
  /** The second colour, which shows as a sliver behind the shape. */
  under?: string;
  /** How far the second colour is shifted. 8 to 15 looks right on a big shape. */
  slip?: Point;
  ticks?: Tick[];
  /** Circles that stay perfectly clean, such as eyes. */
  dots?: Dot[];
  /** How ragged the edge is: about 13 for big shapes and 8 for small ones. */
  rough?: number;
}

/** Repeatable random numbers from 0 to 1, so a picture is drawn the same way every time. */
export function random(seed: number) {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let n = Math.imul(state ^ (state >>> 15), 1 | state);
    n = (n + Math.imul(n ^ (n >>> 7), 61 | n)) ^ n;
    return ((n ^ (n >>> 14)) >>> 0) / 2 ** 32;
  };
}

const round = (n: number) => Math.round(n * 10) / 10;
const pair = ([x, y]: Point) => `${round(x)} ${round(y)}`;

/** A closed, rounded shape through the points. */
export function smooth(points: Point[]) {
  const at = (index: number) => points[(index + points.length) % points.length];
  const curves = points.map((from, index) => {
    const [before, to, after] = [at(index - 1), at(index + 1), at(index + 2)];
    const a: Point = [from[0] + (to[0] - before[0]) / 6, from[1] + (to[1] - before[1]) / 6];
    const b: Point = [to[0] - (after[0] - from[0]) / 6, to[1] - (after[1] - from[1]) / 6];
    return `C${pair(a)} ${pair(b)} ${pair(to)}`;
  });
  return `M${pair(points[0])}${curves.join('')}Z`;
}

/** A closed shape with straight sides, as scissors would leave it. */
export function cut(points: Point[]) {
  return `M${points.map(pair).join('L')}Z`;
}

interface TickOptions {
  /** The line the ticks follow: down a stem, along a petal, across a fish. */
  along: Point[];
  count: number;
  /** How far ticks stray to each side of the line, at its start and at its end. */
  spread: Point;
  colors: string[];
  length?: Point;
  width?: number;
  seed?: number;
}

/** Short loose strokes that follow a line, with uneven lengths and gaps. */
export function ticks(options: TickOptions): Tick[] {
  const { along, count, spread, colors, length = [14, 40], width = 5, seed = 1 } = options;
  const next = random(seed);
  const sizes = along.slice(1).map((to, i) => Math.hypot(to[0] - along[i][0], to[1] - along[i][1]));
  const total = sizes.reduce((sum, size) => sum + size, 0);

  return Array.from({ length: count }, (_, index) => {
    const part = (index + next()) / count;
    let distance = part * total;
    let segment = 0;
    while (segment < sizes.length - 1 && distance > sizes[segment]) distance -= sizes[segment++];
    const [from, to] = [along[segment], along[segment + 1]];
    const direction = [
      (to[0] - from[0]) / sizes[segment],
      (to[1] - from[1]) / sizes[segment],
    ] as const;

    const side = (next() * 2 - 1) * (spread[0] + (spread[1] - spread[0]) * part);
    const size = length[0] + (length[1] - length[0]) * next();
    const lean = (next() - 0.5) * 0.35;
    const start: Point = [
      from[0] + direction[0] * distance - direction[1] * side,
      from[1] + direction[1] * distance + direction[0] * side,
    ];
    const end: Point = [
      start[0] + (direction[0] - direction[1] * lean) * size,
      start[1] + (direction[1] + direction[0] * lean) * size,
    ];
    return {
      path: `M${pair(start)}L${pair(end)}`,
      color: colors[Math.floor(next() * colors.length)],
      width: width * (0.75 + next() * 0.5),
    };
  });
}

/* ---------- Moving ---------- */

export interface Pose {
  x?: number;
  y?: number;
  /** In degrees, clockwise. */
  turn?: number;
  scale?: number | Point;
}

/** What a joint can react to. When motion is reduced, everything has arrived and nothing sways. */
export interface Moment {
  /** 0 to 1. Quick at first, half done after 0.4s, then a long soft stop. */
  arrive: (delay?: number) => number;
  /** 0 to 1, but it goes a little too far and swings back. For things that fall, hang or snap. */
  swing: (delay?: number) => number;
  /** -1 to 1 and back, forever. `phase` keeps pieces out of step. */
  sway: (seconds: number, phase?: number) => number;
  /** 1 with the eyes open, close to 0 in a blink. */
  blink: (phase?: number) => number;
  /** The cursor, in the picture's own units. It trails the real one. */
  cursor: Point;
  /** 0 when there is no cursor, up to 1 when there is. */
  attention: number;
}

/** A point that pieces hang from. It moves with the joint it is `on`. */
export interface Joint {
  at: Point;
  on?: Joint;
  pose?: (moment: Moment) => Pose;
}

export interface Piece {
  drawing: Drawing;
  on?: Joint;
}

export interface Art {
  /** Says what the picture shows, for people who can't see it. */
  label: string;
  /**
   * The part that always stays in view: left, top, width and height. Stay inside its left and top
   * edges, which face the text, and draw past the other two to run off the page.
   */
  view: readonly [x: number, y: number, width: number, height: number];
  /** Where the page may cut the drawing off on the right. At least the right edge of `view`. */
  edge: number;
  /** In drawing order, from back to front. */
  pieces: Piece[];
}

const ARRIVAL = 1.4;

function createMoment(time: number, still: boolean, cursor: Point, attention: number): Moment {
  const since = (delay: number) => Math.max(0, time - delay);
  return {
    cursor,
    attention: still ? 0 : attention,
    arrive: (delay = 0) => (still ? 1 : 1 - (1 - Math.min(1, since(delay) / ARRIVAL)) ** 2.05),
    swing: (delay = 0) =>
      still ? 1 : 1 - Math.exp(-4.2 * since(delay)) * Math.cos(5.2 * since(delay)),
    sway: (seconds, phase = 0) =>
      still ? 0 : Math.sin((time / seconds + phase) * Math.PI * 2) * Math.min(1, time / ARRIVAL),
    blink: (phase = 0) => {
      const inBlink = (time + phase * 4.3) % 4.3;
      return still || inBlink > 0.2 ? 1 : Math.max(0.08, Math.abs(inBlink - 0.1) / 0.1);
    },
  };
}

/* ---------- Turning drawings into canvases ---------- */

interface Sprite {
  canvas: HTMLCanvasElement;
  x: number;
  y: number;
  width: number;
  height: number;
  scale: number;
}

const sprites = new WeakMap<Drawing, Sprite>();
let seeds = 0;

function measure({ shape = '', slip = [0, 0], dots = [], rough = 13 }: Drawing) {
  const numbers = shape.match(/-?[\d.]+/g)?.map(Number) ?? [];
  const xs = numbers.filter((_, index) => index % 2 === 0);
  const ys = numbers.filter((_, index) => index % 2 === 1);
  for (const { at, radius } of dots) {
    xs.push(at[0] - radius, at[0] + radius);
    ys.push(at[1] - radius, at[1] + radius);
  }
  const x = Math.floor(Math.min(...xs) + Math.min(0, slip[0]) - rough);
  const y = Math.floor(Math.min(...ys) + Math.min(0, slip[1]) - rough);
  return {
    x,
    y,
    width: Math.ceil(Math.max(...xs) + Math.max(0, slip[0]) + rough) - x,
    height: Math.ceil(Math.max(...ys) + Math.max(0, slip[1]) + rough) - y,
  };
}

function toSvg(drawing: Drawing, box: ReturnType<typeof measure>, scale: number) {
  const { shape, color, under, slip = [10, 11], ticks: strokes = [], dots = [] } = drawing;
  const { rough = 13 } = drawing;
  const area = `x="${box.x}" y="${box.y}" width="${box.width}" height="${box.height}"`;
  const filter = (id: string, amount: number) =>
    `<filter id="${id}" filterUnits="userSpaceOnUse" ${area}>` +
    `<feTurbulence type="fractalNoise" baseFrequency="0.075" numOctaves="3" seed="${seeds++ % 97}"/>` +
    `<feDisplacementMap in="SourceGraphic" scale="${amount}" xChannelSelector="R" yChannelSelector="G"/>` +
    `</filter>`;

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box.x} ${box.y} ${box.width} ${box.height}" ` +
    `width="${Math.ceil(box.width * scale)}" height="${Math.ceil(box.height * scale)}">` +
    (shape
      ? `${filter('edge', rough)}<g filter="url(#edge)">` +
        (under ? `<path d="${shape}" fill="${under}" transform="translate(${slip})"/>` : '') +
        `<path d="${shape}" fill="${color}"/></g>`
      : '') +
    (strokes.length > 0
      ? `${filter('ticks', 6)}<g filter="url(#ticks)" fill="none" stroke-linecap="round">` +
        strokes
          .map(
            (tick) =>
              `<path d="${tick.path}" stroke="${tick.color}" stroke-width="${round(tick.width)}"/>`,
          )
          .join('') +
        `</g>`
      : '') +
    dots
      .map(
        ({ at, radius, color: fill }) =>
          `<circle cx="${at[0]}" cy="${at[1]}" r="${radius}" fill="${fill}"/>`,
      )
      .join('') +
    `</svg>`
  );
}

async function draw(drawing: Drawing, scale: number) {
  const box = measure(drawing);
  const image = new Image();
  image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(toSvg(drawing, box, scale))}`;
  await image.decode();
  const canvas = document.createElement('canvas');
  canvas.width = Math.ceil(box.width * scale);
  canvas.height = Math.ceil(box.height * scale);
  canvas.getContext('2d')?.drawImage(image, 0, 0, canvas.width, canvas.height);
  sprites.set(drawing, { canvas, ...box, scale });
}

/** Draws every piece that isn't already drawn at this scale. Pieces can share a drawing. */
async function drawAll(art: Art, scale: number) {
  const missing = new Set(art.pieces.map((piece) => piece.drawing));
  for (const drawing of missing) {
    const sprite = sprites.get(drawing);
    if (sprite && Math.abs(sprite.scale / scale - 1) < 0.08) missing.delete(drawing);
  }
  await Promise.all([...missing].map((drawing) => draw(drawing, scale)));
}

/* ---------- Showing the picture ---------- */

function place(
  joint: Joint | undefined,
  moment: Moment,
  base: DOMMatrix,
  seen: Map<Joint, DOMMatrix>,
) {
  if (!joint) return base;
  const known = seen.get(joint);
  if (known) return known;
  const { x = 0, y = 0, turn = 0, scale = 1 } = joint.pose?.(moment) ?? {};
  const [scaleX, scaleY] = typeof scale === 'number' ? [scale, scale] : scale;
  const matrix: DOMMatrix = DOMMatrix.fromMatrix(place(joint.on, moment, base, seen))
    .translateSelf(joint.at[0] + x, joint.at[1] + y)
    .rotateSelf(turn)
    .scaleSelf(scaleX, scaleY);
  seen.set(joint, matrix);
  return matrix;
}

function fit(canvas: HTMLCanvasElement, art: Art) {
  const { clientWidth, clientHeight } = canvas;
  const density = Math.min(window.devicePixelRatio || 1, 2);
  const [left, top, width, height] = art.view;
  const scale = Math.min(clientWidth / width, clientHeight / height);
  return {
    density,
    scale,
    x: Math.max(-left * scale, clientWidth - art.edge * scale),
    y: clientHeight - (top + height) * scale,
  };
}

const Canvas = styled('canvas', s.Picture);

export interface PictureProps extends Omit<React.ComponentProps<'canvas'>, 'children'> {
  art: Art;
  /** Drawn ahead of time, so it can start at once when it becomes `art`. */
  next?: Art;
  /** Runs when the drawing is done and the first piece starts to move. */
  onReady?: () => void;
}

/** Fills its parent with an animated crayon picture. A new `art` starts from the beginning. */
export function Picture({ art, next, onReady, ...props }: PictureProps) {
  const ref = React.useRef<HTMLCanvasElement>(null);
  const ready = React.useRef(onReady);
  React.useEffect(() => {
    ready.current = onReady;
  });

  React.useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let stopped = false;
    let frame = 0;
    let start: number | undefined;
    let last = 0;
    let redraw: ReturnType<typeof setTimeout> | undefined;
    let target: Point | undefined;
    let cursor: Point = [art.view[0] + art.view[2] / 2, art.view[1] + art.view[3] / 2];
    let attention = 0;

    function paint(now: number) {
      if (stopped || !canvas || !context) return;
      start ??= now;
      const step = 1 - Math.exp(-Math.min(0.1, (now - last) / 1000) * 5);
      last = now;
      if (target) {
        cursor = [
          cursor[0] + (target[0] - cursor[0]) * step,
          cursor[1] + (target[1] - cursor[1]) * step,
        ];
      }
      attention += ((target ? 1 : 0) - attention) * step;

      const { density, scale, x, y } = fit(canvas, art);
      const width = Math.round(canvas.clientWidth * density);
      const height = Math.round(canvas.clientHeight * density);
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      context.setTransform(1, 0, 0, 1, 0, 0);
      context.clearRect(0, 0, width, height);

      const moment = createMoment((now - start) / 1000, reduced.matches, cursor, attention);
      const base = new DOMMatrix([
        scale * density,
        0,
        0,
        scale * density,
        x * density,
        y * density,
      ]);
      const seen = new Map<Joint, DOMMatrix>();
      for (const { drawing, on } of art.pieces) {
        const sprite = sprites.get(drawing);
        if (!sprite) continue;
        context.setTransform(place(on, moment, base, seen));
        context.drawImage(sprite.canvas, sprite.x, sprite.y, sprite.width, sprite.height);
      }
      if (!reduced.matches) frame = requestAnimationFrame(paint);
    }

    function repaint() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(paint);
    }

    async function prepare() {
      if (!canvas) return;
      const { density, scale } = fit(canvas, art);
      if (scale <= 0) return;
      try {
        await drawAll(art, scale * density);
      } finally {
        if (!stopped) {
          if (start === undefined) ready.current?.();
          repaint();
        }
      }
      if (next && !stopped) {
        // Waits for this picture to arrive, so that drawing the next one can't slow it down.
        redraw = setTimeout(() => {
          const { scale: nextScale } = fit(canvas, next);
          void drawAll(next, nextScale * density);
        }, ARRIVAL * 2000);
      }
    }

    // The old canvases stretch while the window changes size, then get drawn again.
    const observer = new ResizeObserver(() => {
      if (start !== undefined) repaint();
      clearTimeout(redraw);
      redraw = setTimeout(prepare, start === undefined ? 0 : 200);
    });
    observer.observe(canvas);

    function follow(event: PointerEvent) {
      if (!canvas) return;
      const bounds = canvas.getBoundingClientRect();
      const { scale, x, y } = fit(canvas, art);
      target = [
        (event.clientX - bounds.left - x) / scale,
        (event.clientY - bounds.top - y) / scale,
      ];
    }
    function leave() {
      target = undefined;
    }
    window.addEventListener('pointermove', follow);
    document.documentElement.addEventListener('pointerleave', leave);
    reduced.addEventListener('change', repaint);

    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
      clearTimeout(redraw);
      observer.disconnect();
      window.removeEventListener('pointermove', follow);
      document.documentElement.removeEventListener('pointerleave', leave);
      reduced.removeEventListener('change', repaint);
    };
  }, [art, next]);

  return <Canvas ref={ref} role="img" aria-label={art.label} {...props} />;
}
