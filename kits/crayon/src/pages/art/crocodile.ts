import { cut, random, smooth, ticks, type Art, type Joint, type Piece } from '@kit/picture';

const green = '#199D48';
const forest = '#116048';
const violet = '#8284C4';
const red = '#D53927';
const marigold = '#F0A81C';
const light = '#F2F2E5';
const dark = '#460205';

const next = random(4);

/** Everything opens around this point, at the back of the mouth. */
const hinge = [800, 640] as const;

const upper: Joint = {
  at: hinge,
  pose: ({ swing, sway, cursor, attention }) => ({
    // Opens a little wider as the cursor comes closer.
    turn:
      27 * swing() +
      sway(4.6) * 1.2 +
      attention * 5 * Math.max(0, 1 - Math.hypot(cursor[0] - 330, cursor[1] - 560) / 700),
  }),
};
const lower: Joint = {
  at: hinge,
  pose: ({ swing, sway }) => ({ turn: -9 * swing(0.05) - sway(4.6) * 0.8 }),
};
const mouth: Joint = {
  at: hinge,
  pose: ({ swing, sway }) => ({ turn: 9 * swing() + sway(4.6) * 0.3 }),
};

// Points below are measured from the hinge, with the mouth shut.
const upperJaw: Piece = {
  on: upper,
  drawing: {
    shape: smooth([
      [-735, -50],
      [-752, -98],
      [-722, -146],
      [-660, -172],
      [-590, -150],
      [-470, -128],
      [-350, -140],
      [-262, -172],
      [-205, -250],
      [-120, -292],
      [-30, -276],
      [40, -205],
      [170, -190],
      [215, -70],
      [150, 45],
      [10, 62],
      [-100, 0],
      [-260, -16],
      [-400, -12],
      [-600, -20],
    ]),
    color: green,
    under: forest,
    slip: [9, -11],
    ticks: [
      ...ticks({
        along: [
          [-690, -100],
          [-560, -92],
          [-380, -82],
          [-200, -110],
          [-40, -120],
          [120, -90],
        ],
        count: 60,
        spread: [34, 74],
        colors: [forest, forest, marigold],
        length: [18, 46],
        seed: 11,
      }),
    ],
    dots: [
      { at: [-676, -132], radius: 13, color: dark },
      { at: [-628, -126], radius: 9, color: dark },
    ],
  },
};

const lowerJaw: Piece = {
  on: lower,
  drawing: {
    shape: smooth([
      [-690, 24],
      [-712, 62],
      [-670, 110],
      [-520, 140],
      [-320, 172],
      [-160, 228],
      [0, 300],
      [180, 300],
      [190, 60],
      [60, -14],
      [-120, 20],
      [-300, 28],
      [-500, 18],
    ]),
    color: green,
    under: forest,
    slip: [-8, 12],
    ticks: ticks({
      along: [
        [-660, 66],
        [-480, 84],
        [-280, 108],
        [-120, 140],
        [60, 190],
      ],
      count: 46,
      spread: [24, 74],
      colors: [forest, forest, marigold],
      length: [18, 44],
      seed: 5,
    }),
  },
};

const body: Piece = {
  drawing: {
    shape: smooth([
      [770, 520],
      [850, 420],
      [990, 372],
      [1130, 372],
      [1300, 360],
      [1400, 700],
      [1300, 1200],
      [760, 1200],
      [600, 1130],
      [640, 960],
      [700, 780],
    ]),
    color: green,
    under: forest,
    slip: [-11, -9],
    ticks: ticks({
      along: [
        [800, 620],
        [840, 800],
        [800, 1000],
      ],
      count: 26,
      spread: [50, 110],
      colors: [forest, marigold],
      seed: 8,
    }),
  },
};

const scales: Piece[] = [];
for (let row = 0; row < 11; row++) {
  for (let column = 0; column < 5; column++) {
    const x = 1010 - column * 66 + (row % 2) * 33 + (next() - 0.5) * 8;
    const y = 470 + row * 52 + (next() - 0.5) * 8;
    if (x > 1040 || x < 850 - Math.max(0, row - 4) * 34) continue;
    const width = 27 + next() * 5;
    scales.push({
      on: {
        at: [x, y],
        pose: ({ swing, sway }) => ({
          scale: Math.max(0, swing(0.1 + (10 - row) * 0.05 + column * 0.03)),
          turn: sway(3.8, row / 11) * 4,
        }),
      },
      drawing: {
        shape: smooth([
          [-width, -14],
          [0, -20],
          [width, -12],
          [width * 0.72, 18],
          [2, 32],
          [-width * 0.75, 16],
        ]),
        color: [forest, violet, forest, marigold, forest, violet][Math.floor(next() * 6)],
        under: dark,
        slip: [-4, 6],
        rough: 8,
      },
    });
  }
}

