import { Meter as Base } from '@base-ui/react/meter';
import { styled } from './styled';
import s from './meter.module.css';

/**
 * A channel of ink that shows how much of a known amount is used.
 *
 * How it works: give `Root` a `value`, and `min` and `max` if the range isn't 0 to 100. `Label`
 * names it, `Value` prints the number, and `Indicator` is the ink in the `Track`. It does not
 * move by itself and can't be dragged.
 *
 * Use it for a measure that has a limit: storage used, seats sold, the strength of a password.
 *
 * Don't use it:
 * - for a task that is under way. Use `Progress`.
 * - for a value people set. Use `Slider`.
 *
 * @example
 * <Meter.Root value={62}>
 *   <Meter.Label>Seats sold</Meter.Label>
 *   <Meter.Value />
 *   <Meter.Track>
 *     <Meter.Indicator />
 *   </Meter.Track>
 * </Meter.Root>
 */
export const Meter = {
  ...Base,
  Root: styled(Base.Root, s.Meter),
  Label: styled(Base.Label, s.Label),
  Value: styled(Base.Value, s.Value),
  Track: styled(Base.Track, s.Track),
  Indicator: styled(Base.Indicator, s.Indicator),
};
