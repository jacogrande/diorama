import { Checkbox as Base } from '@base-ui/react/checkbox';
import { styled } from './styled';
import s from './checkbox.module.css';

export const Checkbox = {
  ...Base,
  Root: styled(Base.Root, s.Checkbox),
  Indicator: styled(Base.Indicator, s.Indicator),

  // Layout elements from the stock examples; not part of Base UI.
  Label: styled('label', s.Label),
};
