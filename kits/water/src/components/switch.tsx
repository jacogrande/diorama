import { Switch as Base } from '@base-ui/react/switch';
import { styled } from './styled';
import s from './switch.module.css';

/**
 * On or off, for something that takes effect the moment you change it.
 *
 * How it works: wrap `Root` and the words in `Switch.Label`, so the words are part of what you
 * press. The `Thumb` is a blob that stretches across and gathers on the other side, and the
 * track fills with ink when it is on. It does not ripple, because the blob already moves.
 *
 * Use it for a setting that applies at once: pause notifications, dark mode, quiet coach.
 *
 * Don't use it:
 * - in a form that is sent with a button. Use `Checkbox`.
 * - to choose between two named things. Use `RadioGroup` or `ToggleGroup`.
 *
 * @example
 * <Switch.Label>
 *   <Switch.Root defaultChecked>
 *     <Switch.Thumb />
 *   </Switch.Root>
 *   Quiet coach
 * </Switch.Label>
 */
export const Switch = {
  ...Base,
  Root: styled(Base.Root, s.Switch),
  Thumb: styled(Base.Thumb, s.Thumb),

  // Layout elements from the stock examples; not part of Base UI.
  Label: styled('label', s.Label),
};
