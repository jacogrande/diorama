import { Accordion as Base } from '@base-ui/react/accordion';
import { PlusIcon } from './icons';
import { styled, trigger } from './styled';
import s from './accordion.module.css';

/**
 * A card of headings, each of which opens a panel of text below it.
 *
 * How it works: each `Item` has a `Header` with a `Trigger`, and a `Panel`. `Accordion.Icon` is
 * the plus at the end of a row, which turns into a cross while the panel is open. Put the panel's
 * text in `Accordion.Content`. One panel is open at a time unless `Root` has `multiple`. The card
 * is at most 20rem wide: pass a `className` to `Root` to change that.
 *
 * Use it for several pieces of detail that most people skip: questions about a permit, the terms
 * of a hall booking, the rules for public comment.
 *
 * Don't use it:
 * - for something people have to read before they act. Show it.
 * - for one section alone. Use `Collapsible`.
 * - to switch between views of one record. Use `Tabs`.
 * - inside a `Card`. It is a card already.
 *
 * @example
 * <Accordion.Root>
 *   <Accordion.Item>
 *     <Accordion.Header>
 *       <Accordion.Trigger>
 *         Who can speak at a hearing?
 *         <Accordion.Icon />
 *       </Accordion.Trigger>
 *     </Accordion.Header>
 *     <Accordion.Panel>
 *       <Accordion.Content>Anyone who lives, works or owns land in the town.</Accordion.Content>
 *     </Accordion.Panel>
 *   </Accordion.Item>
 * </Accordion.Root>
 */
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
