import {
  cut,
  random,
  smooth,
  ticks,
  type Art,
  type Drawing,
  type Joint,
  type Piece,
  type Point,
} from '@kit/picture';

const straw = '#EBCD70';
const marigold = '#F0A81C';
const red = '#D53927';
const green = '#199D48';
const light = '#F2F2E5';
const dark = '#460205';

const next = random(21);

/** A spot: five or six uneven sides, never two alike. */
function spot(x: number, y: number, size: number): Point[] {
  const sides = 5 + Math.floor(next() * 2);
  const start = next() * Math.PI;
  return Array.from({ length: sides }, (_, side) => {
    const angle = start + (side / sides) * Math.PI * 2;
    const radius = size * (0.8 + next() * 0.4);
    return [x + Math.cos(angle) * radius, y + Math.sin(angle) * radius * 1.12] as const;
  });
}

function spotPiece(
  on: Joint,
  x: number,
  y: number,
  size: number,
  delay: number,
  index: number,
): Piece {
  return {
    on: { at: [x, y], on, pose: ({ swing }) => ({ scale: Math.max(0, swing(delay)) }) },
    drawing: {
      shape: cut(spot(0, 0, size)),
      color: red,
      under: marigold,
      slip: [-6, 6],
      rough: 8,
      ticks: ticks({
        along: [
          [0, -size * 0.5],
          [0, size * 0.4],
        ],
        count: 5,
        spread: [size * 0.5, size * 0.5],
        colors: [dark, marigold],
        length: [9, 22],
        width: 4,
        seed: 40 + index,
      }),
    },
  };
}

const LINKS = 6;
const STEP = 116;
const neck: Piece[] = [];

/** The neck is a chain. Each link slides out of the one below it. */
let link: Joint = { at: [690, 1010] };
for (let index = 0; index < LINKS; index++) {
  const below = link;
  link = {
    at: index === 0 ? [690, 1010] : [0, 0],
    on: index === 0 ? undefined : below,
    pose: ({ arrive, sway, cursor, attention }) => ({
      y: index === 0 ? 120 * (1 - arrive()) : -STEP * arrive(index * 0.08),
      turn:
        [-1, -4, -4, -3, -1, 1][index] +
        sway(5.4, -index / 14) * 1.1 +
        ((cursor[0] - 500) / 500) * 1.3 * attention,
    }),
  };
  const bottom = 122 - index * 11;
  const top = 111 - index * 11;
  const joint = link;

  // The mane goes on first, so the neck covers its roots.
  neck.push({
    on: joint,
    drawing: {
      shape: cut([
        [top - 14, -128],
        [top + 20, -126],
        [top + 14, -100],
        [top + 30, -92],
        [top + 18, -66],
        [top + 34, -56],
        [top + 20, -30],
        [top + 36, -18],
        [top + 22, 8],
        [top + 8, 20],
        [top - 14, 16],
      ]),
      color: dark,
      under: red,
      slip: [7, 5],
      rough: 8,
    },
  });
  neck.push({
    on: joint,
    drawing: {
      shape: smooth([
        [-top, -118],
        [-top * 0.4, -138],
        [top * 0.5, -134],
        [top, -116],
        [(top + bottom) / 2 + 3, -40],
        [bottom, 34],
        [0, 52],
        [-bottom, 38],
        [-(top + bottom) / 2 + 4, -44],
      ]),
      color: straw,
      under: marigold,
      slip: [-11, 8],
      ticks: ticks({
        along: [
          [0, -108],
          [0, 20],
        ],
        count: 13,
        spread: [top * 0.82, bottom * 0.82],
        colors: [marigold, marigold, red],
        seed: 60 + index,
      }),
    },
  });
  const size = 40 - index * 3.6;
  neck.push(
    spotPiece(joint, -bottom * 0.5, -30 + (next() - 0.5) * 20, size, 0.3 + index * 0.09, index * 3),
    spotPiece(
      joint,
      bottom * 0.42,
      -62 + (next() - 0.5) * 18,
      size * 0.95,
      0.34 + index * 0.09,
      index * 3 + 1,
    ),
    spotPiece(
      joint,
      -bottom * 0.08,
      -96 + (next() - 0.5) * 10,
      size * 0.62,
      0.38 + index * 0.09,
      index * 3 + 2,
    ),
  );
}

