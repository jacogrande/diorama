import { Menu as BaseMenu } from '@base-ui/react/menu';
import { Menubar as Base } from '@base-ui/react/menubar';
import { styled, trigger } from './styled';
import s from './menubar.module.css';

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
