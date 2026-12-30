import { Menu as BaseMenu } from '@base-ui/react/menu';
import { Menubar as Base } from '@base-ui/react/menubar';
import { styled, trigger } from './styled';
import s from './menubar.module.css';

/**
 * A row of menus across the top of a tool, as in a desktop app.
 *
 * How it works: put `MenubarMenu`s inside it. Once one is open, the pointer or the arrow keys
 * move along the row and open the next. Its triggers only fill, because they are packed in a row.
 *
 * Use it in a tool with many commands that sort into groups, such as File, Edit and View.
 *
 * Don't use it:
 * - for the navigation of a site. Use `NavigationMenu`.
 * - for a handful of commands. Use `Toolbar`, or buttons.
 *
 * @example
 * <Menubar>
 *   <MenubarMenu.Root>
 *     <MenubarMenu.Trigger>File</MenubarMenu.Trigger>
 *     <MenubarMenu.Portal>
 *       <MenubarMenu.Positioner sideOffset={6}>
 *         <MenubarMenu.Popup>
 *           <MenubarMenu.Item>New timetable</MenubarMenu.Item>
 *           <MenubarMenu.Item>Open</MenubarMenu.Item>
 *         </MenubarMenu.Popup>
 *       </MenubarMenu.Positioner>
 *     </MenubarMenu.Portal>
 *   </MenubarMenu.Root>
 * </Menubar>
 */
export const Menubar = styled(Base, s.Menubar);

/** `Menu` with the menubar's own styles. Use it for menus placed inside a `Menubar`. */
export const MenubarMenu = {
  ...BaseMenu,
  Trigger: trigger(BaseMenu.Trigger, s.MenuTrigger),
  Positioner: styled(BaseMenu.Positioner, s.MenuPositioner),
  Popup: styled(BaseMenu.Popup, s.MenuPopup),
  Item: styled(BaseMenu.Item, s.MenuItem),
  SubmenuTrigger: trigger(BaseMenu.SubmenuTrigger, s.SubmenuTrigger),
  Separator: styled(BaseMenu.Separator, s.MenuSeparator),
};
