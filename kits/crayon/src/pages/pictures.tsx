import * as React from 'react';
import { Button } from '@kit/button';
import { Picture, type Art } from '@kit/picture';
import { crocodile } from './art/crocodile';
import { manyFish } from './art/fish';
import { giraffe } from './art/giraffe';
import s from './pictures.module.css';

interface Scene {
  /** Sets the colours and the move of the letters, in the CSS. */
  name: 'open' | 'gather' | 'grow';
  headline: string;
  art: Art;
  /** The outline of the button, cut to look like something in the picture. */
  button: string;
}

const scenes: Scene[] = [
  {
    name: 'open',
    headline: 'Open wide.',
    art: crocodile,
    // The tongue.
    button:
      'M14 10C50 3 140 9 188 7C222 6 236 24 234 41C232 62 214 74 184 73C130 71 60 78 16 70C6 68 5 14 14 10Z',
  },
  {
    name: 'gather',
    headline: 'Stick together.',
    art: manyFish,
    // One of the fish.
    button:
      'M4 41C24 10 70 3 116 5C152 7 178 20 196 30C208 20 222 10 237 7C229 28 230 52 239 74C222 70 208 61 196 52C176 64 148 76 112 76C66 77 24 70 4 41Z',
  },
  {
    name: 'grow',
    headline: 'Reach higher.',
    art: giraffe,
    // A leaf.
    button: 'M3 46C30 14 84 2 132 5C178 8 214 26 238 38C212 62 172 78 122 77C74 76 26 70 3 46Z',
  },
];

function Letters({ text }: { text: string }) {
  let count = 0;
  return text.split(' ').map((word) => (
    <span key={word} className={s.Word}>
      {[...word].map((letter) => {
        const index = count++;
        return (
          <span
            key={index}
            className={s.Letter}
            style={{ '--index': index } as React.CSSProperties}
          >
            {letter}
          </span>
        );
      })}
    </span>
  ));
}

/** One page at a time: a line, and a picture that acts it out. */
export default function Pictures() {
  const [index, setIndex] = React.useState(0);
  const [readyIndex, setReadyIndex] = React.useState<number>();
  const scene = scenes[index % scenes.length];

  return (
    <main className={s.Page} data-scene={scene.name} data-ready={readyIndex === index || undefined}>
      <p className={s.Logo}>Crayon</p>
      <div key={index} className={s.Text}>
        <h1 className={s.Headline}>
          <span className={s.Spoken}>{scene.headline}</span>
          <span aria-hidden="true">
            <Letters text={scene.headline} />
          </span>
        </h1>
        <p className={s.Line}>A design kit made of cut paper and crayon.</p>
      </div>
      <Button className={s.Next} onClick={() => setIndex(index + 1)}>
        <svg className={s.Shape} viewBox="0 0 242 82" aria-hidden="true">
          <path className={s.Under} d={scene.button} />
          <path className={s.Top} d={scene.button} />
        </svg>
        <span className={s.Label}>Next picture</span>
      </Button>
      <div className={s.Stage}>
        <Picture
          art={scene.art}
          next={scenes[(index + 1) % scenes.length].art}
          onReady={() => setReadyIndex(index)}
        />
      </div>
    </main>
  );
}
