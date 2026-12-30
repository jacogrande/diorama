import { Field as Base } from '@base-ui/react/field';
import { styled } from './styled';
import s from './field.module.css';

/**
 * One value in a form: its label, its control, a note and an error, tied together.
 *
 * How it works: `Root` connects the parts, so the label names the control and the note and error
 * are read out with it. `Control` is a text input. `Error` shows only while the field is invalid,
 * from the browser's own checks, from `validate` on `Root`, or from `invalid`. Then the outline is
 * red. A field is at most 16rem wide: set `max-width` on a wrapper to change a whole form.
 *
 * Use it around every control in a form. It also wraps a `Select`, `Checkbox`, `RadioGroup` or
 * `Switch`, to give them a label, a note and an error.
 *
 * Don't use it:
 * - with a placeholder in place of the label. The label stays visible.
 * - for an input with no form round it, such as a search box in a toolbar. Use `Input`.
 *
 * @example
 * <Field.Root>
 *   <Field.Label>Passenger</Field.Label>
 *   <Field.Control required placeholder="Full name" />
 *   <Field.Description>As it appears on your ID.</Field.Description>
 *   <Field.Error match="valueMissing">Enter the passenger's name.</Field.Error>
 * </Field.Root>
 */
export const Field = {
  ...Base,
  Root: styled(Base.Root, s.Field),
  Label: styled(Base.Label, s.Label),
  Control: styled(Base.Control, s.Input),
  Error: styled(Base.Error, s.Error),
  Description: styled(Base.Description, s.Description),
};
