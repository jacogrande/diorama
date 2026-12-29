import { PreviewCard as Base } from '@base-ui/react/preview-card';
import { styled, trigger } from './styled';
import s from './preview-card.module.css';

export const PreviewCard = {
  ...Base,
  Trigger: trigger(Base.Trigger, s.Link),
  Popup: styled(Base.Popup, s.Popup),
  Arrow: styled(Base.Arrow, s.Arrow),

  // Layout elements from the stock examples; not part of Base UI.
  Paragraph: styled('p', s.Paragraph),
  PopupContent: styled('div', s.PopupContent),
  Image: styled('img', s.Image),
  Summary: styled('p', s.Summary),
};
