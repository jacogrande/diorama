import { ContextMenu as Base } from '@base-ui/react/context-menu';
import { styled, trigger } from './styled';
import s from './context-menu.module.css';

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
