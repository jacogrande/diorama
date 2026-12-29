import * as React from 'react';
import s from './icons.module.css';

/*
 * The kit's own icons. Each is a few strokes on a 16 unit square, with round ends, round joins and
 * rounded bends, and no filled shapes. Two things follow from that:
 *
 * - a stroke can be drawn from one end to the other, so an icon can draw itself;
 * - every stroke is kept as a run of cubic curves, so any icon can be mixed with any other, point
 *   for point, and one can turn into the next.
 */

/** A stroke: a start point, then six numbers for each cubic curve after it. */
type Chain = number[];

/** How far a bend in a stroke is rounded, when nothing else is said. */
const BEND = 1.25;

const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value));

/** A pen that draws lines, rounded bends and arcs, and keeps them all as cubic curves. */
function pen(x: number, y: number) {
  const chain: Chain = [x, y];
  const here = () => [chain[chain.length - 2], chain[chain.length - 1]] as const;
  const self = {
    /** A straight line to a point. */
    to(toX: number, toY: number) {
      const [fromX, fromY] = here();
      chain.push(
        fromX + (toX - fromX) / 3,
        fromY + (toY - fromY) / 3,
        fromX + ((toX - fromX) * 2) / 3,
        fromY + ((toY - fromY) * 2) / 3,
        toX,
        toY,
      );
      return self;
    },
    /** A curve, given whole. */
    curve(...points: [number, number, number, number, number, number]) {
      chain.push(...points);
      return self;
    },
    /** Heads for a corner and rounds it, stopping where the round ends on the way to `next`. */
    bend(cornerX: number, cornerY: number, nextX: number, nextY: number, radius = BEND) {
      const [fromX, fromY] = here();
      const before = Math.hypot(fromX - cornerX, fromY - cornerY);
      const after = Math.hypot(nextX - cornerX, nextY - cornerY);
      const back = [(fromX - cornerX) / before, (fromY - cornerY) / before];
      const on = [(nextX - cornerX) / after, (nextY - cornerY) / after];
      const inside = Math.acos(clamp(back[0] * on[0] + back[1] * on[1], -1, 1));
      // The round can't start before this stroke does, or use more than half of the next line.
      const cut = Math.min(radius / Math.tan(inside / 2), before, after / 2);
      const handle = (4 / 3) * Math.tan((Math.PI - inside) / 4) * cut * Math.tan(inside / 2);
      const startX = cornerX + back[0] * cut;
      const startY = cornerY + back[1] * cut;
      const endX = cornerX + on[0] * cut;
      const endY = cornerY + on[1] * cut;
      self.to(startX, startY);
      chain.push(
        startX - back[0] * handle,
        startY - back[1] * handle,
        endX - on[0] * handle,
        endY - on[1] * handle,
        endX,
        endY,
      );
      return self;
    },
    /** Part of a circle, between two angles in degrees. 0 is to the right and 90 is down. */
    arc(centreX: number, centreY: number, radius: number, from: number, to: number) {
      const pieces = Math.ceil(Math.abs(to - from) / 90);
      const step = ((to - from) / pieces) * (Math.PI / 180);
      const handle = (4 / 3) * Math.tan(step / 4) * radius;
      for (let piece = 0; piece < pieces; piece += 1) {
        const a = from * (Math.PI / 180) + step * piece;
        const b = a + step;
        const startX = centreX + radius * Math.cos(a);
        const startY = centreY + radius * Math.sin(a);
        const endX = centreX + radius * Math.cos(b);
        const endY = centreY + radius * Math.sin(b);
        const [fromX, fromY] = here();
        if (Math.hypot(fromX - startX, fromY - startY) > 0.01) self.to(startX, startY);
        chain.push(
          startX - handle * Math.sin(a),
          startY + handle * Math.cos(a),
          endX + handle * Math.sin(b),
          endY - handle * Math.cos(b),
          endX,
          endY,
        );
      }
      return self;
    },
    done: () => chain,
  };
  return self;
}

const line = (x1: number, y1: number, x2: number, y2: number) => pen(x1, y1).to(x2, y2).done();

const ring = (x: number, y: number, radius: number) =>
  pen(x, y - radius)
    .arc(x, y, radius, -90, 270)
    .done();

/** A dot is a ring too small to have a hole. */
const dot = (x: number, y: number, radius = 0.5) => ring(x, y, radius);

