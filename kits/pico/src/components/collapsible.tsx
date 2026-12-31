import { Collapsible as Base } from '@base-ui/react/collapsible';
import { PlusIcon } from './icons';
import { styled, trigger } from './styled';
import card from './accordion.module.css';
import s from './collapsible.module.css';

/**
 * One card that opens to show more below its heading.
 *
 * How it works: `Trigger` is the whole heading row, with `Collapsible.Icon` at its end: a plus
 * that turns into a cross while it is open. The `Panel` opens inside the same card.
 * `Collapsible.Content` stacks what is in it 6px apart. It looks like an `Accordion` with one
 * item.
 *
 * Use it for one piece of detail that most people don't need: earlier revisions, the full legal
 * text of a notice.
 *
 * Don't use it:
 * - for several sections in a row. Use `Accordion`.
 * - for something people have to read before they act. Show it.
 * - inside a `Card`. It is a card already.
 *
 * @example
 * <Collapsible.Root>
 *   <Collapsible.Trigger>
 *     Earlier revisions
 *     <Collapsible.Icon />
 *   </Collapsible.Trigger>
 *   <Collapsible.Panel>
 *     <Collapsible.Content>
 *       <div>Revision 2, 29 December</div>
 *       <div>Revision 1, 22 December</div>
 *     </Collapsible.Content>
 *   </Collapsible.Panel>
 * </Collapsible.Root>
 */
export const Collapsible = {
  ...Base,
  Root: styled(Base.Root, card.Accordion, s.Collapsible),
  Trigger: trigger(Base.Trigger, card.Trigger),
  Panel: styled(Base.Panel, card.Panel),

  // Layout elements from the stock examples; not part of Base UI.
  Icon: styled(PlusIcon, card.Icon),
  Content: styled('div', card.Content, s.Content),
};
