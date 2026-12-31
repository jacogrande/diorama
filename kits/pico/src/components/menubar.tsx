import { Menu as BaseMenu } from '@base-ui/react/menu';
import { Menubar as Base } from '@base-ui/react/menubar';
import { styled, theme, trigger } from './styled';
import s from './menu.module.css';
import bar from './menubar.module.css';

/**
 * A row of menus across the top of a tool, as in a desktop app.
 *
 * How it works: it is a groove that holds menus, each a `Menu.Root` with the parts of
 * `MenubarMenu` inside. Once one is open, the pointer or the arrow keys move along the row and
 * open the next.
 *
 * Use it in a tool with many commands that sort into groups, such as an editor for ordinances or a
 * map.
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
 *       <MenubarMenu.Positioner sideOffset={4}>
 *         <MenubarMenu.Popup>
 *           <MenubarMenu.Item>New ordinance</MenubarMenu.Item>
 *           <MenubarMenu.Item>Open</MenubarMenu.Item>
 *         </MenubarMenu.Popup>
 *       </MenubarMenu.Positioner>
 *     </MenubarMenu.Portal>
 *   </MenubarMenu.Root>
 * </Menubar>
 */
export const Menubar = styled(Base, theme.Track, bar.Menubar);

/** `Menu` with the menubar's own styles. Use it for menus placed inside a `Menubar`. */
export const MenubarMenu = {
  ...BaseMenu,
  Trigger: trigger(BaseMenu.Trigger, theme.Bare, bar.MenuTrigger),
  Positioner: styled(BaseMenu.Positioner, s.Positioner),
  Popup: styled(BaseMenu.Popup, theme.Popup, s.Popup),
  Item: styled(BaseMenu.Item, theme.Row, s.Item),
  SubmenuTrigger: trigger(BaseMenu.SubmenuTrigger, theme.Row, s.SubmenuTrigger),
  Separator: styled(BaseMenu.Separator, s.Separator),
};
