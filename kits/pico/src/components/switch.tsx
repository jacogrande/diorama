import { Switch as Base } from '@base-ui/react/switch';
import { styled } from './styled';
import s from './switch.module.css';

/**
 * On or off, for something that takes effect the moment you change it.
 *
 * How it works: wrap `Root` and the words in `Switch.Label`, so the words are part of what you
 * press. The track fills with indigo when it is on.
 *
 * Use it for a setting that applies at once: email subscribers, accept bookings online.
 *
 * Don't use it:
 * - in a form that is sent with a button. Use `Checkbox`.
 * - to make a record official. Publishing takes a `Button` and a `Dialog` that says who it
 *   affects.
 * - to choose between two named things. Use `RadioGroup` or `ToggleGroup`.
 *
 * @example
 * <Switch.Label>
 *   <Switch.Root defaultChecked>
 *     <Switch.Thumb />
 *   </Switch.Root>
 *   Email subscribers
 * </Switch.Label>
 */
export const Switch = {
  ...Base,
  Root: styled(Base.Root, s.Switch),
  Thumb: styled(Base.Thumb, s.Thumb),

  // Layout elements from the stock examples; not part of Base UI.
  Label: styled('label', s.Label),
};
