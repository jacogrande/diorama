// Base UI ships PasswordField as a preview, so its API may still change.
import { PasswordFieldPreview as Base } from '@base-ui/react/password-field';
import { styled } from './styled';
import s from './password-field.module.css';

/**
 * A password input with a button that shows and hides what was typed.
 *
 * How it works: `Group` is one outlined pill holding the `Input` and the `Toggle`. Give the
 * toggle two `ToggleIndicator`s, one for `match="off"` and one for `match="on"`, and the eye icon
 * turns into the other as it switches. `PasswordField.Field` stacks the `Label` and the group.
 * Base UI ships it as a preview, so its props may still change.
 *
 * Use it wherever someone types a password or a passphrase.
 *
 * Don't use it for a code that was sent to them. Use `OTPField`.
 *
 * @example
 * <PasswordField.Field>
 *   <PasswordField.Root id={id}>
 *     <PasswordField.Label htmlFor={id}>Password</PasswordField.Label>
 *     <PasswordField.Group>
 *       <PasswordField.Input />
 *       <PasswordField.Toggle aria-label="Show password">
 *         <PasswordField.ToggleIndicator match="off">
 *           <EyeOffIcon />
 *         </PasswordField.ToggleIndicator>
 *         <PasswordField.ToggleIndicator match="on">
 *           <EyeIcon />
 *         </PasswordField.ToggleIndicator>
 *       </PasswordField.Toggle>
 *     </PasswordField.Group>
 *   </PasswordField.Root>
 * </PasswordField.Field>
 */
export const PasswordField = {
  ...Base,
  Group: styled(Base.Group, s.Group),
  Input: styled(Base.Input, s.Input),
  Toggle: styled(Base.Toggle, s.Toggle),
  ToggleIndicator: styled(Base.ToggleIndicator, s.Indicator),

  // Layout elements from the stock examples; not part of Base UI.
  Field: styled('div', s.Field),
  Label: styled('label', s.Label),
};