const headTurn: Joint = {
  at: [-6, -112],
  on: link,
  pose: ({ arrive, swing, sway, cursor, attention }) => ({
    y: 40 * (1 - arrive(0.4)),
    turn:
      21 + 34 * (1 - swing(0.35)) + sway(4.2) * 2.4 + ((cursor[1] - 400) / 500) * -7 * attention,
  }),
};
const ear = (turn: number, at: Point, phase: number): Joint => ({
  at,
  on: headTurn,
  pose: ({ swing, sway }) => ({
    turn: turn + 60 * (1 - swing(0.6)) + Math.max(0, sway(2.3, phase)) * 14,
  }),
});
const earDrawing = (seed: number): Drawing => ({
  shape: smooth([
    [-6, 10],
    [20, -24],
    [64, -34],
    [104, -16],
    [70, 14],
    [24, 24],
  ]),
  color: straw,
  under: marigold,
  slip: [4, 9],
  rough: 8,
  ticks: ticks({
    along: [
      [16, -4],
      [84, -14],
    ],
    count: 7,
    spread: [9, 5],
    colors: [red, red, marigold],
    length: [12, 26],
    width: 4,
    seed,
  }),
});
const horn = (at: Point, turn: number, delay: number): Piece => ({
  on: { at, on: headTurn, pose: ({ swing }) => ({ turn, scale: [1, Math.max(0, swing(delay))] }) },
  drawing: {
    shape: cut([
      [-13, 14],
      [-10, -66],
      [11, -68],
      [14, 14],
    ]),
    color: straw,
    under: marigold,
    slip: [6, 4],
    rough: 8,
    dots: [{ at: [0, -74], radius: 20, color: dark }],
  },
});
const eye: Joint = {
  at: [-66, -46],
  on: headTurn,
  pose: ({ blink }) => ({ scale: [1, blink(0.2)] }),
};
const pupil: Joint = {
  at: [0, 0],
  on: eye,
  pose: ({ cursor, attention }) => {
    const angle = Math.atan2(cursor[1] - 280, cursor[0] - 440);
    return {
      x: -5 * (1 - attention) + Math.cos(angle) * 10 * attention,
      y: -6 * (1 - attention) + Math.sin(angle) * 10 * attention,
    };
  },
};
const head: Piece[] = [
  { on: ear(-14, [48, -60], 0.4), drawing: earDrawing(81) },
  horn([20, -96], 14, 0.65),
  horn([-34, -100], 2, 0.72),
  {
    on: headTurn,
    drawing: {
      shape: smooth([
        [62, 62],
        [78, -20],
        [48, -92],
        [-24, -116],
        [-96, -92],
        [-168, -56],
        [-238, -40],
        [-268, 2],
        [-246, 46],
        [-170, 56],
        [-92, 62],
        [-20, 96],
      ]),
      color: straw,
      under: marigold,
      slip: [-6, 12],
      ticks: ticks({
        along: [
          [-190, -10],
          [-90, 6],
          [30, 0],
        ],
        count: 20,
        spread: [26, 58],
        colors: [marigold, marigold, red],
        seed: 90,
      }),
    },
  },
  {
    on: headTurn,
    drawing: {
      shape: smooth([
        [-196, -44],
        [-238, -42],
        [-272, 0],
        [-250, 48],
        [-186, 58],
        [-170, 6],
      ]),
      color: light,
      under: red,
      slip: [8, 5],
      rough: 8,
      ticks: ticks({
        along: [
          [-232, 26],
          [-190, 32],
        ],
        count: 5,
        spread: [8, 8],
        colors: [marigold],
        length: [10, 20],
        width: 4,
        seed: 91,
      }).concat({ path: 'M-262 16C-248 34 -222 38 -196 30', color: dark, width: 6 }),
      dots: [
        { at: [-236, -12], radius: 7, color: dark },
        { at: [-212, -20], radius: 6, color: dark },
      ],
    },
  },
  { on: eye, drawing: { dots: [{ at: [0, 0], radius: 28, color: light }] } },
  { on: pupil, drawing: { dots: [{ at: [0, 0], radius: 15, color: dark }] } },
  { on: ear(18, [56, -36], 0), drawing: earDrawing(82) },
];