/** More scales on the cheek, where the two jaws meet. */
const cheek: Piece[] = [];
for (let row = 0; row < 4; row++) {
  for (let column = 0; column < 4; column++) {
    const x = 176 - column * 58 + (row % 2) * 29 + (next() - 0.5) * 8;
    const y = -112 + row * 42 + (next() - 0.5) * 6;
    if (x > 200 || Math.hypot(x + 128, y + 206) < 90) continue;
    const width = 21 + next() * 4;
    cheek.push({
      on: {
        at: [x, y],
        on: upper,
        pose: ({ swing }) => ({ scale: Math.max(0, swing(0.35 + column * 0.06 + row * 0.03)) }),
      },
      drawing: {
        shape: smooth([
          [-width, -11],
          [0, -15],
          [width, -10],
          [width * 0.72, 14],
          [2, 25],
          [-width * 0.75, 13],
        ]),
        color: [forest, marigold, forest, violet, forest][Math.floor(next() * 5)],
        under: dark,
        slip: [-3, 5],
        rough: 7,
      },
    });
  }
}

/** The ridge: over the brow with the jaw, then along the neck. */
const ridge: Piece[] = [
  [-430, -128, 38],
  [-368, -132, 44],
  [-306, -148, 50],
].map(([x, y, size], index) => ({
  on: {
    at: [x, y] as const,
    on: upper,
    pose: ({ swing }) => ({ scale: Math.max(0, swing(0.3 + index * 0.07)) }),
  } satisfies Joint,
  drawing: spike(size, index),
}));
const backRidge: Piece[] = [
  [890, 408, 62],
  [965, 388, 70],
  [1045, 380, 74],
].map(([x, y, size], index) => ({
  on: {
    at: [x, y] as const,
    pose: ({ swing, sway }) => ({
      scale: Math.max(0, swing(0.5 + index * 0.07)),
      turn: sway(4.6, index / 6) * 3,
    }),
  } satisfies Joint,
  drawing: spike(size, index + 3),
}));

function spike(size: number, index: number) {
  return {
    shape: cut([
      [-size * 0.6, 22],
      [-size * 0.15, -size],
      [size * 0.12, -size * 0.92],
      [size * 0.62, 20],
    ]),
    color: index % 2 ? red : violet,
    under: dark,
    slip: [8, 5] as const,
    rough: 8,
    ticks: ticks({
      along: [
        [0, -size * 0.6],
        [0, 10],
      ],
      count: 5,
      spread: [4, size * 0.3],
      colors: [light, dark],
      length: [10, 20],
      width: 4,
      seed: index + 20,
    }),
  };
}

function tooth(on: Joint, x: number, y: number, size: number, down: boolean, index: number): Piece {
  const tip = down ? size : -size;
  const base = down ? -20 : 20;
  const lean = (next() - 0.5) * 16;
  return {
    on: {
      at: [x, y],
      on,
      pose: ({ swing }) => ({
        scale: [1, Math.max(0, swing(0.18 + index * 0.055))],
      }),
    },
    drawing: {
      shape: cut([
        [-size * 0.36, base],
        [lean - 5, tip],
        [lean + 6, tip * 0.97],
        [size * 0.38, base],
      ]),
      color: light,
      under: violet,
      slip: [8, down ? 5 : -4],
      rough: 8,
      ticks: ticks({
        along: [
          [0, 0],
          [lean, tip * 0.7],
        ],
        count: 4,
        spread: [size * 0.18, 2],
        colors: [marigold, violet],
        length: [9, 20],
        width: 3.5,
        seed: index + 50,
      }),
    },
  };
}
const upperTeeth = [78, 92, 74, 84, 70, 78, 62, 66, 52, 44].map((size, index) =>
  tooth(upper, -690 + index * 59, -14, size, true, index),
);
const lowerTeeth = [70, 82, 66, 76, 62, 68, 54, 48].map((size, index) =>
  tooth(lower, -646 + index * 62, 26, size, false, index + 1),
);