/** Lines through points, with every bend rounded. A point can carry its own radius. */
function poly(points: number[][], radius = BEND, closed = false) {
  if (!closed) {
    const path = pen(points[0][0], points[0][1]);
    for (let index = 1; index < points.length - 1; index += 1) {
      const [x, y, own] = points[index];
      path.bend(x, y, points[index + 1][0], points[index + 1][1], own ?? radius);
    }
    const last = points[points.length - 1];
    return path.to(last[0], last[1]).done();
  }
  // A closed shape starts half way along its first side, so that no bend is at the join.
  const startX = (points[0][0] + points[1][0]) / 2;
  const startY = (points[0][1] + points[1][1]) / 2;
  const path = pen(startX, startY);
  for (let index = 1; index <= points.length; index += 1) {
    const [x, y, own] = points[index % points.length];
    const next = points[(index + 1) % points.length];
    path.bend(x, y, next[0], next[1], own ?? radius);
  }
  return path.to(startX, startY).done();
}

const box = (x: number, y: number, width: number, height: number, radius: number) =>
  poly(
    [
      [x, y],
      [x + width, y],
      [x + width, y + height],
      [x, y + height],
    ],
    radius,
    true,
  );

const lens = pen(1.75, 8)
  .curve(3.5, 5, 5.5, 3.5, 8, 3.5)
  .curve(10.5, 3.5, 12.5, 5, 14.25, 8)
  .curve(12.5, 11, 10.5, 12.5, 8, 12.5)
  .curve(5.5, 12.5, 3.5, 11, 1.75, 8)
  .done();

const heart = pen(8, 4.5)
  .curve(8.6, 3.4, 9.6, 2.75, 10.75, 2.75)
  .curve(12.5, 2.75, 14, 4.3, 14, 6.25)
  .curve(14, 9, 10.6, 11.6, 8.9, 12.9)
  .curve(8.4, 13.3, 7.6, 13.3, 7.1, 12.9)
  .curve(5.4, 11.6, 2, 9, 2, 6.25)
  .curve(2, 4.3, 3.5, 2.75, 5.25, 2.75)
  .curve(6.4, 2.75, 7.4, 3.4, 8, 4.5)
  .done();

const tray = poly(
  [
    [2.5, 10.5],
    [2.5, 13.5],
    [13.5, 13.5],
    [13.5, 10.5],
  ],
  2,
);

const star = poly(
  Array.from({ length: 10 }, (_, point) => {
    const angle = (point * 36 - 90) * (Math.PI / 180);
    const reach = point % 2 ? 2.75 : 6.2;
    return [8 + reach * Math.cos(angle), 8.4 + reach * Math.sin(angle)];
  }),
  0.6,
  true,
);