const back: Piece[] = [
  {
    drawing: {
      shape: smooth([
        [540, 1100],
        [580, 910],
        [690, 830],
        [840, 800],
        [1000, 812],
        [1180, 840],
        [1300, 1100],
      ]),
      color: straw,
      under: marigold,
      slip: [-10, -10],
      ticks: ticks({
        along: [
          [620, 890],
          [800, 850],
          [1000, 860],
        ],
        count: 26,
        spread: [22, 40],
        colors: [marigold, red],
        seed: 95,
      }),
    },
  },
  ...(
    [
      [850, 868, 34],
      [936, 850, 30],
      [660, 888, 24],
      [990, 885, 30],
    ] as const
  ).map(([x, y, size], index) =>
    spotPiece({ at: [0, 0] }, x, y, size, 0.15 + index * 0.07, 30 + index),
  ),
];

/* The branch it reaches for. It grows in from the right. */
const branch: Joint = {
  at: [1060, 84],
  pose: ({ arrive, sway }) => ({
    x: 420 * (1 - arrive(0.1)),
    turn: sway(6) * 1.1 + 5 * (1 - arrive(0.1)),
  }),
};
const leafShapes = [0, 1, 2].map((seed): Drawing => ({
  shape: smooth([
    [-2, 0],
    [-32 - seed * 3, 40],
    [-24, 92],
    [4 + seed * 3, 132],
    [30, 86],
    [30 + seed * 2, 34],
  ]),
  color: green,
  under: [straw, dark, straw][seed],
  slip: [seed === 1 ? 8 : -8, 6],
  rough: 8,
  ticks: ticks({
    along: [
      [0, 16],
      [3, 104],
    ],
    count: 10,
    spread: [16, 6],
    colors: [[dark, straw], [straw], [light, dark]][seed],
    length: [10, 26],
    width: 4,
    seed: 100 + seed,
  }),
}));
const leaves: Piece[] = (
  [
    [-60, 10, -18],
    [-120, 14, 20],
    [-190, 22, -10],
    [-150, -2, 122],
    [-262, 26, 26],
    [-330, 34, -14],
    [-290, 10, 118],
    [-404, 40, 14],
    [-470, 46, -24],
    [-520, 48, 34],
    [-556, 44, 74],
  ] as const
).map(([x, y, turn], index) => ({
  drawing: leafShapes[index % 3],
  on: {
    at: [x, y] as const,
    on: branch,
    pose: ({ swing, sway, cursor, attention }) => {
      const near = Math.max(0, 1 - Math.hypot(1060 + x - cursor[0], 110 + y - cursor[1]) / 260);
      return {
        scale: 0.94 * Math.max(0, swing(0.35 + index * 0.06)),
        turn:
          turn +
          50 * (1 - swing(0.35 + index * 0.06)) +
          sway(3.1, index / 5) * 5 +
          near * attention * 22,
      };
    },
  } satisfies Joint,
}));
const twig: Piece = {
  on: branch,
  drawing: {
    shape: smooth([
      [140, -34],
      [-60, -12],
      [-240, 6],
      [-420, 26],
      [-566, 40],
      [-566, 50],
      [-420, 46],
      [-240, 32],
      [-60, 20],
      [140, 14],
    ]),
    color: dark,
    under: red,
    slip: [-6, 8],
    rough: 8,
  },
};

export const giraffe: Art = {
  label: 'A giraffe that stretches its long neck up to a leafy branch.',
  view: [290, -24, 650, 880],
  edge: 1000,
  pieces: [twig, ...leaves, ...neck, ...back, ...head],
};
