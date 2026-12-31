import { Combobox as Base } from '@base-ui/react/combobox';
import { styled, theme, trigger } from './styled';
import s from './combobox.module.css';
import chips from './combobox-chips.module.css';

export const Combobox = {
  ...Base,
  InputGroup: styled(Base.InputGroup, theme.Well, s.InputGroup),
  Input: styled(Base.Input, theme.Inner, s.Input),
  Clear: styled(Base.Clear, theme.Bare, s.Button),
  Trigger: trigger(Base.Trigger, theme.Bare, s.Button),
  Positioner: styled(Base.Positioner, s.Positioner),
  Popup: styled(Base.Popup, theme.Popup, s.Popup),
  List: styled(Base.List, s.List),
  Item: styled(Base.Item, theme.Row, s.Item),
  ItemIndicator: styled(Base.ItemIndicator, s.ItemIndicator),
  Group: styled(Base.Group, s.Group),
  GroupLabel: styled(Base.GroupLabel, s.GroupLabel),
  Chips: styled(Base.Chips, chips.Chips),
  Chip: styled(Base.Chip, chips.Chip),
  ChipRemove: styled(Base.ChipRemove, chips.ChipRemove),

  // InputGroup and Input as styled in the stock multi-select example. Use them around Chips.
  ChipsInputGroup: styled(Base.InputGroup, theme.Well, chips.InputGroup),
  ChipsInput: styled(Base.Input, theme.Inner, chips.Input),

  // Layout elements from the stock examples; not part of Base UI.
  Field: styled('div', theme.Label, s.Label),
  ActionButtons: styled('div', s.ActionButtons),
  EmptyMessage: styled('div', s.Empty),
  ItemText: styled('span', s.ItemText),
};
