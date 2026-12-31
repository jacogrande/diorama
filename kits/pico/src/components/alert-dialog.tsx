import { AlertDialog as Base } from '@base-ui/react/alert-dialog';
import { styled, theme, trigger } from './styled';
import s from './dialog.module.css';

export const AlertDialog = {
  ...Base,
  Trigger: trigger(Base.Trigger, theme.Control, s.Red),
  Backdrop: styled(Base.Backdrop, s.Backdrop),
  Popup: styled(Base.Popup, s.Popup),
  Title: styled(Base.Title, s.Title),
  Description: styled(Base.Description, theme.Hint),
  Close: trigger(Base.Close, theme.Control, s.Red),

  // Layout elements from the stock examples; not part of Base UI.
  Intro: styled('div', s.Intro),
  Actions: styled('div', s.Actions),
};
