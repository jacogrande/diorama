import { Switch as Base } from '@base-ui/react/switch';
import { styled } from './styled';
import s from './switch.module.css';

export const Switch = {
  ...Base,
  Root: styled(Base.Root, s.Switch),
  Thumb: styled(Base.Thumb, s.Thumb),

  // Layout elements from the stock examples; not part of Base UI.
  Label: styled('label', s.Label),
};
