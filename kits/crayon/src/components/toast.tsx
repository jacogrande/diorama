import { Toast as Base } from '@base-ui/react/toast';
import { styled, trigger } from './styled';
import s from './toast.module.css';

export const Toast = {
  ...Base,
  Viewport: styled(Base.Viewport, s.Viewport),
  Root: styled(Base.Root, s.Toast),
  Content: styled(Base.Content, s.Content),
  Title: styled(Base.Title, s.Title),
  Description: styled(Base.Description, s.Description),
  Close: trigger(Base.Close, s.Close),
  Action: trigger(Base.Action, s.UndoButton),

  // Layout elements from the stock examples; not part of Base UI.
  Text: styled('div', s.Text),
};
