import { ScrollArea as Base } from '@base-ui/react/scroll-area';
import { styled } from './styled';
import s from './scroll-area.module.css';

export const ScrollArea = {
  ...Base,
  Root: styled(Base.Root, s.ScrollArea),
  Viewport: styled(Base.Viewport, s.Viewport),
  Content: styled(Base.Content, s.Content),
  Scrollbar: styled(Base.Scrollbar, s.Scrollbar),
  Thumb: styled(Base.Thumb, s.Thumb),

  // Layout elements from the stock examples; not part of Base UI.
  Paragraph: styled('p', s.Paragraph),
};
