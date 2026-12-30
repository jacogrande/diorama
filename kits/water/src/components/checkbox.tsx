import { Checkbox as Base } from '@base-ui/react/checkbox';
import { styled } from './styled';
import s from './checkbox.module.css';

/**
 * A tick box: one option that is on or off.
 *
 * How it works: wrap `Root` and the words in `Checkbox.Label`, so the words are part of what you
 * press. `Indicator` holds the tick, which draws itself. The box fills with ink from the point you
 * pressed. It takes Base UI's props, such as `defaultChecked`, `indeterminate` and `disabled`.
 * Inside a `Field.Root` that is invalid, its outline is red.
 *
 * Use it for an option that is sent with a form, or for choosing any number of rows in a list.
 *
 * Don't use it:
 * - for a setting that takes effect at once. Use `Switch`.
 * - for a choice of exactly one. Use `RadioGroup`.
 *
 * @example
 * <Checkbox.Label>
 *   <Checkbox.Root defaultChecked>
 *     <Checkbox.Indicator>
 *       <CheckIcon />
 *     </Checkbox.Indicator>
 *   </Checkbox.Root>
 *   Email me the ticket
 * </Checkbox.Label>
 */
export const Checkbox = {
  ...Base,
  Root: styled(Base.Root, s.Checkbox),
  Indicator: styled(Base.Indicator, s.Indicator),

  // Layout elements from the stock examples; not part of Base UI.
  Label: styled('label', s.Label),
};
