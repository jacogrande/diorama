import * as React from 'react';
import { OTPField } from '@kit/otp-field';

const OTP_LENGTH = 6;

export default function ExampleOTPField() {
  const id = React.useId();
  const descriptionId = `${id}-description`;

  return (
    <OTPField.Field>
      <OTPField.Label htmlFor={id}>Verification code</OTPField.Label>
      <OTPField.Root id={id} length={OTP_LENGTH} aria-describedby={descriptionId}>
        {Array.from({ length: OTP_LENGTH }, (_, index) => (
          <OTPField.Input
            key={index}
            aria-label={index === 0 ? undefined : `Character ${index + 1} of ${OTP_LENGTH}`}
          />
        ))}
      </OTPField.Root>
      <OTPField.Description id={descriptionId}>
        Enter the 6-character code we sent to your device.
      </OTPField.Description>
    </OTPField.Field>
  );
}
