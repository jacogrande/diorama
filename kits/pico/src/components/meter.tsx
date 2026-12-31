import { Meter as Base } from '@base-ui/react/meter';
import { styled } from './styled';
import s from './meter.module.css';

/**
 * A bar that shows how much of a known amount is used.
 *
 * How it works: give `Root` a `value`, and `min` and `max` if the range isn't 0 to 100. `Label`
 * names it, `Value` prints the number, and `Indicator` fills the `Track`. The fill is near-black,
 * because indigo means official or on. It can't be dragged.
 *
 * Use it for a measure that has a limit: seats booked, budget spent, storage used.
 *
 * Don't use it:
 * - for a task that is under way. Use `Progress`.
 * - for a value people set. Use `Slider`.
 *
 * @example
 * <Meter.Root value={62}>
 *   <Meter.Label>Hall seats booked</Meter.Label>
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
