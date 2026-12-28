import * as React from 'react';
import { OTPField } from '@kit/otp-field';

const OTP_LENGTH = 6;

export default function OTPFieldGroupedDemo() {
  const id = React.useId();

  return (
    <OTPField.Field>
      <OTPField.Label htmlFor={id}>Verification code</OTPField.Label>
      <OTPField.Root style={{ alignItems: 'center' }} id={id} length={OTP_LENGTH}>
        <OTPField.Group>
          {Array.from({ length: 3 }, (_, index) => (
            <OTPField.Input
              key={index}
              aria-label={index === 0 ? undefined : `Character ${index + 1} of ${OTP_LENGTH}`}
            />
          ))}
        </OTPField.Group>
        <OTPField.Separator />
        <OTPField.Group>
          {Array.from({ length: 3 }, (_, index) => (
            <OTPField.Input
              key={index + 3}
              aria-label={`Character ${index + 4} of ${OTP_LENGTH}`}
            />
          ))}
        </OTPField.Group>
      </OTPField.Root>
    </OTPField.Field>
  );
}
