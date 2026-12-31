import { PreviewCard as Base } from '@base-ui/react/preview-card';
import { styled, theme, trigger } from './styled';
import s from './preview-card.module.css';

export const PreviewCard = {
  ...Base,
  Trigger: trigger(Base.Trigger, theme.Link, s.Link),
  Popup: styled(Base.Popup, theme.Popup, s.Popup),
  Arrow: styled(Base.Arrow, theme.Arrow),

  // Layout elements from the stock examples; not part of Base UI.
  Paragraph: styled('p', s.Paragraph),
  PopupContent: styled('div', s.PopupContent),
  Image: styled('img', s.Image),
  Summary: styled('p', theme.Hint),
};
