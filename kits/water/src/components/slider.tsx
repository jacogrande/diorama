import { Slider as Base } from '@base-ui/react/slider';
import { styled } from './styled';
import s from './slider.module.css';
import labeled from './slider-labeled.module.css';

/**
 * A thumb you drag along a channel to set a value in a range.
 *
 * How it works: `Control` holds the `Track`, the `Indicator` is the ink up to the `Thumb`, and
 * the arrow keys move it by `step`. Give the thumb an `aria-label`. For a label and a printed
 * value above it, use `LabeledRoot` and `LabeledControl` in place of `Root` and `Control`, with
 * `Label` and `Value`. An array as the value gives a range with two thumbs.
 *
 * Use it where the feel matters more than the figure: volume, text size, a price range.
 *
 * Don't use it:
 * - for an exact number. Use `NumberField`.
 * - to show an amount. Use `Meter` or `Progress`.
 *
 * @example
 * <Slider.Root defaultValue={16} min={12} max={24}>
 *   <Slider.Control>
 *     <Slider.Track>
 *       <Slider.Indicator />
 *       <Slider.Thumb aria-label="Text size" />
 *     </Slider.Track>
 *   </Slider.Control>
 * </Slider.Root>
 */
export const Slider = {
  ...Base,
  Control: styled(Base.Control, s.Control),
  Track: styled(Base.Track, s.Track),
  Indicator: styled(Base.Indicator, s.Indicator),
  Thumb: styled(Base.Thumb, s.Thumb),
  Label: styled(Base.Label, labeled.Label),
  Value: styled(Base.Value, labeled.Value),

  // Root and Control as styled in the stock labeled example. Use them with Label and Value.
  LabeledRoot: styled(Base.Root, labeled.Root),
  LabeledControl: styled(Base.Control, labeled.Control),
};
