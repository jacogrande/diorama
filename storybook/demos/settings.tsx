import * as React from 'react';
import { AlertDialog } from '@kit/alert-dialog';
import { Avatar } from '@kit/avatar';
import { Button } from '@kit/button';
import { Checkbox } from '@kit/checkbox';
import { CheckboxGroup, CheckboxGroupCaption, CheckboxGroupItem } from '@kit/checkbox-group';
import { Field } from '@kit/field';
import { AlignCenterIcon, AlignLeftIcon, AlignRightIcon, CheckIcon } from '@kit/icons';
import { Radio, RadioGroup, RadioGroupCaption, RadioGroupItem } from '@kit/radio-group';
import { Slider } from '@kit/slider';
import { Switch } from '@kit/switch';
import { Toast } from '@kit/toast';
import { ToggleGroup, ToggleGroupItem } from '@kit/toggle-group';
import { SelectField, Toasts } from './shared';
import s from './demo.module.css';

const timeZones = [
  { label: 'Pacific Time', value: 'pt' },
  { label: 'Eastern Time', value: 'et' },
  { label: 'Central European Time', value: 'cet' },
  { label: 'Japan Standard Time', value: 'jst' },
];

const channels = ['Email', 'Push', 'SMS'];

const frequencies = [
  { label: 'As it happens', value: 'instant' },
  { label: 'Daily summary', value: 'daily' },
  { label: 'Weekly summary', value: 'weekly' },
];

export default function SettingsDemo() {
  return (
    <Toast.Provider>
      <Settings />
      <Toasts />
    </Toast.Provider>
  );
}

function Settings() {
  const toasts = Toast.useToastManager();
  const [paused, setPaused] = React.useState(false);

  return (
    <main className={s.Page}>
      <header className={s.Header}>
        <h1 className={s.Title}>Settings</h1>
        <Button
          onClick={() =>
            toasts.add({ title: 'Settings saved', description: 'Your changes are live.' })
          }
        >
          Save changes
        </Button>
      </header>

      <Section title="Profile" description="How you appear to your team.">
        <div className={s.Row}>
          <Avatar.Root>
            <Avatar.Fallback>MR</Avatar.Fallback>
          </Avatar.Root>
          <Button>Change photo</Button>
        </div>
        <Field.Root name="name">
          <Field.Label>Name</Field.Label>
          <Field.Control required defaultValue="Morgan Reyes" />
          <Field.Error match="valueMissing">Please enter your name</Field.Error>
          <Field.Description>Visible on your profile</Field.Description>
        </Field.Root>
        <SelectField label="Time zone" items={timeZones} defaultValue="pt" />
      </Section>

      <Section title="Notifications" description="Choose what reaches you, and how often.">
        <Switch.Label>
          <Switch.Root checked={paused} onCheckedChange={setPaused}>
            <Switch.Thumb />
          </Switch.Root>
          Pause all notifications
        </Switch.Label>
        <CheckboxGroup
          aria-labelledby="channels"
          defaultValue={['Email', 'Push']}
          disabled={paused}
        >
          <CheckboxGroupCaption id="channels">Channels</CheckboxGroupCaption>
          {channels.map((channel) => (
            <CheckboxGroupItem key={channel}>
              <Checkbox.Root name="channel" value={channel}>
                <Checkbox.Indicator>
                  <CheckIcon />
                </Checkbox.Indicator>
              </Checkbox.Root>
              {channel}
            </CheckboxGroupItem>
          ))}
        </CheckboxGroup>
        <RadioGroup aria-labelledby="frequency" defaultValue="daily" disabled={paused}>
          <RadioGroupCaption id="frequency">Frequency</RadioGroupCaption>
          {frequencies.map((item) => (
            <RadioGroupItem key={item.value}>
              <Radio.Root value={item.value}>
                <Radio.Indicator />
              </Radio.Root>
              {item.label}
            </RadioGroupItem>
          ))}
        </RadioGroup>
      </Section>

      <Section title="Reading" description="Defaults for every document you open.">
        <Slider.LabeledRoot defaultValue={16} min={12} max={24}>
          <Slider.Label>Text size</Slider.Label>
          <Slider.Value />
          <Slider.LabeledControl>
            <Slider.Track>
              <Slider.Indicator />
              <Slider.Thumb />
            </Slider.Track>
          </Slider.LabeledControl>
        </Slider.LabeledRoot>
        <ToggleGroup defaultValue={['left']} aria-label="Text alignment">
          <ToggleGroupItem value="left" aria-label="Align left">
            <AlignLeftIcon />
          </ToggleGroupItem>
          <ToggleGroupItem value="center" aria-label="Align center">
            <AlignCenterIcon />
          </ToggleGroupItem>
          <ToggleGroupItem value="right" aria-label="Align right">
            <AlignRightIcon />
          </ToggleGroupItem>
        </ToggleGroup>
      </Section>

      <Section title="Delete account" description="This can’t be undone.">
        <AlertDialog.Root>
          <AlertDialog.Trigger data-color="red">Delete account</AlertDialog.Trigger>
          <AlertDialog.Portal>
            <AlertDialog.Backdrop />
            <AlertDialog.Popup>
              <AlertDialog.Intro>
                <AlertDialog.Title>Delete your account?</AlertDialog.Title>
                <AlertDialog.Description>
                  Your documents and history will be removed.
                </AlertDialog.Description>
              </AlertDialog.Intro>
              <AlertDialog.Actions>
                <AlertDialog.Close>Cancel</AlertDialog.Close>
                <AlertDialog.Close
                  data-color="red"
                  onClick={() => toasts.add({ title: 'Account scheduled for deletion' })}
                >
                  Delete
                </AlertDialog.Close>
              </AlertDialog.Actions>
            </AlertDialog.Popup>
          </AlertDialog.Portal>
        </AlertDialog.Root>
      </Section>
    </main>
  );
}

interface SectionProps {
  title: string;
  description: string;
  children: React.ReactNode;
}

function Section({ title, description, children }: SectionProps) {
  return (
    <section className={s.Section}>
      <div className={s.Tight}>
        <h2 className={s.Heading}>{title}</h2>
        <p className={s.Text}>{description}</p>
      </div>
      <div className={s.Stack}>{children}</div>
    </section>
  );
}
