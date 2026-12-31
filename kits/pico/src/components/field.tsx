import { Field as Base } from '@base-ui/react/field';
import { styled, theme } from './styled';
import s from './field.module.css';

/**
 * A labelled text field, with its note and its error.
 *
 * How it works: `Root` stacks the `Label`, the `Control`, a `Description` and an `Error`, 4px
 * apart and at most 16rem wide. It ties them together for screen readers. The control is sunk into
 * the page, and its outline turns raspberry when the field is invalid. `Error` shows only when
 * there is one. The text is 14px, and 16px on a touch screen so that a phone doesn't zoom in.
 *
 * Use it for every line of text in a form. Say in the error how to fix it, as in "Enter a location
 * before you publish."
 *
 * Don't use it:
 * - without a label. A placeholder goes away when people start to type.
 * - for an amount that people step up and down, a password or a one-time code. Use `NumberField`,
 *   `PasswordField` or `OTPField`.
 * - for a value from a list. Use `Select` or `Combobox`.
 *
 * @example
 * <Field.Root name="parcel">
 *   <Field.Label>Parcel number</Field.Label>
 *   <Field.Control required />
 *   <Field.Description>It is at the top of your tax bill.</Field.Description>
 *   <Field.Error match="valueMissing">Enter the parcel number from your tax bill.</Field.Error>
 * </Field.Root>
 */
export const Field = {
  ...Base,
  Root: styled(Base.Root, s.Field),
  Label: styled(Base.Label, theme.Label),
  Control: styled(Base.Control, theme.Well, s.Input),
  Error: styled(Base.Error, s.Error),
  Description: styled(Base.Description, theme.Hint),
};
