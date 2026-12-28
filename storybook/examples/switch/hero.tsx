import { Switch } from '@kit/switch';

export default function ExampleSwitch() {
  return (
    <Switch.Label>
      <Switch.Root defaultChecked>
        <Switch.Thumb />
      </Switch.Root>
      Notifications
    </Switch.Label>
  );
}
