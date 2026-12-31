import { Menu as Base } from '@base-ui/react/menu';
import { styled, theme, trigger } from './styled';
import s from './menu.module.css';

export const Menu = {
  ...Base,
  Trigger: trigger(Base.Trigger, theme.Control),
  Positioner: styled(Base.Positioner, s.Positioner),
  Popup: styled(Base.Popup, theme.Popup, s.Popup),
  Item: styled(Base.Item, theme.Row, s.Item),
  Separator: styled(Base.Separator, s.Separator),
  Arrow: styled(Base.Arrow, theme.Arrow),
  CheckboxItem: styled(Base.CheckboxItem, theme.Row, s.ChoiceItem),
  CheckboxItemIndicator: styled(Base.CheckboxItemIndicator, s.ChoiceIndicator),
  RadioItem: styled(Base.RadioItem, theme.Row, s.ChoiceItem),
  RadioItemIndicator: styled(Base.RadioItemIndicator, s.ChoiceIndicator),
  SubmenuTrigger: trigger(Base.SubmenuTrigger, theme.Row, s.SubmenuTrigger),
  GroupLabel: styled(Base.GroupLabel, s.GroupLabel),

  // Layout elements from the stock examples; not part of Base UI.
  CheckboxItemText: styled('span', s.ChoiceText),
  RadioItemText: styled('span', s.ChoiceText),
};
