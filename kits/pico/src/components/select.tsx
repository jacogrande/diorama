import { Select as Base } from '@base-ui/react/select';
import { styled, theme, trigger } from './styled';
import s from './select.module.css';

export const Select = {
  ...Base,
  Label: styled(Base.Label, theme.Label),
  Trigger: trigger(Base.Trigger, theme.Control, s.Select),
  Value: styled(Base.Value, s.Value),
  Positioner: styled(Base.Positioner, s.Positioner),
  Popup: styled(Base.Popup, theme.Popup, s.Popup),
  ScrollUpArrow: styled(Base.ScrollUpArrow, s.ScrollArrow),
  List: styled(Base.List, s.List),
  Item: styled(Base.Item, theme.Row, s.Item),
  ItemIndicator: styled(Base.ItemIndicator, s.ItemIndicator),
  ItemText: styled(Base.ItemText, s.ItemText),
  ScrollDownArrow: styled(Base.ScrollDownArrow, s.ScrollArrow),
  Group: styled(Base.Group, s.Group),
  GroupLabel: styled(Base.GroupLabel, s.GroupLabel),
  Separator: styled(Base.Separator, s.Separator),

  // Layout elements from the stock examples; not part of Base UI.
  Field: styled('div', s.Field),
};
