import { ContextMenu as Base } from '@base-ui/react/context-menu';
import { styled, theme, trigger } from './styled';
import area from './context-menu.module.css';
import s from './menu.module.css';

/**
 * A menu that opens where you right click, or press and hold, on an area.
 *
 * How it works: `Trigger` is the area, not a button. By default it is a tinted box up to 16rem
 * wide, so pass a `className` to fit it to what you wrap. The rest is as in `Menu`: items,
 * separators and submenus. A nested menu uses `SubmenuPopup`.
 *
 * Use it for shortcuts to actions on the thing under the pointer, such as a file or a day in a
 * calendar.
 *
 * Don't use it as the only way to reach an action. Nothing shows that it is there, and it is hard
 * to find on a touch screen. Offer the same actions in a `Menu` or as buttons.
 *
 * @example
 * <ContextMenu.Root>
 *   <ContextMenu.Trigger>Site plan, 18 Quarry Road</ContextMenu.Trigger>
 *   <ContextMenu.Portal>
 *     <ContextMenu.Positioner>
 *       <ContextMenu.Popup>
 *         <ContextMenu.Item>Download</ContextMenu.Item>
 *         <ContextMenu.Item>Replace file</ContextMenu.Item>
 *         <ContextMenu.Separator />
 *         <ContextMenu.Item>Remove file</ContextMenu.Item>
 *       </ContextMenu.Popup>
 *     </ContextMenu.Positioner>
 *   </ContextMenu.Portal>
 * </ContextMenu.Root>
 */
export const ContextMenu = {
  ...Base,
  Trigger: trigger(Base.Trigger, area.Trigger),
  Positioner: styled(Base.Positioner, s.Positioner),
  Popup: styled(Base.Popup, theme.Popup, s.Popup),
  Item: styled(Base.Item, theme.Row, s.Item),
  Separator: styled(Base.Separator, s.Separator),
  SubmenuTrigger: trigger(Base.SubmenuTrigger, theme.Row, s.SubmenuTrigger),

  /** Popup styles for a nested submenu. */
  SubmenuPopup: styled(Base.Popup, theme.Popup, s.Popup),
};
