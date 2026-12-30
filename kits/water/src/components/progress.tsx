import { Progress as Base } from '@base-ui/react/progress';
import { styled } from './styled';
import s from './progress.module.css';

/**
 * A channel that fills with ink as a task gets done.
 *
 * How it works: give `Root` a `value` from 0 to 100. With `value={null}`, the length isn't known,
 * and a drop runs along the channel until the task is over. `Label` says what is happening and
 * `Value` prints the percentage.
 *
 * Use it for a wait of more than about a second: an upload, an export, a payment going through.
 *
 * Don't use it:
 * - for an amount that isn't a task, such as storage used. Use `Meter`.
 * - for a wait too short to read. Show nothing.
 *
 * @example
 * <Progress.Root value={percent}>
 *   <Progress.Label>Sending tickets</Progress.Label>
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
