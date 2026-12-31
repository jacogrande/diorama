import { NumberField as Base } from '@base-ui/react/number-field';
import { styled, theme } from './styled';
import s from './number-field.module.css';

/**
 * A number with a button on each side to step it down and up.
 *
 * How it works: `Group` is one sunk field holding `Decrement`, `Input` and `Increment`. Set `min`,
 * `max` and `step` on `Root`. The arrow keys step it too, and dragging across `ScrubArea`, which
 * holds the `Label`, scrubs the value.
 *
 * Use it for a small number that people nudge: seats, copies, days.
 *
 * Don't use it:
 * - for numbers that aren't amounts, such as a parcel number, a postcode or a phone number. Use
 *   `Field` with `inputMode="numeric"`.
 * - where the feel matters more than the exact figure. Use `Slider`.
 *
 * @example
 * <NumberField.Root id={id} defaultValue={20} min={1} max={120}>
 *   <NumberField.ScrubArea>
 *     <NumberField.Label htmlFor={id}>Chairs</NumberField.Label>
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
  Group: styled(Base.Group, theme.Well, s.Group),
  Decrement: styled(Base.Decrement, theme.Control, s.Step),
  Input: styled(Base.Input, theme.Inner, s.Input),
  Increment: styled(Base.Increment, theme.Control, s.Step),

  // Layout elements from the stock examples; not part of Base UI.
  Label: styled('label', theme.Label, s.Label),
};
