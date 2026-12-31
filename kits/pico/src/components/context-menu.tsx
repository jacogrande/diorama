import { ContextMenu as Base } from '@base-ui/react/context-menu';
import { styled, theme, trigger } from './styled';
import area from './context-menu.module.css';
import s from './menu.module.css';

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
