import { Menu as Base } from '@base-ui/react/menu';
import { styled, trigger } from './styled';
import s from './menu.module.css';

export const Menu = {
  ...Base,
  Trigger: trigger(Base.Trigger, s.Button),
  Positioner: styled(Base.Positioner, s.Positioner),
  Popup: styled(Base.Popup, s.Popup),
  Item: styled(Base.Item, s.Item),
  Separator: styled(Base.Separator, s.Separator),
  Arrow: styled(Base.Arrow, s.Arrow),
  CheckboxItem: styled(Base.CheckboxItem, s.CheckboxItem),
  CheckboxItemIndicator: styled(Base.CheckboxItemIndicator, s.CheckboxItemIndicator),
  RadioItem: styled(Base.RadioItem, s.RadioItem),
  RadioItemIndicator: styled(Base.RadioItemIndicator, s.RadioItemIndicator),
  SubmenuTrigger: trigger(Base.SubmenuTrigger, s.SubmenuTrigger),
  GroupLabel: styled(Base.GroupLabel, s.GroupLabel),

  // Layout elements from the stock examples; not part of Base UI.
  CheckboxItemText: styled('span', s.CheckboxItemText),
  RadioItemText: styled('span', s.RadioItemText),
};