/* The first stroke of an icon is its main one. When one icon turns into another, first goes to first. */
const shapes = {
  check: [
    poly([
      [3, 8.5],
      [6.5, 12],
      [13, 4.5],
    ]),
  ],
  x: [line(4, 4, 12, 12), line(12, 4, 4, 12)],
  plus: [line(3, 8, 13, 8), line(8, 3, 8, 13)],
  minus: [line(3, 8, 13, 8)],
  chevronDown: [
    poly([
      [4, 6],
      [8, 10],
      [12, 6],
    ]),
  ],
  chevronUp: [
    poly([
      [4, 10],
      [8, 6],
      [12, 10],
    ]),
  ],
  chevronRight: [
    poly([
      [6, 4],
      [10, 8],
      [6, 12],
    ]),
  ],
  chevronLeft: [
    poly([
      [10, 4],
      [6, 8],
      [10, 12],
    ]),
  ],
  chevronsUpDown: [
    poly(
      [
        [5, 6],
        [8, 3],
        [11, 6],
      ],
      1,
    ),
    poly(
      [
        [5, 10],
        [8, 13],
        [11, 10],
      ],
      1,
    ),
  ],
  arrowRight: [
    line(3, 8, 13, 8),
    poly(
      [
        [9, 4],
        [13, 8],
        [9, 12],
      ],
      0.75,
    ),
  ],
  arrowLeft: [
    line(13, 8, 3, 8),
    poly(
      [
        [7, 4],
        [3, 8],
        [7, 12],
      ],
      0.75,
    ),
  ],
  arrowUp: [
    line(8, 13, 8, 3),
    poly(
      [
        [4, 7],
        [8, 3],
        [12, 7],
      ],
      0.75,
    ),
  ],
  arrowDown: [
    line(8, 3, 8, 13),
    poly(
      [
        [4, 9],
        [8, 13],
        [12, 9],
      ],
      0.75,
    ),
  ],
  arrowUpRight: [
    line(4.5, 11.5, 11.5, 4.5),
    poly(
      [
        [5.5, 4.5],
        [11.5, 4.5],
        [11.5, 10.5],
      ],
      1,
    ),
  ],
  search: [ring(7, 7, 4.25), line(10.1, 10.1, 13.5, 13.5)],
  menu: [line(3, 4.5, 13, 4.5), line(3, 8, 13, 8), line(3, 11.5, 13, 11.5)],
  more: [dot(3.5, 8), dot(8, 8), dot(12.5, 8)],
  moreVertical: [dot(8, 3.5), dot(8, 8), dot(8, 12.5)],
  filter: [line(2.5, 4.5, 13.5, 4.5), line(4.5, 8, 11.5, 8), line(6.5, 11.5, 9.5, 11.5)],
  sliders: [
    line(2.5, 5, 8, 5),
    ring(10, 5, 2),
    line(12, 5, 13.5, 5),
    line(2.5, 11, 4, 11),
    ring(6, 11, 2),
    line(8, 11, 13.5, 11),
  ],
  alignLeft: [line(3, 4.5, 13, 4.5), line(3, 8, 9, 8), line(3, 11.5, 11, 11.5)],
  alignCenter: [line(3, 4.5, 13, 4.5), line(5, 8, 11, 8), line(4, 11.5, 12, 11.5)],
  alignRight: [line(3, 4.5, 13, 4.5), line(7, 8, 13, 8), line(5, 11.5, 13, 11.5)],
  bold: [
    pen(5, 8)
      .to(9.5, 8)
      .arc(9.5, 5.75, 2.25, 90, -90)
      .bend(5, 3.5, 5, 12.5, 1)
      .bend(5, 12.5, 10, 12.5, 1)
      .to(10, 12.5)
      .arc(10, 10.25, 2.25, 90, -90)
      .done(),
  ],
  italic: [line(9.5, 3.5, 6.5, 12.5), line(7, 3.5, 12, 3.5), line(4, 12.5, 9, 12.5)],
  underline: [
    pen(4.5, 3).to(4.5, 7.5).arc(8, 7.5, 3.5, 180, 0).to(11.5, 3).done(),
    line(3.5, 13.5, 12.5, 13.5),
  ],
  info: [ring(8, 8, 6), line(8, 7.5, 8, 11), dot(8, 5.1, 0.25)],
  warning: [
    poly(
      [
        [8, 2.5],
        [14, 13],
        [2, 13],
      ],
      1.75,
      true,
    ),
    line(8, 6.5, 8, 9.25),
    dot(8, 11.1, 0.25),
  ],
  eye: [lens, ring(8, 8, 2)],
  eyeOff: [lens, ring(8, 8, 2), line(3, 2.75, 13, 13.25)],
  heart: [heart],
  heartFilled: [heart],
  star: [star],
  user: [
    ring(8, 5.25, 2.75),
    pen(2.75, 13.5).curve(3.3, 11, 5.4, 9.9, 8, 9.9).curve(10.6, 9.9, 12.7, 11, 13.25, 13.5).done(),
  ],
  bell: [
    pen(3.25, 11.25)
      .curve(4.4, 10.2, 4.75, 8.9, 4.75, 7)
      .curve(4.75, 4.9, 6.2, 3.25, 8, 3.25)
      .curve(9.8, 3.25, 11.25, 4.9, 11.25, 7)
      .curve(11.25, 8.9, 11.6, 10.2, 12.75, 11.25)
      .to(3.25, 11.25)
      .done(),
    pen(6.6, 13.4).curve(7.1, 14.2, 8.9, 14.2, 9.4, 13.4).done(),
  ],
  clock: [
    ring(8, 8, 6),
    poly(
      [
        [8, 4.75],
        [8, 8],
        [10.25, 9.5],
      ],
      0.5,
    ),
  ],
  calendar: [
    box(2.5, 3.5, 11, 10, 2.5),
    line(2.5, 7, 13.5, 7),
    line(5.5, 2, 5.5, 4.5),
    line(10.5, 2, 10.5, 4.5),
  ],
  mail: [
    box(2, 3.5, 12, 9, 2.5),
    poly(
      [
        [2.75, 5.5],
        [8, 9],
        [13.25, 5.5],
      ],
      1,
    ),
  ],
  chat: [
    poly(
      [
        [2.5, 3, 2.5],
        [13.5, 3, 2.5],
        [13.5, 11.5, 2.5],
        [7.5, 11.5, 0.5],
        [4.75, 13.75, 0.5],
        [4.75, 11.5, 0.5],
        [2.5, 11.5, 2],
      ],
      1,
      true,
    ),
  ],
  lock: [
    box(3, 7, 10, 6.5, 2.5),
    pen(5.25, 7).to(5.25, 5.5).arc(8, 5.5, 2.75, 180, 360).to(10.75, 7).done(),
  ],
  home: [
    poly(
      [
        [3, 7.25, 1],
        [8, 2.75, 1],
        [13, 7.25, 1],
        [13, 13.5, 2],
        [3, 13.5, 2],
      ],
      1,
      true,
    ),
    poly(
      [
        [6.5, 13.5],
        [6.5, 10],
        [9.5, 10],
        [9.5, 13.5],
      ],
      0.75,
    ),
  ],
  folder: [
    poly(
      [
        [2.5, 3.5, 2],
        [6, 3.5, 0.75],
        [7.5, 5.25, 0.75],
        [13.5, 5.25, 2],
        [13.5, 12.5, 2],
        [2.5, 12.5, 2],
      ],
      1,
      true,
    ),
  ],
  file: [
    poly(
      [
        [4, 2.5, 2],
        [9.5, 2.5, 0.5],
        [12.5, 5.5, 0.5],
        [12.5, 13.5, 2],
        [4, 13.5, 2],
      ],
      1,
      true,
    ),
    poly(
      [
        [9.5, 2.75],
        [9.5, 5.5],
        [12.25, 5.5],
      ],
      0.75,
    ),
  ],
  copy: [
    box(5.5, 5.5, 8, 8, 2.25),
    poly(
      [
        [2.5, 9.5],
        [2.5, 2.5],
        [9.5, 2.5],
      ],
      2,
    ),
  ],
  pencil: [
    poly(
      [
        [10.25, 3],
        [13, 5.75],
        [5.75, 13],
        [2.75, 13.25],
        [3, 10.25],
      ],
      0.75,
      true,
    ),
  ],
  trash: [
    poly(
      [
        [4, 4.5],
        [4.75, 13.5],
        [11.25, 13.5],
        [12, 4.5],
      ],
      1.75,
    ),
    line(2.5, 4.5, 13.5, 4.5),
    poly(
      [
        [6, 4.5],
        [6, 2.5],
        [10, 2.5],
        [10, 4.5],
      ],
      1.25,
    ),
  ],
  download: [
    line(8, 2.5, 8, 10),
    poly(
      [
        [4.75, 6.75],
        [8, 10],
        [11.25, 6.75],
      ],
      0.75,
    ),
    tray,
  ],
  upload: [
    line(8, 10, 8, 2.5),
    poly(
      [
        [4.75, 5.75],
        [8, 2.5],
        [11.25, 5.75],
      ],
      0.75,
    ),
    tray,
  ],
  grid: [
    box(2.5, 2.5, 4.5, 4.5, 1.5),
    box(9, 2.5, 4.5, 4.5, 1.5),
    box(2.5, 9, 4.5, 4.5, 1.5),
    box(9, 9, 4.5, 4.5, 1.5),
  ],
  panel: [box(2, 3, 12, 10, 2.5), line(6, 3, 6, 13)],
  chart: [line(4, 13, 4, 8.5), line(8, 13, 8, 3.5), line(12, 13, 12, 6.5)],
} satisfies Record<string, Chain[]>;

