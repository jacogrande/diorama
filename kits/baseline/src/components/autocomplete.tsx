import { Autocomplete as Base } from '@base-ui/react/autocomplete';
import { styled } from './styled';
import s from './autocomplete.module.css';

export const Autocomplete = {
  ...Base,
  Input: styled(Base.Input, s.Input),
  Positioner: styled(Base.Positioner, s.Positioner),
  Popup: styled(Base.Popup, s.Popup),
  List: styled(Base.List, s.List),
  Item: styled(Base.Item, s.Item),
  Group: styled(Base.Group, s.Group),
  GroupLabel: styled(Base.GroupLabel, s.GroupLabel),

  // Layout elements from the stock examples; not part of Base UI.
  Label: styled('label', s.Label),
  EmptyMessage: styled('div', s.Empty),
};
