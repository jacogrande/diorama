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
