import {
  random,
  smooth,
  ticks,
  type Art,
  type Drawing,
  type Joint,
  type Piece,
} from '@kit/picture';

const red = '#D53927';
const orange = '#F06004';
const marigold = '#F0A81C';
const straw = '#EBCD70';
const light = '#F2F2E5';
const dark = '#253B53';

const next = random(12);

/** One small fish, facing left, about 150 long. */
function fish(color: string, under: string, marks: string[], seed: number): Drawing {
  const wonk = () => (next() - 0.5) * 8;
  return {
    shape: smooth([
      [-78, 2 + wonk()],
      [-44, -30 + wonk()],
      [6, -34 + wonk()],
      [42, -10],
      [80, -36 + wonk()],
      [68, 2 + wonk()],
      [82, 36 + wonk()],
      [42, 13],
      [6, 34 + wonk()],
      [-44, 30 + wonk()],
    ]),
    color,
    under,
    slip: [6, 9],
    rough: 8,
    ticks: [-14, 8, 28].flatMap((x, index) =>
      ticks({
        along: [
          [x + 4, -20 + index * 4],
          [x - 4, 0],
          [x + 4, 18 - index * 4],
        ],
        count: 3,
        spread: [4, 4],
        colors: marks,
        length: [8, 17],
        width: 4,
        seed: seed + index,
      }),
    ),
    dots: [
      { at: [-48, -7], radius: 9, color: light },
      { at: [-50, -6], radius: 4.5, color: dark },
    ],
  };
}

const colors = [
  () => fish(red, dark, [marigold, straw], 1),
  () => fish(red, straw, [dark, marigold], 5),
  () => fish(orange, dark, [straw, red], 9),
  () => fish(orange, straw, [red, dark], 13),
  () => fish(marigold, red, [orange, light], 17),
  () => fish(marigold, dark, [red, orange], 21),
  () => fish(straw, red, [orange, dark], 25),
  () => fish(straw, orange, [red, orange], 29),
].map((draw) => draw());

const middle = 510;
const eyeAt = [285, 420] as const;

/** Half the height of the big fish at `x`. Its tail runs off the page. */
function halfHeight(x: number) {
  if (x < 90) return 0;
  if (x < 860) return Math.max(64, 345 * Math.sin(Math.PI * ((x - 70) / 880) ** 0.78) ** 0.95);
  return 64 + (x - 860) * 1.25;
}

const places: { x: number; y: number; turn: number }[] = [];
for (let row = -6; row <= 6; row++) {
  for (let column = 0; column < 14; column++) {
    const x = 120 + column * 84 + (row % 2 ? 42 : 0) + (next() - 0.5) * 16;
    const y = middle + row * 55 + (next() - 0.5) * 12;
    const height = halfHeight(x);
    const level = (y - middle) / Math.max(1, height);
    if (height === 0 || Math.abs(level) > 0.95) continue;
    // Fish near the edge follow the outline.
    const slope = (halfHeight(x + 20) - halfHeight(x - 20)) / 40;
    places.push({ x, y, turn: Math.atan(slope * level) * 40 + (next() - 0.5) * 9 });
  }
}
// The fin on top and the one below.
for (const [x, y, turn] of [
  [486, 170, 30],
  [560, 146, 26],
  [640, 158, 20],
  [712, 196, 16],
  [540, 848, -34],
  [616, 852, -24],
]) {
  places.push({ x, y, turn });
}

/** Pushes a fish away from the cursor, and lets it swim back. It never leaves the view. */
function dodge(
  x: number,
  y: number,
  [cursorX, cursorY]: readonly [number, number],
  attention: number,
) {
  const distance = Math.hypot(x - cursorX, y - cursorY) || 1;
  const push = attention * 95 * Math.max(0, 1 - distance / 230) ** 2;
  return [
    Math.max(112 - x, ((x - cursorX) / distance) * push),
    Math.max(130 - y, ((y - cursorY) / distance) * push),
  ];
}

// Left to right, so that each head covers the tail in front of it.
const school: Piece[] = places
  .sort((a, b) => a.x - b.x)
  .map(({ x, y, turn }) => {
    const phase = next();
    // Every fish starts to its right, spread over the picture and past the edge of the page.
    const from = [120 + next() * 760, (next() - 0.5) * 900] as const;
    const start = [Math.max(x + from[0], 260), Math.min(890, Math.max(150, y + from[1]))];
    const delay = Math.floor((x - 90) / 90) * 0.055 + next() * 0.05;
    // Colour follows the back: red on top, yellow on the belly.
    const level = Math.min(0.999, Math.max(0, (y - middle + 300) / 600 + (next() - 0.5) * 0.42));
    const drawing = colors[Math.floor(level * colors.length)];
    const joint: Joint = {
      at: [x, y],
      pose: ({ arrive, sway, cursor, attention }) => {
        const left = 1 - arrive(delay);
        const [awayX, awayY] = dodge(x, y, cursor, attention * (1 - left));
        return {
          x: (start[0] - x) * left + sway(3.4, phase) * 5 + awayX,
          // The whole school bends in one slow wave, more towards the tail.
          y: (start[1] - y) * left + sway(3.8, -x / 900) * (4 + x / 70) + awayY,
          turn:
            turn * (1 - left) + (start[1] - y) * left * 0.12 + sway(2.1, phase) * 3 + awayY * 0.25,
        };
      },
    };
    return { drawing, on: joint };
  });

const eye: Joint = {
  at: eyeAt,
  pose: ({ swing, sway, blink }) => {
    const size = Math.max(0, swing(0.55));
    return { y: sway(3.8, -eyeAt[0] / 900) * 8, scale: [size, size * blink(0.4)] };
  },
};
const pupil: Joint = {
  at: [0, 0],
  on: eye,
  pose: ({ cursor, attention, sway }) => {
    const angle = Math.atan2(cursor[1] - eyeAt[1], cursor[0] - eyeAt[0]);
    return {
      x: -14 * (1 - attention) + Math.cos(angle) * 22 * attention + sway(5) * 3,
      y: Math.sin(angle) * 22 * attention,
    };
  },
};

export const manyFish: Art = {
  label: 'Dozens of small fish that swim together in the shape of one big fish.',
  view: [14, 34, 886, 926],
  edge: 1000,
  pieces: [
    ...school,
    { on: eye, drawing: { dots: [{ at: [0, 0], radius: 66, color: light }] } },
    { on: pupil, drawing: { dots: [{ at: [0, 0], radius: 33, color: dark }] } },
  ],
};
