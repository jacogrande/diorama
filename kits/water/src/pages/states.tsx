import * as React from 'react';
import { Button } from '@kit/button';
import { Checkbox } from '@kit/checkbox';
import { Field } from '@kit/field';
import { CheckIcon } from '@kit/icons';
import { Progress } from '@kit/progress';
import { Radio, RadioGroup, RadioGroupCaption, RadioGroupItem } from '@kit/radio-group';
import { Switch } from '@kit/switch';
import { Tabs } from '@kit/tabs';
import { Toast } from '@kit/toast';
import s from './motion.module.css';

interface State {
  when: string;
  what: string;
  control: React.ReactNode;
}

function Tick({ label, ...props }: { label: string } & React.ComponentProps<typeof Checkbox.Root>) {
  return (
    <Checkbox.Label>
      <Checkbox.Root {...props}>
        <Checkbox.Indicator>
          <CheckIcon />
        </Checkbox.Indicator>
      </Checkbox.Root>
      {label}
    </Checkbox.Label>
  );
}

function Toggle({ label, ...props }: { label: string } & React.ComponentProps<typeof Switch.Root>) {
  return (
    <Switch.Label>
      <Switch.Root {...props}>
        <Switch.Thumb />
      </Switch.Root>
      {label}
    </Switch.Label>
  );
}

function Seats() {
  const id = React.useId();
  return (
    <Field.Root invalid>
      <RadioGroup aria-labelledby={id}>
        <RadioGroupCaption id={id}>Seat</RadioGroupCaption>
        <RadioGroupItem>
          <Radio.Root value="window">
            <Radio.Indicator />
          </Radio.Root>
          Window
        </RadioGroupItem>
        <RadioGroupItem>
          <Radio.Root value="aisle">
            <Radio.Indicator />
          </Radio.Root>
          Aisle
        </RadioGroupItem>
      </RadioGroup>
    </Field.Root>
  );
}

function Notices() {
  const toasts = Toast.useToastManager();
  return (
    <React.Fragment>
      <Button
        data-tone="quiet"
        onClick={() =>
          toasts.add({ title: 'Timetable saved', description: 'It goes live on Monday.' })
        }
      >
        Save the timetable
      </Button>
      <Button
        data-tone="quiet"
        onClick={() =>
          toasts.add({
            type: 'error',
            title: 'Timetable not saved',
            description: 'Two trains share platform 4 at 08:12. Move one and save again.',
          })
        }
      >
        Save a clash
      </Button>
      <Button
        data-tone="quiet"
        onClick={() =>
          toasts.add({
            type: 'loading',
            title: 'Checking for clashes',
            description: 'This takes a few seconds.',
            timeout: 6000,
          })
        }
      >
        Check for clashes
      </Button>
    </React.Fragment>
  );
}

function NoticeList() {
  const { toasts } = Toast.useToastManager();
  return toasts.map((toast) => (
    <Toast.Root key={toast.id} toast={toast}>
      <Toast.Content>
        <Toast.Text>
          <Toast.Title />
          <Toast.Description />
        </Toast.Text>
        <Toast.Close>Dismiss</Toast.Close>
      </Toast.Content>
    </Toast.Root>
  ));
}

const states: State[] = [
  {
    when: "Can't be used",
    what: 'It loses its ink. The text is grey on a grey ground, and a label fades with its control. It neither swells nor ripples.',
    control: (
      <React.Fragment>
        <Button disabled>Publish</Button>
        <Button data-tone="quiet" disabled>
          Duplicate
        </Button>
        <Tick label="Stops on request" defaultChecked disabled />
        <Toggle label="Show delays" defaultChecked disabled />
        <Field.Root disabled>
          <Field.Label>Platform</Field.Label>
          <Field.Control defaultValue="4" />
        </Field.Root>
        <Tabs.Root defaultValue="departures">
          <Tabs.List>
            <Tabs.Tab value="departures">Departures</Tabs.Tab>
            <Tabs.Tab value="arrivals">Arrivals</Tabs.Tab>
            <Tabs.Tab value="platforms" disabled>
              Platforms
            </Tabs.Tab>
            <Tabs.Indicator />
          </Tabs.List>
        </Tabs.Root>
      </React.Fragment>
    ),
  },
  {
    when: 'Is wrong',
    what: 'Its outline turns red, and so does its ink once it is on. A message under a field says what to do about it.',
    control: (
      <React.Fragment>
        <Field.Root invalid>
          <Field.Label>Passengers</Field.Label>
          <Field.Control defaultValue="0" />
          <Field.Error match>Enter at least one passenger.</Field.Error>
        </Field.Root>
        <Field.Root invalid>
          <Tick label="I accept the conditions of carriage" />
        </Field.Root>
        <Field.Root invalid>
          <Tick label="Quiet coach" defaultChecked />
        </Field.Root>
        <Field.Root invalid>
          <Toggle label="Bicycle space" defaultChecked />
        </Field.Root>
        <Seats />
      </React.Fragment>
    ),
  },
  {
    when: "Is waiting, and can't say how long",
    what: 'A drop of ink runs along the channel and stretches as it goes. With reduced motion on, it rests in the middle.',
    control: (
      <Progress.Root value={null}>
        <Progress.Label>Looking for trains</Progress.Label>
        <Progress.Track>
          <Progress.Indicator />
        </Progress.Track>
      </Progress.Root>
    ),
  },
  {
    when: 'Has something to tell you',
    what: 'A notice rises from the corner. One that reports a failure has a red outline and a red title. One that is waiting has a drop of ink running along its foot.',
    control: <Notices />,
  },
];

export default function States() {
  return (
    <Toast.Provider>
      <main className={s.Page}>
        <h1 className={s.Title}>What a control looks like when</h1>
        <p className={s.Lead}>
          The states that the component examples leave out. Each one changes ink, outline or motion,
          never the size of the control.
        </p>

        <table className={s.Sheet}>
          <thead>
            <tr>
              <th scope="col">When it</th>
              <th scope="col">How it shows</th>
              <th scope="col">See it</th>
            </tr>
          </thead>
          <tbody>
            {states.map((state) => (
              <tr key={state.when}>
                <th scope="row">{state.when}</th>
                <td>{state.what}</td>
                <td>
                  <div className={s.Try}>{state.control}</div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </main>
      <Toast.Portal>
        <Toast.Viewport>
          <NoticeList />
        </Toast.Viewport>
      </Toast.Portal>
    </Toast.Provider>
  );
}
