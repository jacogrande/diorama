import { Popover as Base } from '@base-ui/react/popover';
import { styled, trigger } from './styled';
import s from './popover.module.css';

export const Popover = {
  ...Base,
  Trigger: trigger(Base.Trigger, s.IconButton),
  Popup: styled(Base.Popup, s.Popup),
  Arrow: styled(Base.Arrow, s.Arrow),
  Title: styled(Base.Title, s.Title),
  Description: styled(Base.Description, s.Description),
  Close: trigger(Base.Close, s.Close),

  // Layout elements from the stock examples; not part of Base UI.
  Link: styled('a', s.Link),
};
