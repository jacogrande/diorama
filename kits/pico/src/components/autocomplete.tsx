import { Autocomplete as Base } from '@base-ui/react/autocomplete';
import { styled, theme } from './styled';
import s from './autocomplete.module.css';

export const Autocomplete = {
  ...Base,
  Input: styled(Base.Input, theme.Well, s.Input),
  Positioner: styled(Base.Positioner, s.Positioner),
  Popup: styled(Base.Popup, theme.Popup, s.Popup),
  List: styled(Base.List, s.List),
  Item: styled(Base.Item, theme.Row),
  Group: styled(Base.Group, s.Group),
  GroupLabel: styled(Base.GroupLabel, s.GroupLabel),

  // Layout elements from the stock examples; not part of Base UI.
  Label: styled('label', theme.Label, s.Label),
  EmptyMessage: styled('div', s.Empty),
};
