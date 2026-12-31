import { PreviewCard as Base } from '@base-ui/react/preview-card';
import { styled, theme, trigger } from './styled';
import s from './preview-card.module.css';

/**
 * A card that appears when you point at a link and shows where it goes.
 *
 * How it works: `Trigger` is a link in running text. Resting the pointer on it, or moving focus to
 * it, opens the `Popup` after a moment. `PreviewCard.PopupContent` stacks an `Image` and a
 * `Summary`, and is as wide as the image. `PreviewCard.Paragraph` is body text for the link to sit
 * in.
 *
 * Use it to preview a link: a site plan, a building, a map.
 *
 * Don't use it:
 * - for anything people need. It never opens on a touch screen.
 * - to hold buttons or a form. Use `Popover`.
 *
 * @example
 * <PreviewCard.Root>
 *   <PreviewCard.Paragraph>
 *     The hearing is about{' '}
 *     <PreviewCard.Trigger href="/parcels/18-quarry-road">18 Quarry Road</PreviewCard.Trigger>.
 *   </PreviewCard.Paragraph>
 *   <PreviewCard.Portal>
 *     <PreviewCard.Positioner sideOffset={8}>
 *       <PreviewCard.Popup>
 *         <PreviewCard.Arrow />
 *         <PreviewCard.PopupContent>
 *           <PreviewCard.Image width="224" height="150" src={plan} alt="Site plan" />
 *           <PreviewCard.Summary>Two storeys, with parking behind.</PreviewCard.Summary>
 *         </PreviewCard.PopupContent>
 *       </PreviewCard.Popup>
 *     </PreviewCard.Positioner>
 *   </PreviewCard.Portal>
 * </PreviewCard.Root>
 */
export const PreviewCard = {
  ...Base,
  Trigger: trigger(Base.Trigger, theme.Link, s.Link),
  Positioner: styled(Base.Positioner, theme.Layer),
  Popup: styled(Base.Popup, theme.Popup, s.Popup),
  Arrow: styled(Base.Arrow, theme.Arrow),

  // Layout elements from the stock examples; not part of Base UI.
  Paragraph: styled('p', s.Paragraph),
  PopupContent: styled('div', s.PopupContent),
  Image: styled('img', s.Image),
  Summary: styled('p', theme.Hint),
};
