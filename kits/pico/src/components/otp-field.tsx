import { OTPField as Base } from '@base-ui/react/otp-field';
import { styled, theme } from './styled';
import s from './otp-field.module.css';

/**
 * A row of boxes for a short code that was sent to you, one character in each.
 *
 * How it works: set `length` on `Root` and render that many `Input`s. Typing moves to the next
 * box, and a pasted code fills them all. The characters are in the kit's monospace, like `Code`.
 * `OTPField.Field` stacks the `Label`, the boxes and the `Description`. `Separator` and
 * `OTPField.Group` split a long code into parts.
 *
 * Use it for a one-time code from a text, an email or an authenticator app.
 *
 * Don't use it for anything people know by heart or type at length, such as a password. Use
 * `PasswordField` or `Field`.
 *
 * @example
 * <OTPField.Field>
 *   <OTPField.Label htmlFor={id}>Sign-in code</OTPField.Label>
 *   <OTPField.Root id={id} length={6}>
 *     {Array.from({ length: 6 }, (_, index) => (
 *       <OTPField.Input
 *         key={index}
 *         aria-label={index === 0 ? undefined : `Character ${index + 1} of 6`}
 *       />
 *     ))}
 *   </OTPField.Root>
 *   <OTPField.Description>We sent it to your work email.</OTPField.Description>
 * </OTPField.Field>
 */
export const OTPField = {
  ...Base,
  Root: styled(Base.Root, s.Root),
  Input: styled(Base.Input, theme.Well, s.Input),
  Separator: styled(Base.Separator, s.Separator),

  // Layout elements from the stock examples; not part of Base UI.
  Field: styled('div', s.Field),
  Label: styled('label', theme.Label),
  Description: styled('p', theme.Hint),
  Group: styled('div', s.Group),
};
