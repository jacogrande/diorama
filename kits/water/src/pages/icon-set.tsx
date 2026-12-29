import * as React from 'react';
import { Button } from '@kit/button';
import { Icon, iconNames, type IconName } from '@kit/icons';
import { Slider } from '@kit/slider';
import m from './motion.module.css';
import s from './icon-set.module.css';

/** Each button here swaps between two icons, and says what it will do next. */
const pairs: { icons: [IconName, IconName]; labels: [string, string] }[] = [
  { icons: ['eye', 'eyeOff'], labels: ['Hide fares', 'Show fares'] },
  { icons: ['plus', 'minus'], labels: ['Add a stop', 'Remove the stop'] },
  { icons: ['menu', 'x'], labels: ['Open the menu', 'Close the menu'] },
  { icons: ['heart', 'heartFilled'], labels: ['Save this route', 'Saved'] },
  { icons: ['chevronDown', 'chevronUp'], labels: ['Latest first', 'Earliest first'] },
  { icons: ['download', 'check'], labels: ['Download the timetable', 'Downloaded'] },
];

function Swap({ icons, labels }: (typeof pairs)[number]) {
  const [on, setOn] = React.useState(false);
  return (
    <Button data-tone="quiet" onClick={() => setOn((now) => !now)}>
      <Icon name={icons[on ? 1 : 0]} />
      {labels[on ? 1 : 0]}
    </Button>
  );
}

const rules = [
  { name: 'Square', value: '16 units' },
  { name: 'Line', value: '1.25 units' },
  { name: 'Ends and joins', value: 'Round' },
  { name: 'A bend in a line', value: '1.25 units' },
  { name: 'The corner of a box', value: '2.5 units' },
];

const hand: IconName[] = ['check', 'search', 'calendar', 'trash', 'bold'];

export default function IconSet() {
  const [round, setRound] = React.useState(0);
  const [specimen, setSpecimen] = React.useState(0);
  const [drawn, setDrawn] = React.useState(0.6);

  return (
    <main className={m.Page}>
      <h1 className={m.Title}>Icons made of lines</h1>
      <p className={m.Lead}>
        Each icon is a few strokes with round ends, and nothing is filled in. So an icon can draw
        itself, and any one can turn into any other.
      </p>

      <div className={s.Bar}>
        <Button data-tone="quiet" onClick={() => setRound((now) => now + 1)}>
          Draw them again
        </Button>
        <span>{iconNames.length} icons</span>
      </div>
      <ul className={s.Set}>
        {iconNames.map((name) => (
          <li key={name}>
            <Icon key={round} name={name} draw={round > 0} />
            {name}
          </li>
        ))}
      </ul>

      <h2 className={m.Heading}>One turns into the next</h2>
      <div className={s.Specimen}>
        <Icon className={s.Large} name={iconNames[specimen]} />
        <div className={s.Side}>
          <span>
            Strokes are matched first to first. A stroke with no partner grows out of a point, or
            shrinks to one.
          </span>
          <div className={m.Try}>
            <Button onClick={() => setSpecimen((now) => (now + 1) % iconNames.length)}>
              Next icon
            </Button>
            <span>{iconNames[specimen]}</span>
          </div>
        </div>
      </div>
      <p className={m.Note}>
        Swap one icon for another in the same place, and the new one starts from the old shape.
        These buttons only change which icon they show.
      </p>
      <div className={m.Try} style={{ marginTop: '1rem' }}>
        {pairs.map((pair) => (
          <Swap key={pair.icons[0]} {...pair} />
        ))}
      </div>

      <h2 className={m.Heading}>Drawn by hand</h2>
      <div className={s.Specimen}>
        <div className={s.Row}>
          {hand.map((name) => (
            <Icon key={name} name={name} draw={drawn} />
          ))}
        </div>
        <div className={s.Side}>
          <Slider.LabeledRoot
            value={Math.round(drawn * 100)}
            onValueChange={(value) => setDrawn((value as number) / 100)}
          >
            <Slider.Label>How much is drawn</Slider.Label>
            <Slider.Value />
            <Slider.LabeledControl>
              <Slider.Track>
                <Slider.Indicator />
                <Slider.Thumb />
              </Slider.Track>
            </Slider.LabeledControl>
          </Slider.LabeledRoot>
          <span>The strokes of an icon take turns, in the order they were written.</span>
        </div>
      </div>

      <h2 className={m.Heading}>How they are made</h2>
      <dl className={m.Timings}>
        {rules.map((rule) => (
          <div key={rule.name}>
            <dt>{rule.name}</dt>
            <dd>{rule.value}</dd>
          </div>
        ))}
      </dl>
    </main>
  );
}
