import { ContextMenu as Base } from '@base-ui/react/context-menu';
import { styled, trigger } from './styled';
import s from './context-menu.module.css';

/**
 * A menu that opens where you right click, or press and hold, on an area.
 *
 * How it works: `Trigger` is the area, not a button. The rest is as in `Menu`: items, separators
 * and submenus in a sheet, with one blob of ink that travels between rows.
 *
 * Use it for shortcuts to actions on the thing under the pointer, such as a row or a file.
 *
 * Don't use it as the only way to reach an action. Nothing shows that it is there, and it is hard
 * to find on a touch screen. Offer the same actions in a `Menu` or as buttons.
 *
 * @example
 * <ContextMenu.Root>
 *   <ContextMenu.Trigger>{row}</ContextMenu.Trigger>
 *   <ContextMenu.Portal>
 *     <ContextMenu.Positioner>
 *       <ContextMenu.Popup>
 *         <ContextMenu.Item>Change seat</ContextMenu.Item>
 *         <ContextMenu.Separator />
 *         <ContextMenu.Item>Cancel booking</ContextMenu.Item>
 *       </ContextMenu.Popup>
 *     </ContextMenu.Positioner>
 *   </ContextMenu.Portal>
 * </ContextMenu.Root>
 */
export const ContextMenu = {
  ...Base,
  Trigger: trigger(Base.Trigger, s.Trigger),
  Positioner: styled(Base.Positioner, s.Positioner),
  Popup: styled(Base.Popup, s.Popup),
  Item: styled(Base.Item, s.Item),
  Separator: styled(Base.Separator, s.Separator),
  SubmenuTrigger: trigger(Base.SubmenuTrigger, s.SubmenuTrigger),

  /** Popup styles for a nested submenu. */
  SubmenuPopup: styled(Base.Popup, s.SubmenuPopup),
};
