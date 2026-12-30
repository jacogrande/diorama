import { NumberField as Base } from '@base-ui/react/number-field';
import { styled } from './styled';
import s from './number-field.module.css';

/**
 * A number with a button on each side to step it down and up.
 *
 * How it works: `Group` is one outlined pill holding `Decrement`, `Input` and `Increment`. Each
 * stepper fills its end of the pill, and its ripple stays inside the outline. Set `min`, `max`
 * and `step` on `Root`. The arrow keys step it too, and dragging across `ScrubArea`, which holds
 * the `Label`, scrubs the value.
 *
 * Use it for a small number that people nudge: passengers, quantity, a size in points.
 *
 * Don't use it:
 * - for numbers that aren't amounts, such as a phone number, a postcode or a card number. Use
 *   `Field` with `inputMode="numeric"`.
 * - where the feel matters more than the exact figure. Use `Slider`.
 *
 * @example
 * <NumberField.Root id={id} defaultValue={2} min={1} max={9}>
 *   <NumberField.ScrubArea>
 *     <NumberField.Label htmlFor={id}>Passengers</NumberField.Label>
 *   </NumberField.ScrubArea>
 *   <NumberField.Group>
 *     <NumberField.Decrement>
 *       <MinusIcon />
 *     </NumberField.Decrement>
 *     <NumberField.Input />
 *     <NumberField.Increment>
 *       <PlusIcon />
 *     </NumberField.Increment>
 *   </NumberField.Group>
 * </NumberField.Root>
 */
export const NumberField = {
  ...Base,
  Root: styled(Base.Root, s.Field),
  ScrubArea: styled(Base.ScrubArea, s.ScrubArea),
  ScrubAreaCursor: styled(Base.ScrubAreaCursor, s.ScrubAreaCursor),
  Group: styled(Base.Group, s.Group),
  Decrement: styled(Base.Decrement, s.Decrement),
  Input: styled(Base.Input, s.Input),
  Increment: styled(Base.Increment, s.Increment),

  // Layout elements from the stock examples; not part of Base UI.
  Label: styled('label', s.Label),
};
