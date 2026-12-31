import { Slider as Base } from '@base-ui/react/slider';
import { styled } from './styled';
import s from './slider.module.css';
import labeled from './slider-labeled.module.css';

/**
 * A track with a thumb to drag, for a value where near enough is good enough.
 *
 * How it works: `Control` is the area you can press. It holds the `Track`, with an `Indicator` for
 * the filled part and a `Thumb`. For a slider with a name and a number above it, use `LabeledRoot`
 * and `LabeledControl` in place of `Root` and `Control`, with `Label` and `Value`. Two thumbs make
 * a range. It is 14rem wide.
 *
 * Use it for a value people set by feel, such as the zoom of a map or a range of years to search.
 *
 * Don't use it:
 * - for a number that goes on the record. Use `NumberField` or `Field`.
 * - to show a value that can't be changed. Use `Meter`.
 *
 * @example
 * <Slider.LabeledRoot defaultValue={60}>
 *   <Slider.Label>Map shading</Slider.Label>
 *   <Slider.Value />
 *   <Slider.LabeledControl>
 *     <Slider.Track>
 *       <Slider.Indicator />
 *       <Slider.Thumb />
 *     </Slider.Track>
 *   </Slider.LabeledControl>
 * </Slider.LabeledRoot>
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
