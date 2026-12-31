import { Accordion as Base } from '@base-ui/react/accordion';
import { PlusIcon } from './icons';
import { styled, trigger } from './styled';
import s from './accordion.module.css';

export const Accordion = {
  ...Base,
  Root: styled(Base.Root, s.Accordion),
  Item: styled(Base.Item, s.Item),
  Header: styled(Base.Header, s.Header),
  Trigger: trigger(Base.Trigger, s.Trigger),
  Panel: styled(Base.Panel, s.Panel),

  // Layout elements from the stock examples; not part of Base UI.
  Icon: styled(PlusIcon, s.Icon),
  Content: styled('div', s.Content),
};
