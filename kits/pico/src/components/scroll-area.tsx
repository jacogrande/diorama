import { ScrollArea as Base } from '@base-ui/react/scroll-area';
import { styled } from './styled';
import s from './scroll-area.module.css';

/**
 * A box that scrolls what is in it, with the kit's thin scrollbar.
 *
 * How it works: `Root` is the box, and it looks like a card. `Viewport` scrolls and `Content`
 * holds what is in it. The `Scrollbar` and its `Thumb` show while you scroll or point at the box.
 * `ScrollArea.Paragraph` is body text. It comes 24rem wide and 8.5rem tall: pass a `className` or
 * a `style` to size it.
 *
 * Use it for a long thing inside a fixed space: the terms of a booking, a log of changes.
 *
 * Don't use it:
 * - for the page itself. Let the page scroll.
 * - round a wide `Table`. A plain `overflow-x: auto` is enough.
 * - inside another scrolling box.
 *
 * @example
 * <ScrollArea.Root>
 *   <ScrollArea.Viewport>
 *     <ScrollArea.Content>
 *       <ScrollArea.Paragraph>{terms}</ScrollArea.Paragraph>
 *     </ScrollArea.Content>
 *   </ScrollArea.Viewport>
 *   <ScrollArea.Scrollbar>
 *     <ScrollArea.Thumb />
 *   </ScrollArea.Scrollbar>
 * </ScrollArea.Root>
 */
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