export type IconName = keyof typeof shapes;

/** Every icon in the set, by name. */
export const iconNames = Object.keys(shapes) as IconName[];

/** Icons whose main stroke is filled in as well. */
const solid = new Set<IconName>(['heartFilled']);

/** What is drawn at one moment: each stroke, how solid it is, and how much its inside is filled. */
interface Stroke {
  chain: Chain;
  show: number;
  fill: number;
}

type Frame = Stroke[];

const stills = new Map<IconName, Frame>();

/** An icon at rest. The same name always gives the same frame. */
function still(name: IconName) {
  let frame = stills.get(name);
  if (!frame) {
    frame = (shapes[name] as Chain[]).map((chain, index) => ({
      chain,
      show: 1,
      fill: solid.has(name) && index === 0 ? 1 : 0,
    }));
    stills.set(name, frame);
  }
  return frame;
}

const curves = (chain: Chain) => (chain.length - 2) / 6;

/** Cuts the longest curves of a stroke in half until it has `count` of them. Its shape is the same. */
function cut(chain: Chain, count: number) {
  const out = chain.slice();
  while (curves(out) < count) {
    let longest = 0;
    let length = -1;
    for (let index = 0; index < curves(out); index += 1) {
      const at = index * 6;
      let span = 0;
      for (let point = 0; point < 3; point += 1) {
        span += Math.hypot(
          out[at + point * 2 + 2] - out[at + point * 2],
          out[at + point * 2 + 3] - out[at + point * 2 + 1],
        );
      }
      if (span > length) {
        length = span;
        longest = index;
      }
    }
    const at = longest * 6;
    const [x0, y0, x1, y1, x2, y2, x3, y3] = out.slice(at, at + 8);
    const half = (a: number, b: number) => (a + b) / 2;
    const ax = half(x0, x1);
    const ay = half(y0, y1);
    const bx = half(x1, x2);
    const by = half(y1, y2);
    const cx = half(x2, x3);
    const cy = half(y2, y3);
    const dx = half(ax, bx);
    const dy = half(ay, by);
    const ex = half(bx, cx);
    const ey = half(by, cy);
    out.splice(at + 2, 4, ax, ay, dx, dy, half(dx, ex), half(dy, ey), ex, ey, cx, cy);
  }
  return out;
}

