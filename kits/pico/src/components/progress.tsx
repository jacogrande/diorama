import { Progress as Base } from '@base-ui/react/progress';
import { styled } from './styled';
import s from './progress.module.css';

/**
 * A bar that fills as a task gets done.
 *
 * How it works: give `Root` a `value` from 0 to 100. `Label` says what is happening and `Value`
 * prints the percentage. The fill is near-black, because indigo means official or on.
 *
 * Use it for a wait of more than about a second whose length is known: an upload, an export of
 * records.
 *
 * Don't use it:
 * - for an amount that isn't a task, such as seats booked. Use `Meter`.
 * - when you can't tell how far along it is. Say in words what is happening.
 * - for a wait too short to read. Show nothing.
 *
 * @example
 * <Progress.Root value={percent}>
 *   <Progress.Label>Uploading site plan</Progress.Label>
 *   <Progress.Value />
 *   <Progress.Track>
 *     <Progress.Indicator />
 *   </Progress.Track>
 * </Progress.Root>
 */
export const Progress = {
  ...Base,
  Root: styled(Base.Root, s.Progress),
  Label: styled(Base.Label, s.Label),
  Value: styled(Base.Value, s.Value),
  Track: styled(Base.Track, s.Track),
  Indicator: styled(Base.Indicator, s.Indicator),
};
