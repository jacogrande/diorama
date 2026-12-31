import { Drawer as Base } from '@base-ui/react/drawer';
import { styled, theme, trigger } from './styled';
import s from './drawer.module.css';

export const Drawer = {
  ...Base,
  Trigger: trigger(Base.Trigger, theme.Control),
  Backdrop: styled(Base.Backdrop, s.Backdrop),
  Viewport: styled(Base.Viewport, s.Viewport),
  Popup: styled(Base.Popup, s.Popup),
  Content: styled(Base.Content, s.Content),
  Title: styled(Base.Title, s.Title),
  Description: styled(Base.Description, theme.Hint, s.Description),
  Close: trigger(Base.Close, theme.Control),

  // Layout elements from the stock examples; not part of Base UI.
  Actions: styled('div', s.Actions),
};
