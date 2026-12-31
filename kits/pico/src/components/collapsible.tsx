import { Collapsible as Base } from '@base-ui/react/collapsible';
import { PlusIcon } from './icons';
import { styled, trigger } from './styled';
import card from './accordion.module.css';
import s from './collapsible.module.css';

export const Collapsible = {
  ...Base,
  Root: styled(Base.Root, card.Accordion, s.Collapsible),
  Trigger: trigger(Base.Trigger, card.Trigger),
  Panel: styled(Base.Panel, card.Panel),

  // Layout elements from the stock examples; not part of Base UI.
  Icon: styled(PlusIcon, card.Icon),
  Content: styled('div', card.Content, s.Content),
};
