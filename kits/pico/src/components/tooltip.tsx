import { Tooltip as Base } from '@base-ui/react/tooltip';
import { styled, theme, trigger } from './styled';
import s from './tooltip.module.css';

export const Tooltip = {
  ...Base,
  Trigger: trigger(Base.Trigger, theme.Bare),
  Popup: styled(Base.Popup, s.Popup),
  Arrow: styled(Base.Arrow, theme.Arrow, s.Arrow),

  // Layout elements from the stock examples; not part of Base UI.
  Panel: styled('div', theme.Track),
};
