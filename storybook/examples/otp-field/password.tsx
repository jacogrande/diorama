import * as React from 'react';
import { OTPField } from '@kit/otp-field';

const CODE_LENGTH = 6;

export default function OTPFieldPasswordDemo() {
  const id = React.useId();
  const descriptionId = `${id}-description`;

  return (
    <OTPField.Field>
      <OTPField.Label htmlFor={id}>Access code</OTPField.Label>
      <OTPField.Root id={id} length={CODE_LENGTH} mask aria-describedby={descriptionId}>
        {Array.from({ length: CODE_LENGTH }, (_, index) => (
          <OTPField.Input
            key={index}
            aria-label={index === 0 ? undefined : `Character ${index + 1} of ${CODE_LENGTH}`}
          />
        ))}
      </OTPField.Root>
      <OTPField.Description id={descriptionId}>
        Use <code>mask</code> to obscure the code on shared screens.
      </OTPField.Description>
    </OTPField.Field>
  );
}
