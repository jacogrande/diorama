import { Collapsible as Base } from '@base-ui/react/collapsible';
import { CaretRightIcon } from './icons';
import { styled, theme, trigger } from './styled';
import s from './collapsible.module.css';

export const Collapsible = {
  ...Base,
  Root: styled(Base.Root, s.Collapsible),
  Trigger: trigger(Base.Trigger, theme.Control, s.Trigger),
  Panel: styled(Base.Panel, s.Panel),

  // Layout elements from the stock examples; not part of Base UI.
  Icon: styled(CaretRightIcon, s.Icon),
  Content: styled('div', s.Content),
};
