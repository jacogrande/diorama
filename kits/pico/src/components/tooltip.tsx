import { Tooltip as Base } from '@base-ui/react/tooltip';
import { styled, theme, trigger } from './styled';
import s from './tooltip.module.css';

/**
 * A small dark label that names a control while you point at it or focus it.
 *
 * How it works: `Trigger` is a flat icon button. Put the `Root`s inside one `Tooltip.Provider`, so
 * that once one has shown, the next shows at once. `Tooltip.Panel` is a groove that holds a row of
 * them. The `Popup` holds only words, and an `Arrow`. It is the one dark surface in the kit, so it
 * never looks like something to press.
 *
 * Use it to name a button that is only an icon, or to show its keyboard shortcut. Give the button
 * the same words as its `aria-label`.
 *
 * Don't use it:
 * - for anything people need in order to go on. It never shows on a touch screen.
 * - to hold a link or a button. Use `Popover`.
 * - for more than a few words.
 *
 * @example
 * <Tooltip.Provider>
 *   <Tooltip.Root>
 *     <Tooltip.Trigger aria-label="Print agenda">
 *       <PrinterIcon size={16} aria-hidden />
 *     </Tooltip.Trigger>
 *     <Tooltip.Portal>
 *       <Tooltip.Positioner sideOffset={8}>
 *         <Tooltip.Popup>
 *           <Tooltip.Arrow />
 *           Print agenda
 *         </Tooltip.Popup>
 *       </Tooltip.Positioner>
 *     </Tooltip.Portal>
 *   </Tooltip.Root>
 * </Tooltip.Provider>
 */
export const Tooltip = {
  ...Base,
  Trigger: trigger(Base.Trigger, theme.Bare),
  Positioner: styled(Base.Positioner, theme.Layer),
  Popup: styled(Base.Popup, s.Popup),
  Arrow: styled(Base.Arrow, theme.Arrow, s.Arrow),

  // Layout elements from the stock examples; not part of Base UI.
  Panel: styled('div', theme.Track),
};
