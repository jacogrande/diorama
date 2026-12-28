import * as React from 'react';
import { PasswordField } from '@kit/password-field';
import { EyeIcon, EyeOffIcon } from '@kit/icons';

export default function ExamplePasswordField() {
  const id = React.useId();
  return (
    <PasswordField.Field>
      <PasswordField.Root id={id}>
        <PasswordField.Label htmlFor={id}>Password</PasswordField.Label>
        <PasswordField.Group>
          <PasswordField.Input placeholder="Enter your password" />
          <PasswordField.Toggle aria-label="Show password">
            <PasswordField.ToggleIndicator match="off">
              <EyeOffIcon />
            </PasswordField.ToggleIndicator>
            <PasswordField.ToggleIndicator match="on">
              <EyeIcon />
            </PasswordField.ToggleIndicator>
          </PasswordField.Toggle>
        </PasswordField.Group>
      </PasswordField.Root>
    </PasswordField.Field>
  );
}
