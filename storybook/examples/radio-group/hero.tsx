import * as React from 'react';
import { RadioGroup, RadioGroupCaption, RadioGroupItem, Radio } from '@kit/radio-group';

export default function ExampleRadioGroup() {
  const id = React.useId();
  return (
    <RadioGroup aria-labelledby={id} defaultValue="fuji-apple">
      <RadioGroupCaption id={id}>Best apple</RadioGroupCaption>

      <RadioGroupItem>
        <Radio.Root value="fuji-apple">
          <Radio.Indicator />
        </Radio.Root>
        Fuji
      </RadioGroupItem>

      <RadioGroupItem>
        <Radio.Root value="gala-apple">
          <Radio.Indicator />
        </Radio.Root>
        Gala
      </RadioGroupItem>

      <RadioGroupItem>
        <Radio.Root value="granny-smith-apple">
          <Radio.Indicator />
        </Radio.Root>
        Granny Smith
      </RadioGroupItem>
    </RadioGroup>
  );
}
