import { Checkbox } from '@kit/checkbox';
import { CheckIcon } from '@kit/icons';

export default function ExampleCheckbox() {
  return (
    <Checkbox.Label>
      <Checkbox.Root defaultChecked>
        <Checkbox.Indicator>
          <CheckIcon />
        </Checkbox.Indicator>
      </Checkbox.Root>
      Enable notifications
    </Checkbox.Label>
  );
}
