import { Tooltip as Base } from '@base-ui/react/tooltip';
import { styled, trigger } from './styled';
import s from './tooltip.module.css';

/**
 * A small dark label that names a control while you point at it or focus it.
 *
 * How it works: `Trigger` is a round icon button. Put the `Root`s inside one `Tooltip.Provider`,
 * so that once one has shown, the next shows at once. `Tooltip.Panel` is the outlined pill that
 * frames a row of them. The `Popup` holds only words, and an `Arrow`.
 *
 * Use it to name a button that is only an icon, or to show its keyboard shortcut. Give the
 * button the same words as its `aria-label`.
 *
 * Don't use it:
 * - for anything people need in order to go on. It never shows on a touch screen.
 * - to hold a link or a button. Use `Popover`.
 * - for more than a few words.
 *
 * @example
 * <Tooltip.Provider>
 *   <Tooltip.Root>
 *     <Tooltip.Trigger aria-label="Download ticket">
 *       <DownloadIcon aria-hidden="true" />
 *     </Tooltip.Trigger>
 *     <Tooltip.Portal>
 *       <Tooltip.Positioner sideOffset={11}>
 *         <Tooltip.Popup>
 *           <Tooltip.Arrow />
 *           Download ticket
 *         </Tooltip.Popup>
 *       </Tooltip.Positioner>
 *     </Tooltip.Portal>
 *   </Tooltip.Root>
 * </Tooltip.Provider>
 */
export const Tooltip = {
  ...Base,
  Trigger: trigger(Base.Trigger, s.Button),
  Popup: styled(Base.Popup, s.Popup),
  Arrow: styled(Base.Arrow, s.Arrow),

  // Layout elements from the stock examples; not part of Base UI.
  Panel: styled('div', s.Panel),
};
