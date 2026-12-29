import { Meter as Base } from '@base-ui/react/meter';
import { styled } from './styled';
import s from './meter.module.css';

export const Meter = {
  ...Base,
  Root: styled(Base.Root, s.Meter),
  Label: styled(Base.Label, s.Label),
  Value: styled(Base.Value, s.Value),
  Track: styled(Base.Track, s.Track),
  Indicator: styled(Base.Indicator, s.Indicator),
};
