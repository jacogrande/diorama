import * as React from 'react';
import { CheckboxGroup, CheckboxGroupCaption, CheckboxGroupItem } from '@kit/checkbox-group';
import { Checkbox } from '@kit/checkbox';
import { CheckIcon } from '@kit/icons';

export default function ExampleCheckboxGroup() {
  const id = React.useId();
  return (
    <CheckboxGroup aria-labelledby={id} defaultValue={['fuji-apple']}>
      <CheckboxGroupCaption id={id}>Apples</CheckboxGroupCaption>

      <CheckboxGroupItem>
        <Checkbox.Root name="apple" value="fuji-apple">
          <Checkbox.Indicator>
            <CheckIcon />
          </Checkbox.Indicator>
        </Checkbox.Root>
        Fuji
      </CheckboxGroupItem>

      <CheckboxGroupItem>
        <Checkbox.Root name="apple" value="gala-apple">
          <Checkbox.Indicator>
            <CheckIcon />
          </Checkbox.Indicator>
        </Checkbox.Root>
        Gala
      </CheckboxGroupItem>

      <CheckboxGroupItem>
        <Checkbox.Root name="apple" value="granny-smith-apple">
          <Checkbox.Indicator>
            <CheckIcon />
          </Checkbox.Indicator>
        </Checkbox.Root>
        Granny Smith
      </CheckboxGroupItem>
    </CheckboxGroup>
  );
}
