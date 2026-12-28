import * as React from 'react';
import { NumberField } from '@kit/number-field';
import { CursorGrowIcon, MinusIcon, PlusIcon } from '@kit/icons';

export default function ExampleNumberField() {
  const id = React.useId();
  return (
    <NumberField.Root id={id} defaultValue={100}>
      <NumberField.ScrubArea>
        <NumberField.Label htmlFor={id}>Amount</NumberField.Label>
        <NumberField.ScrubAreaCursor>
          <CursorGrowIcon />
        </NumberField.ScrubAreaCursor>
      </NumberField.ScrubArea>

      <NumberField.Group>
        <NumberField.Decrement>
          <MinusIcon />
        </NumberField.Decrement>
        <NumberField.Input />
        <NumberField.Increment>
          <PlusIcon />
        </NumberField.Increment>
      </NumberField.Group>
    </NumberField.Root>
  );
}
