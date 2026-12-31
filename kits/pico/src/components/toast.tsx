import { Toast as Base } from '@base-ui/react/toast';
import { styled, theme, trigger } from './styled';
import s from './toast.module.css';

export const Toast = {
  ...Base,
  Viewport: styled(Base.Viewport, s.Viewport),
  Root: styled(Base.Root, s.Toast),
  Content: styled(Base.Content, s.Content),
  Title: styled(Base.Title, theme.Label, s.Title),
  Description: styled(Base.Description, theme.Hint),
  Close: trigger(Base.Close, theme.Bare, s.Close),
  Action: trigger(Base.Action, theme.Control),

  // Layout elements from the stock examples; not part of Base UI.
  Text: styled('div', s.Text),
};
