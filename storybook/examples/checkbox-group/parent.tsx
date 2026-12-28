import * as React from 'react';
import { CheckboxGroup, CheckboxGroupItem } from '@kit/checkbox-group';
import { Checkbox } from '@kit/checkbox';
import { CheckIcon, HorizontalRuleIcon } from '@kit/icons';

const fruits = ['fuji-apple', 'gala-apple', 'granny-smith-apple'];

export default function ExampleCheckboxGroup() {
  const id = React.useId();
  const [value, setValue] = React.useState<string[]>([]);

  return (
    <CheckboxGroup
      aria-labelledby={id}
      value={value}
      onValueChange={setValue}
      allValues={fruits}
      style={{ marginLeft: '1rem' }}
    >
      <CheckboxGroupItem id={id} style={{ marginLeft: '-1rem' }}>
        <Checkbox.Root parent>
          <Checkbox.Indicator
            render={(props, state) => (
              <span {...props}>{state.indeterminate ? <HorizontalRuleIcon /> : <CheckIcon />}</span>
            )}
          />
        </Checkbox.Root>
        Apples
      </CheckboxGroupItem>

      <CheckboxGroupItem>
        <Checkbox.Root value="fuji-apple">
          <Checkbox.Indicator>
            <CheckIcon />
          </Checkbox.Indicator>
        </Checkbox.Root>
        Fuji
      </CheckboxGroupItem>

      <CheckboxGroupItem>
        <Checkbox.Root value="gala-apple">
          <Checkbox.Indicator>
            <CheckIcon />
          </Checkbox.Indicator>
        </Checkbox.Root>
        Gala
      </CheckboxGroupItem>

      <CheckboxGroupItem>
        <Checkbox.Root value="granny-smith-apple">
          <Checkbox.Indicator>
            <CheckIcon />
          </Checkbox.Indicator>
        </Checkbox.Root>
        Granny Smith
      </CheckboxGroupItem>
    </CheckboxGroup>
  );
}