/** The same stroke, drawn from its other end. */
function turned(chain: Chain) {
  const out: Chain = [];
  for (let index = chain.length - 2; index >= 0; index -= 2)
    out.push(chain[index], chain[index + 1]);
  return out;
}

/** A closed stroke, started `by` curves further round. */
function wound(chain: Chain, by: number) {
  const body = chain.slice(2);
  const moved = body.slice(by * 6).concat(body.slice(0, by * 6));
  return [moved[moved.length - 2], moved[moved.length - 1], ...moved];
}

const apart = (a: Chain, b: Chain) => {
  let sum = 0;
  for (let index = 0; index < a.length; index += 6) {
    sum += (a[index] - b[index]) ** 2 + (a[index + 1] - b[index + 1]) ** 2;
  }
  return sum;
};

/** `to`, drawn in whichever direction and from whichever start lies nearest to `from`. */
function matched(from: Chain, to: Chain) {
  const ways = [to, turned(to)];
  const closed = Math.hypot(to[0] - to[to.length - 2], to[1] - to[to.length - 1]) < 0.01;
  if (closed) {
    for (let by = 1; by < curves(to); by += 1) {
      const way = wound(to, by);
      ways.push(way, turned(way));
    }
  }
  return ways.reduce((best, way) => (apart(from, way) < apart(from, best) ? way : best));
}

/** A stroke with no length, at the middle of another. A stroke that appears grows out of this. */
function seed(chain: Chain) {
  let x = 0;
  let y = 0;
  for (let index = 0; index < chain.length; index += 6) {
    x += chain[index];
    y += chain[index + 1];
  }
  const points = curves(chain) + 1;
  return chain.map((_, index) => (index % 2 ? y / points : x / points));
}

/** A way from one frame to another. Give it how far along, from 0 to 1. */
function between(from: Frame, to: Frame) {
  const pairs = Array.from({ length: Math.max(from.length, to.length) }, (_, index) => {
    const a = from[index];
    const b = to[index];
    const count = Math.max(a ? curves(a.chain) : 0, b ? curves(b.chain) : 0);
    const start = a ? cut(a.chain, count) : undefined;
    const end = b ? cut(b.chain, count) : undefined;
    return {
      start: start ?? seed(end!),
      end: start && end ? matched(start, end) : (end ?? seed(start!)),
      show: [a ? a.show : 0, b ? b.show : 0],
      fill: [a ? a.fill : 0, b ? b.fill : 0],
    };
  });
  const mix = (a: number, b: number, t: number) => a + (b - a) * t;
  return (t: number): Frame =>
    pairs.map((pair) => ({
      chain: pair.start.map((value, index) => mix(value, pair.end[index], t)),
      show: mix(pair.show[0], pair.show[1], t),
      fill: mix(pair.fill[0], pair.fill[1], t),
    }));
}

