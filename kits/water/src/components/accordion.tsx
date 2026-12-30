import * as React from 'react';
import { Accordion as Base } from '@base-ui/react/accordion';
import { Icon, type IconProps } from './icons';
import { styled, trigger } from './styled';
import s from './accordion.module.css';

/**
 * The mark at the end of a row: a plus that turns into a minus while its panel is open. Base UI
 * says which with an attribute on the trigger, so the mark reads it from the button it sits in.
 */
const Mark = React.forwardRef<SVGSVGElement, IconProps>((props, ref) => {
  const own = React.useRef<SVGSVGElement | null>(null);
  const [open, setOpen] = React.useState(false);
  // An item that starts open shows its minus at once. Only a change you make is animated.
  const [settled, setSettled] = React.useState(false);

  React.useLayoutEffect(() => {
    const button = own.current?.closest('button');
    if (!button) return undefined;
    const read = () => setOpen(button.hasAttribute('data-panel-open'));
    read();
    const watch = new MutationObserver(read);
    watch.observe(button, { attributes: true, attributeFilter: ['data-panel-open'] });
    return () => watch.disconnect();
  }, []);

  React.useEffect(() => setSettled(true), []);

  return (
    <Icon
      {...props}
      ref={(node) => {
        own.current = node;
        if (typeof ref === 'function') ref(node);
        else if (ref) ref.current = node;
      }}
      name={open ? 'minus' : 'plus'}
      morph={settled}
    />
  );
});
Mark.displayName = 'AccordionIcon';

/**
 * A ruled list of headings, each of which opens a panel of text below it.
 *
 * How it works: each `Item` has a `Header` with a `Trigger`, and a `Panel`. `Accordion.Icon` is
 * the mark at the end of a row: a plus that turns into a minus while the panel is open. The list
 * is 24rem wide and never changes width as it opens. Put the panel's text in `Accordion.Content`,
 * which fades and rises with the panel.
 *
 * Use it for several pieces of secondary detail that most people skip: questions and answers,
 * terms, advanced settings.
 *
 * Don't use it:
 * - for something everyone needs to read. Show it.
 * - for one section alone. Use `Collapsible`.
 * - to switch between views of one thing. Use `Tabs`.
 *
 * @example
 * <Accordion.Root>
 *   <Accordion.Item>
 *     <Accordion.Header>
 *       <Accordion.Trigger>
 *         Can I change my seat?
 *         <Accordion.Icon />
 *       </Accordion.Trigger>
 *     </Accordion.Header>
 *     <Accordion.Panel>
 *       <Accordion.Content>Yes, up to ten minutes before the train leaves.</Accordion.Content>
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
  Icon: styled(Mark, s.Icon),
  Content: styled('div', s.Content),
};
