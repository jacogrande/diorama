import { Collapsible as Base } from '@base-ui/react/collapsible';
import { CaretRightIcon } from './icons';
import { styled, trigger } from './styled';
import s from './collapsible.module.css';

/**
 * One heading that shows and hides what is under it.
 *
 * How it works: `Trigger` is a row with a caret, `Collapsible.Icon`, that turns as the `Panel`
 * opens. Put the panel's content in `Collapsible.Content`. Base UI's `defaultOpen` and `open`
 * decide where it starts.
 *
 * Use it for one piece of optional detail: recovery codes, the full text of an error, extra
 * options in a form.
 *
 * Don't use it:
 * - for several in a row. Use `Accordion`.
 * - to hide something people need in order to finish the task.
 *
 * @example
 * <Collapsible.Root>
 *   <Collapsible.Trigger>
 *     Fare rules
 *     <Collapsible.Icon />
 *   </Collapsible.Trigger>
 *   <Collapsible.Panel>
 *     <Collapsible.Content>Valid on the booked train only.</Collapsible.Content>
 *   </Collapsible.Panel>
 * </Collapsible.Root>
 */
export const Collapsible = {
  ...Base,
  Root: styled(Base.Root, s.Collapsible),
  Trigger: trigger(Base.Trigger, s.Trigger),
  Panel: styled(Base.Panel, s.Panel),

  // Layout elements from the stock examples; not part of Base UI.
  Icon: styled(CaretRightIcon, s.Icon),
  Content: styled('div', s.Content),
};