const round = (value: number) => Math.round(value * 100) / 100;

function trace(chain: Chain) {
  let d = `M${round(chain[0])} ${round(chain[1])}`;
  for (let index = 2; index < chain.length; index += 6) {
    d += `C${chain
      .slice(index, index + 6)
      .map(round)
      .join(' ')}`;
  }
  return d;
}

/** A CSS cubic-bezier easing, as a function. */
function easing(x1: number, y1: number, x2: number, y2: number) {
  return (x: number) => {
    let t = x;
    for (let pass = 0; pass < 8; pass += 1) {
      const miss = 3 * (1 - t) ** 2 * t * x1 + 3 * (1 - t) * t ** 2 * x2 + t ** 3 - x;
      const slope = 3 * (1 - t) ** 2 * x1 + 6 * (1 - t) * t * (x2 - x1) + 3 * t ** 2 * (1 - x2);
      if (Math.abs(slope) < 1e-6) break;
      t = clamp(t - miss / slope, 0, 1);
    }
    return 3 * (1 - t) ** 2 * t * y1 + 3 * (1 - t) * t ** 2 * y2 + t ** 3;
  };
}

/** How long a change of shape takes here, and how it eases: the theme's, where there is one. */
function pace(el: Element) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
  const style = getComputedStyle(el);
  const time = parseFloat(style.getPropertyValue('--water-flow'));
  const curve = style
    .getPropertyValue('--water-ease')
    .match(/cubic-bezier\(([^)]+)\)/)?.[1]
    .split(',')
    .map(Number);
  const [x1, y1, x2, y2] =
    curve?.length === 4 && curve.every(Number.isFinite) ? curve : [0.22, 0.8, 0.22, 1];
  return { time: Number.isFinite(time) ? time : 200, ease: easing(x1, y1, x2, y2) };
}

/**
 * The icon that last left each element. When one icon is swapped for another in the same place,
 * the new one starts from the shape of the old one.
 */
const parted = new WeakMap<Element, { frame: Frame; at: number }>();

const useLayout = typeof document === 'undefined' ? React.useEffect : React.useLayoutEffect;

export interface IconProps extends React.ComponentPropsWithoutRef<'svg'> {
  /**
   * Draws the icon, stroke by stroke, when it appears. A number from 0 to 1 holds it part drawn
   * instead, so that you can drive it yourself.
   */
  draw?: boolean | number;
  /** Set to false for the icon to change shape at once, and not turn into the new one. */
  morph?: boolean;
}

/**
 * One icon from the set. Change `name`, and it turns into the new one. The named icons below, such
 * as `CheckIcon`, are this with the name filled in.
 */
export const Icon = React.forwardRef<SVGSVGElement, IconProps & { name: IconName }>(function Icon(
  { name, draw, morph = true, className, style, ...props },
  ref,
) {
  const own = React.useRef<SVGSVGElement | null>(null);
  const shown = React.useRef<Frame | undefined>(undefined);
  const [moving, setMoving] = React.useState<Frame>();

  useLayout(() => {
    const svg = own.current;
    if (!svg) return undefined;
    const target = still(name);
    let from = shown.current;
    if (!from && svg.parentElement) {
      const before = parted.get(svg.parentElement);
      if (before && performance.now() - before.at < 100) from = before.frame;
    }
    shown.current = target;
    const how = morph && from && from !== target ? pace(svg) : undefined;
    if (!from || !how?.time) {
      setMoving(undefined);
      return undefined;
    }
    const mix = between(from, target);
    const started = performance.now();
    let request = 0;
    const step = (now: number) => {
      const t = (now - started) / how.time;
      if (t >= 1) {
        shown.current = target;
        setMoving(undefined);
        return;
      }
      const frame = mix(how.ease(Math.max(0, t)));
      shown.current = frame;
      setMoving(frame);
      request = requestAnimationFrame(step);
    };
    step(started);
    return () => cancelAnimationFrame(request);
  }, [name]);

  useLayout(() => {
    const svg = own.current;
    return () => {
      const parent = svg?.parentElement;
      if (parent && shown.current)
        parted.set(parent, { frame: shown.current, at: performance.now() });
    };
  }, []);

  const frame = moving ?? still(name);

  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
      ref={(node) => {
        own.current = node;
        if (typeof ref === 'function') ref(node);
        else if (ref) ref.current = node;
      }}
      className={[s.Icon, draw === true && s.Draw, className].filter(Boolean).join(' ')}
      style={
        {
          display: 'block',
          '--water-icon-strokes': frame.length,
          ...(typeof draw === 'number' ? { '--water-icon-drawn': clamp(draw, 0, 1) } : undefined),
          ...style,
        } as React.CSSProperties
      }
    >
      {frame.map((stroke, index) => (
        <path
          key={index}
          d={trace(stroke.chain)}
          pathLength={1}
          opacity={stroke.show < 1 ? round(stroke.show) : undefined}
          fill={stroke.fill > 0 ? 'currentColor' : undefined}
          fillOpacity={stroke.fill > 0 && stroke.fill < 1 ? round(stroke.fill) : undefined}
          style={{ '--water-icon-stroke': index } as React.CSSProperties}
        />
      ))}
    </svg>
  );
});

