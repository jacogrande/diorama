import { Progress as Base } from '@base-ui/react/progress';
import { styled } from './styled';
import s from './progress.module.css';

export const Progress = {
  ...Base,
  Root: styled(Base.Root, s.Progress),
  Label: styled(Base.Label, s.Label),
  Value: styled(Base.Value, s.Value),
  Track: styled(Base.Track, s.Track),
  Indicator: styled(Base.Indicator, s.Indicator),
};
