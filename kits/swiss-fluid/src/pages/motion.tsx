import * as React from 'react';
import { Button } from '@kit/button';
import { Checkbox } from '@kit/checkbox';
import { Field } from '@kit/field';
import {
  AlignCenterIcon,
  AlignLeftIcon,
  AlignRightIcon,
  CaretDownIcon,
  CheckIcon,
} from '@kit/icons';
import { Menu } from '@kit/menu';
import { Progress } from '@kit/progress';
import { Slider } from '@kit/slider';
import { Switch } from '@kit/switch';
import { Tabs } from '@kit/tabs';
import { ToggleGroup, ToggleGroupItem } from '@kit/toggle-group';
import s from './motion.module.css';

interface Move {
  when: string;
  what: string;
  control: React.ReactNode;
}

function Export() {
  const [value, setValue] = React.useState(100);

  React.useEffect(() => {
    if (value >= 100) return;
    const timer = setTimeout(() => setValue((now) => Math.min(100, now + 20)), 400);
    return () => clearTimeout(timer);
  }, [value]);

  return (
    <React.Fragment>
      <Button data-tone="quiet" disabled={value < 100} onClick={() => setValue(0)}>
        Export again
      </Button>
      <Progress.Root value={value}>
        <Progress.Label>Export</Progress.Label>
        <Progress.Value />
        <Progress.Track>
          <Progress.Indicator />
        </Progress.Track>
      </Progress.Root>
    </React.Fragment>
  );
}

const moves: Move[] = [
  {
    when: 'Point at a button',
    what: 'It swells and fills. On a quiet button, the outline turns to ink as well.',
    control: (
      <React.Fragment>
        <Button data-tone="quiet">Duplicate</Button>
        <Button data-tone="quiet">Move to folder</Button>
        <Button data-tone="quiet" data-color="red">
          Delete
        </Button>
      </React.Fragment>
    ),
  },
  {
    when: 'Press a button',
    what: 'One ring crosses it from the point you touched. The button swells where the ring is, so its edge and its words move. The ring pushes hardest at the far end.',
    control: (
      <React.Fragment>
        <Button>Save changes</Button>
        <Button data-tone="quiet">Discard</Button>
      </React.Fragment>
    ),
  },
  {
    when: 'Focus a field',
    what: 'Its outline turns to ink and a ring comes away from it. Anything else you reach with Tab gets the same ring.',
    control: (
      <Field.Root>
        <Field.Label>Project name</Field.Label>
        <Field.Control defaultValue="Winter timetable" />
      </Field.Root>
    ),
  },
  {
    when: 'Turn something on',
    what: 'Ink wells up from the point you touched until it fills the control. Turn it off, and the ink drains back to that point.',
    control: (
      <ToggleGroup aria-label="Text alignment" defaultValue={['left']}>
        <ToggleGroupItem aria-label="Align left" value="left">
          <AlignLeftIcon />
        </ToggleGroupItem>
        <ToggleGroupItem aria-label="Align center" value="center">
          <AlignCenterIcon />
        </ToggleGroupItem>
        <ToggleGroupItem aria-label="Align right" value="right">
          <AlignRightIcon />
        </ToggleGroupItem>
      </ToggleGroup>
    ),
  },
  {
    when: 'Move from one to the next',
    what: 'The blob reaches the new place at once, and its tail holds on. So it stretches into one long pill, then lets go, lands fat and settles.',
    control: (
      <React.Fragment>
        <Tabs.Root defaultValue="departures">
          <Tabs.List>
            <Tabs.Tab value="departures">Departures</Tabs.Tab>
            <Tabs.Tab value="arrivals">Arrivals</Tabs.Tab>
            <Tabs.Tab value="platforms">Platforms</Tabs.Tab>
            <Tabs.Indicator />
          </Tabs.List>
        </Tabs.Root>
        <Switch.Label>
          <Switch.Root defaultChecked>
            <Switch.Thumb />
          </Switch.Root>
          Show delays
        </Switch.Label>
      </React.Fragment>
    ),
  },
  {
    when: 'Set a value',
    what: 'A tick box fills from the point you touched. The drop on a slider swells while you hold it, and the ink follows it along the line.',
    control: (
      <React.Fragment>
        <Checkbox.Label>
          <Checkbox.Root defaultChecked>
            <Checkbox.Indicator>
              <CheckIcon />
            </Checkbox.Indicator>
          </Checkbox.Root>
          First class only
        </Checkbox.Label>
        <Slider.LabeledRoot defaultValue={3} min={0} max={8}>
          <Slider.Label>Changes</Slider.Label>
          <Slider.Value />
          <Slider.LabeledControl>
            <Slider.Track>
              <Slider.Indicator />
              <Slider.Thumb />
            </Slider.Track>
          </Slider.LabeledControl>
        </Slider.LabeledRoot>
      </React.Fragment>
    ),
  },
  {
    when: 'Open a menu',
    what: 'The sheet grows out of its button. Inside, ink is under the pointer at once and fades from the row you left.',
    control: (
      <Menu.Root>
        <Menu.Trigger>
          Sort by <CaretDownIcon />
        </Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner sideOffset={6} align="start">
            <Menu.Popup>
              <Menu.Item>Departure time</Menu.Item>
              <Menu.Item>Arrival time</Menu.Item>
              <Menu.Item>Fewest changes</Menu.Item>
              <Menu.Separator />
              <Menu.Item>Lowest fare</Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ),
  },
  {
    when: 'Wait for something',
    what: 'Ink runs along the channel until it is full.',
    control: <Export />,
  },
  {
    when: 'Get something wrong',
    what: 'The outline and the message turn red. Red is only ever an error or a button that deletes.',
    control: (
      <Field.Root invalid>
        <Field.Label>Passengers</Field.Label>
        <Field.Control defaultValue="0" />
        <Field.Error match>Enter at least one passenger.</Field.Error>
      </Field.Root>
    ),
  },
];

const timings = [
  { name: 'A change of colour', value: '110 ms' },
  { name: 'A move, or a change of size', value: '240 ms' },
  { name: 'The tail of a blob', value: '480 ms' },
  { name: 'Leaving', value: '150 ms' },
];

export default function Motion() {
  return (
    <main className={s.Page}>
      <h1 className={s.Title}>What moves, and what it tells you</h1>
      <p className={s.Lead}>
        Everything is round, and what you touch behaves like the wax in a lava lamp. It swells,
        ripples, stretches thin and gathers again.
      </p>

      <table className={s.Sheet}>
        <thead>
          <tr>
            <th scope="col">When you</th>
            <th scope="col">What happens</th>
            <th scope="col">Try it</th>
          </tr>
        </thead>
        <tbody>
          {moves.map((move) => (
            <tr key={move.when}>
              <th scope="row">{move.when}</th>
              <td>{move.what}</td>
              <td>
                <div className={s.Try}>{move.control}</div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2 className={s.Heading}>How long it takes</h2>
      <dl className={s.Timings}>
        {timings.map((timing) => (
          <div key={timing.name}>
            <dt>{timing.name}</dt>
            <dd>{timing.value}</dd>
          </div>
        ))}
      </dl>
      <p className={s.Note}>
        The head of a blob always arrives within 240 ms, so nothing waits for the slow part. Nothing
        bounces, and nothing moves when a page loads. With reduced motion on, every change is
        immediate.
      </p>
    </main>
  );
}