function named(name: IconName) {
  const Named = React.forwardRef<SVGSVGElement, IconProps>((props, ref) => (
    <Icon {...props} ref={ref} name={name} />
  ));
  Named.displayName = `${name[0].toUpperCase()}${name.slice(1)}Icon`;
  return Named;
}

/* The names the component examples use. A caret here is a chevron. */
export const AlignCenterIcon = named('alignCenter');
export const AlignLeftIcon = named('alignLeft');
export const AlignRightIcon = named('alignRight');
export const BoldIcon = named('bold');
export const CaretDownIcon = named('chevronDown');
export const CaretLeftIcon = named('chevronLeft');
export const CaretRightIcon = named('chevronRight');
export const CaretUpDownIcon = named('chevronsUpDown');
export const CaretUpIcon = named('chevronUp');
export const CheckIcon = named('check');
export const EyeIcon = named('eye');
export const EyeOffIcon = named('eyeOff');
export const HeartFilledIcon = named('heartFilled');
export const HeartOutlineIcon = named('heart');
export const HorizontalRuleIcon = named('minus');
export const InfoIcon = named('info');
export const ItalicIcon = named('italic');
export const MinusIcon = named('minus');
export const PlusIcon = named('plus');
export const UnderlineIcon = named('underline');
export const XIcon = named('x');

/* The rest of the set. */
export const ArrowDownIcon = named('arrowDown');
export const ArrowLeftIcon = named('arrowLeft');
export const ArrowRightIcon = named('arrowRight');
export const ArrowUpIcon = named('arrowUp');
export const ArrowUpRightIcon = named('arrowUpRight');
export const BellIcon = named('bell');
export const CalendarIcon = named('calendar');
export const ChartIcon = named('chart');
export const ChatIcon = named('chat');
export const ClockIcon = named('clock');
export const CopyIcon = named('copy');
export const DownloadIcon = named('download');
export const FileIcon = named('file');
export const FilterIcon = named('filter');
export const FolderIcon = named('folder');
export const GridIcon = named('grid');
export const HomeIcon = named('home');
export const LockIcon = named('lock');
export const MailIcon = named('mail');
export const MenuIcon = named('menu');
export const MoreIcon = named('more');
export const MoreVerticalIcon = named('moreVertical');
export const PanelIcon = named('panel');
export const PencilIcon = named('pencil');
export const SearchIcon = named('search');
export const SlidersIcon = named('sliders');
export const StarIcon = named('star');
export const TrashIcon = named('trash');
export const UploadIcon = named('upload');
export const UserIcon = named('user');
export const WarningIcon = named('warning');

/*
 * Not an icon: the pointer you see while you drag a number field's label. It is a picture of a
 * cursor, with a white edge so that it shows on anything, so it isn't drawn or mixed like the rest.
 * From the Base UI v1.10.0 docs examples (MIT, see LICENSE-base-ui).
 */
export function CursorGrowIcon(props: React.ComponentProps<'svg'>) {
  return (
    <svg
      width="26"
      height="14"
      viewBox="0 0 24 14"
      fill="black"
      stroke="white"
      {...props}
      style={{ display: 'block', ...props.style }}
    >
      <path d="M19.5 5.5L6.49737 5.51844V2L1 6.9999L6.5 12L6.49737 8.5L19.5 8.5V12L25 6.9999L19.5 2V5.5Z" />
    </svg>
  );
}
