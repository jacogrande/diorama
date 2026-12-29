import { Tooltip as Base } from '@base-ui/react/tooltip';
import { styled, trigger } from './styled';
import s from './tooltip.module.css';

export const Tooltip = {
  ...Base,
  Trigger: trigger(Base.Trigger, s.Button),
  Popup: styled(Base.Popup, s.Popup),
  Arrow: styled(Base.Arrow, s.Arrow),

  // Layout elements from the stock examples; not part of Base UI.
  Panel: styled('div', s.Panel),
};
