import { Slider as Base } from '@base-ui/react/slider';
import { styled } from './styled';
import s from './slider.module.css';
import labeled from './slider-labeled.module.css';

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
