import { PreviewCard as Base } from '@base-ui/react/preview-card';
import { styled, trigger } from './styled';
import s from './preview-card.module.css';

/**
 * A card that appears when you point at a link and shows where it goes.
 *
 * How it works: `Trigger` is a link in running text. Resting the pointer on it, or moving focus
 * to it, opens the `Popup` after a moment. `PreviewCard.PopupContent` stacks an `Image` and a
 * `Summary`, and `PreviewCard.Paragraph` is body text for the link to sit in.
 *
 * Use it to preview a link: a person, a page, a booking.
 *
 * Don't use it:
 * - for anything people need. It never opens on a touch screen.
 * - to hold buttons or a form. Use `Popover`.
 *
 * @example
 * <PreviewCard.Root>
 *   <PreviewCard.Paragraph>
 *     Change at <PreviewCard.Trigger href="/stations/ipswich">Ipswich</PreviewCard.Trigger>.
 *   </PreviewCard.Paragraph>
 *   <PreviewCard.Portal>
 *     <PreviewCard.Positioner sideOffset={8}>
 *       <PreviewCard.Popup>
 *         <PreviewCard.Arrow />
 *         <PreviewCard.PopupContent>
 *           <PreviewCard.Summary>Four platforms, with step-free access.</PreviewCard.Summary>
 *         </PreviewCard.PopupContent>
 *       </PreviewCard.Popup>
 *     </PreviewCard.Positioner>
 *   </PreviewCard.Portal>
 * </PreviewCard.Root>
 */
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
