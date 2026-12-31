import { Popover as Base } from '@base-ui/react/popover';
import { styled, theme, trigger } from './styled';
import s from './popover.module.css';

/**
 * A small panel that opens from a button and points back at it.
 *
 * How it works: `Trigger` is a square icon button. For one with words, pass `render={<Button
 * data-tone="quiet" />}` and a `className` that sets its width. The `Popup` has an `Arrow`, a
 * `Title` and a `Description`. `Popover.Link` is a link in the kit's style, and `Close` is a small
 * button in the corner. The page behind stays usable.
 *
 * Use it for extra detail about one thing, or a few controls that belong to it: what a fee covers,
 * why an item was held.
 *
 * Don't use it:
 * - for something people must read. Put it on the page.
 * - to name an icon button. Use `Tooltip`.
 * - for a list of actions. Use `Menu`.
 * - for a question that must be answered. Use `Dialog`.
 *
 * @example
 * <Popover.Root>
 *   <Popover.Trigger aria-label="About this fee">
 *     <InfoIcon />
 *   </Popover.Trigger>
 *   <Popover.Portal>
 *     <Popover.Positioner sideOffset={8}>
 *       <Popover.Popup>
 *         <Popover.Arrow />
 *         <Popover.Title>Street closure deposit</Popover.Title>
 *         <Popover.Description>You get it back when the barriers are returned.</Popover.Description>
 *       </Popover.Popup>
 *     </Popover.Positioner>
 *   </Popover.Portal>
 * </Popover.Root>
 */
export const Popover = {
  ...Base,
  Trigger: trigger(Base.Trigger, theme.Control, s.IconButton),
  Positioner: styled(Base.Positioner, theme.Layer),
  Popup: styled(Base.Popup, theme.Popup, s.Popup),
  Arrow: styled(Base.Arrow, theme.Arrow),
  Title: styled(Base.Title, theme.Label, s.Title),
  Description: styled(Base.Description, theme.Hint),
  Close: trigger(Base.Close, theme.Bare, s.Close),

  // Layout elements from the stock examples; not part of Base UI.
  Link: styled('a', theme.Link, s.Link),
};
