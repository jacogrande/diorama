import { Menu as BaseMenu } from '@base-ui/react/menu';
import { Menubar as Base } from '@base-ui/react/menubar';
import { styled, theme, trigger } from './styled';
import s from './menu.module.css';
import bar from './menubar.module.css';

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
