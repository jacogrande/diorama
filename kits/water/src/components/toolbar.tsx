import { Select } from '@base-ui/react/select';
import { Toggle as BaseToggle } from '@base-ui/react/toggle';
import { ToggleGroup } from '@base-ui/react/toggle-group';
import { Toolbar as Base } from '@base-ui/react/toolbar';
import { styled } from './styled';
import s from './toolbar.module.css';

const Button = styled(Base.Button, s.Button);

// A toolbar button that is also a toggle or select trigger. Both render the unstyled Base UI
// part so that only the toolbar's button styles apply.
function Toggle(props: Omit<Base.Button.Props, 'value'> & { value?: string }) {
  return <Button {...(props as Base.Button.Props)} render={<BaseToggle />} />;
}

function SelectTrigger(props: Base.Button.Props) {
  return <Button {...props} render={<Select.Trigger />} />;
}

/**
 * One outlined row of commands for the thing below it.
 *
 * How it works: `Root` holds a `Button`, a `Toolbar.Toggle`, a `Toolbar.ToggleGroup`, a `Link`
 * or a `Toolbar.SelectTrigger`, with a `Separator` or a `Group` between sets. Tab enters the row
 * once, and the arrow keys move along it. Everything in it only fills under the pointer, and
 * ripples inside the outline.
 *
 * Use it above an editor, a table or a canvas, for the commands that act on it.
 *
 * Don't use it:
 * - for the main actions of a page, such as Save. Use `Button`.
 * - for navigation. Use `NavigationMenu` or links.
 *
 * @example
 * <Toolbar.Root>
 *   <Toolbar.ToggleGroup aria-label="Style">
 *     <Toolbar.Toggle aria-label="Bold" value="bold">
 *       <BoldIcon />
 *     </Toolbar.Toggle>
 *     <Toolbar.Toggle aria-label="Italic" value="italic">
 *       <ItalicIcon />
 *     </Toolbar.Toggle>
 *   </Toolbar.ToggleGroup>
 *   <Toolbar.Separator />
 *   <Toolbar.Button>Insert a stop</Toolbar.Button>
 * </Toolbar.Root>
 */
export const Toolbar = {
  ...Base,
  Root: styled(Base.Root, s.Toolbar),
  Button,
  Separator: styled(Base.Separator, s.Separator),
  Group: styled(Base.Group, s.Group),
  Link: styled(Base.Link, s.Link),

  // Combinations from the stock example; not part of Base UI.
  Toggle,
  ToggleGroup: styled(ToggleGroup, s.Group),
  SelectTrigger,
};
