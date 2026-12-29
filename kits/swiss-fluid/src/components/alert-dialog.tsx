import { AlertDialog as Base } from '@base-ui/react/alert-dialog';
import { styled, trigger } from './styled';
import s from './alert-dialog.module.css';

export const AlertDialog = {
  ...Base,
  Trigger: trigger(Base.Trigger, s.Trigger),
  Backdrop: styled(Base.Backdrop, s.Backdrop),
  Popup: styled(Base.Popup, s.Popup),
  Title: styled(Base.Title, s.Title),
  Description: styled(Base.Description, s.Description),
  Close: trigger(Base.Close, s.Button),

  // Layout elements from the stock examples; not part of Base UI.
  Intro: styled('div', s.Intro),
  Actions: styled('div', s.Actions),
};
