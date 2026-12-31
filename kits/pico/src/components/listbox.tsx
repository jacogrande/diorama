// Base UI ships Listbox as a preview, so its API may still change.
import { ListboxPreview as Base } from '@base-ui/react/listbox';
import { styled, theme } from './styled';
import s from './listbox.module.css';

export const Listbox = {
  ...Base,
  Label: styled(Base.Label, theme.Label),
  List: styled(Base.List, s.List),
  Item: styled(Base.Item, theme.Row, s.Item),
  ItemIndicator: styled(Base.ItemIndicator, s.ItemIndicator),
  Group: styled(Base.Group, s.Group),
  GroupLabel: styled(Base.GroupLabel, s.GroupLabel),

  // Layout elements from the stock examples; not part of Base UI.
  Panel: styled('div', s.Panel),
  Header: styled('div', s.Header),
  ItemText: styled('span', s.ItemText),
};
