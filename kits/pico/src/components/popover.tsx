import { Popover as Base } from '@base-ui/react/popover';
import { styled, theme, trigger } from './styled';
import s from './popover.module.css';

export const Popover = {
  ...Base,
  Trigger: trigger(Base.Trigger, theme.Control, s.IconButton),
  Popup: styled(Base.Popup, theme.Popup, s.Popup),
  Arrow: styled(Base.Arrow, theme.Arrow),
  Title: styled(Base.Title, theme.Label, s.Title),
  Description: styled(Base.Description, theme.Hint),
  Close: trigger(Base.Close, theme.Bare, s.Close),

  // Layout elements from the stock examples; not part of Base UI.
  Link: styled('a', theme.Link, s.Link),
};
