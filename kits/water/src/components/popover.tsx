import { Popover as Base } from '@base-ui/react/popover';
import { styled, trigger } from './styled';
import s from './popover.module.css';

/**
 * A small sheet that opens from a button and points back at it.
 *
 * How it works: `Trigger` is a round icon button, which fills but does not grow. The `Popup`
 * grows out of it, with an `Arrow`, a short shadow, a `Title` and a `Description`.
 * `Popover.Link` is a link in the kit's style, and `Close` is a small button in the corner. The
 * page behind stays usable.
 *
 * Use it for extra detail about one thing, or a few controls that belong to it: what a fee
 * covers, a date to pick, sharing options.
 *
 * Don't use it:
 * - for something people must read. Put it on the page.
 * - to name an icon button. Use `Tooltip`.
 * - for a list of actions. Use `Menu`.
 * - for a question that must be answered. Use `Dialog`.
 *
 * @example
 * <Popover.Root>
 *   <Popover.Trigger aria-label="About this fare">
 *     <InfoIcon />
 *   </Popover.Trigger>
 *   <Popover.Portal>
 *     <Popover.Positioner sideOffset={8}>
 *       <Popover.Popup>
 *         <Popover.Arrow />
 *         <Popover.Title>Flexible fare</Popover.Title>
 *         <Popover.Description>Change the date once for free.</Popover.Description>
 *       </Popover.Popup>
 *     </Popover.Positioner>
 *   </Popover.Portal>
 * </Popover.Root>
 */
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