const palate: Piece = {
  on: mouth,
  drawing: {
    shape: smooth([
      [30, -60],
      [-160, -112],
      [-352, -150],
      [-398, -96],
      [-352, 0],
      [-392, 84],
      [-340, 132],
      [-160, 96],
      [30, 60],
    ]),
    color: red,
    under: dark,
    slip: [10, 8],
    ticks: ticks({
      along: [
        [-350, 0],
        [-150, 0],
        [0, 0],
      ],
      count: 30,
      spread: [110, 30],
      colors: [dark, marigold],
      length: [16, 40],
      seed: 31,
    }),
  },
};
const throat: Piece = {
  on: mouth,
  drawing: {
    shape: smooth([
      [20, -44],
      [-110, -66],
      [-196, -46],
      [-214, 6],
      [-190, 54],
      [-100, 62],
      [20, 40],
    ]),
    color: dark,
    rough: 13,
  },
};
const tongueJoint: Joint = {
  at: [-90, 34],
  on: lower,
  pose: ({ swing, sway }) => ({
    scale: [0.5 + 0.5 * swing(0.25), 1],
    turn: 6 * (1 - swing(0.25)) + 7 + sway(2.6) * 2.4,
  }),
};
const tongue: Piece = {
  on: tongueJoint,
  drawing: {
    shape: smooth([
      [40, -34],
      [-150, -34],
      [-310, -52],
      [-410, -40],
      [-428, 0],
      [-370, 34],
      [-180, 40],
      [40, 40],
    ]),
    color: violet,
    under: dark,
    slip: [6, -9],
    ticks: ticks({
      along: [
        [-390, -10],
        [-220, -8],
        [0, 0],
      ],
      count: 20,
      spread: [16, 26],
      colors: [light, red],
      length: [14, 36],
      seed: 14,
    }),
  },
};

const eye: Joint = {
  at: [-128, -206],
  on: upper,
  pose: ({ blink }) => ({ scale: [1, blink()] }),
};
const pupil: Joint = {
  at: [0, 0],
  on: eye,
  // The head is tipped back, so the eye looks along its own axes.
  pose: ({ cursor, attention, sway }) => {
    const angle = Math.atan2(cursor[1] - 390, cursor[0] - 800) - (27 * Math.PI) / 180;
    return {
      x: -8 * (1 - attention) + Math.cos(angle) * 17 * attention + sway(5.2) * 3,
      y: 6 * (1 - attention) + Math.sin(angle) * 17 * attention,
    };
  },
};

/** A small bird that cleans the teeth. */
const birdJoint: Joint = {
  at: [-300, -46],
  on: tongueJoint,
  pose: ({ swing, arrive, sway }) => ({
    // Drops out from behind the upper jaw, and stays hidden until then.
    scale: Math.min(1, arrive(0.55) * 5),
    y: -240 * (1 - arrive(0.55)),
    x: 130 * (1 - arrive(0.55)),
    turn: -2 + 14 * (1 - swing(0.6)) + Math.max(0, sway(1.7)) * 9,
  }),
};
const bird: Piece[] = [
  {
    on: birdJoint,
    drawing: {
      shape: cut([
        [-12, -14],
        [-5, -14],
        [-7, 26],
        [-22, 28],
        [-22, 22],
        [-13, 20],
      ]),
      color: dark,
      rough: 4,
    },
  },
  {
    on: birdJoint,
    drawing: {
      shape: cut([
        [12, -14],
        [19, -14],
        [17, 24],
        [3, 27],
        [2, 21],
        [11, 18],
      ]),
      color: dark,
      rough: 4,
    },
  },
  {
    on: birdJoint,
    drawing: {
      shape: cut([
        [-52, -92],
        [-98, -76],
        [-54, -68],
      ]),
      color: red,
      under: dark,
      slip: [2, 5],
      rough: 4,
    },
  },
  {
    on: birdJoint,
    drawing: {
      shape: smooth([
        [-60, -84],
        [-42, -112],
        [-10, -108],
        [10, -80],
        [48, -66],
        [104, -74],
        [84, -34],
        [34, -6],
        [-22, -8],
        [-48, -40],
      ]),
      color: light,
      under: violet,
      slip: [8, 6],
      rough: 8,
      ticks: ticks({
        along: [
          [-30, -60],
          [20, -40],
          [70, -56],
        ],
        count: 10,
        spread: [20, 8],
        colors: [marigold, violet],
        length: [10, 22],
        width: 4,
        seed: 71,
      }),
      dots: [{ at: [-34, -84], radius: 8, color: dark }],
    },
  },
  {
    on: {
      at: [2, -56],
      on: birdJoint,
      pose: ({ arrive, sway }) => ({ turn: -70 * (1 - arrive(0.6)) + sway(0.9) * 5 }),
    },
    drawing: {
      shape: smooth([
        [-14, -10],
        [24, -14],
        [78, -2],
        [44, 20],
        [4, 24],
      ]),
      color: violet,
      under: dark,
      slip: [3, 6],
      rough: 8,
    },
  },
];

export const crocodile: Art = {
  label: 'A crocodile with its mouth wide open. A small bird stands on its tongue.',
  view: [30, 110, 850, 860],
  edge: 1000,
  pieces: [
    ...backRidge,
    body,
    ...scales,
    palate,
    throat,
    tongue,
    ...lowerTeeth,
    lowerJaw,
    ...bird,
    ...upperTeeth,
    ...ridge,
    upperJaw,
    ...cheek,
    { on: eye, drawing: { dots: [{ at: [0, 0], radius: 48, color: light }] } },
    { on: pupil, drawing: { dots: [{ at: [0, 0], radius: 23, color: dark }] } },
  ],
};
