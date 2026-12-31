import { Select } from '@base-ui/react/select';
import { Toggle as BaseToggle } from '@base-ui/react/toggle';
import { ToggleGroup } from '@base-ui/react/toggle-group';
import { Toolbar as Base } from '@base-ui/react/toolbar';
import { styled, theme } from './styled';
import s from './toolbar.module.css';

const Button = styled(Base.Button, theme.Bare, s.Button);
const ToggleButton = styled(Base.Button, theme.Bare, s.Button, theme.Chosen);

// A toolbar button that is also a toggle or select trigger. Both render the unstyled Base UI
// part so that only the toolbar's button styles apply.
function Toggle(props: Omit<Base.Button.Props, 'value'> & { value?: string }) {
  return <ToggleButton {...(props as Base.Button.Props)} render={<BaseToggle />} />;
}

function SelectTrigger(props: Base.Button.Props) {
  return <Button {...props} render={<Select.Trigger />} />;
}

/**
 * One groove of commands for the thing below it.
 *
 * How it works: `Root` holds a `Button`, a `Toolbar.Toggle`, a `Toolbar.ToggleGroup`, a `Link` or
 * a `Toolbar.SelectTrigger`, with a `Separator` or a `Group` between sets. Tab enters the row
 * once, and the arrow keys move along it. A toggle that is on fills with indigo. The groove is up
 * to 37.5rem wide, and wraps when it has to.
 *
 * Use it above an editor, a document or a map, for the commands that act on it.
 *
 * Don't use it:
 * - for the main actions of a page, such as Publish. Use `Button`, at the right of the page's
 *   title.
 * - for navigation. Use links.
 * - for the filters above a table. Put a `Select` and an `Input` in a row.
 *
 * @example
 * <Toolbar.Root>
 *   <Toolbar.ToggleGroup aria-label="Style" multiple>
 *     <Toolbar.Toggle aria-label="Bold" value="bold">
 *       <BoldIcon />
 *     </Toolbar.Toggle>
 *     <Toolbar.Toggle aria-label="Italic" value="italic">
 *       <ItalicIcon />
 *     </Toolbar.Toggle>
 *   </Toolbar.ToggleGroup>
 *   <Toolbar.Separator />
 *   <Toolbar.Button>Insert a motion</Toolbar.Button>
 * </Toolbar.Root>
 */
export const Toolbar = {
  ...Base,
  Root: styled(Base.Root, theme.Track, s.Toolbar),
  Button,
  Separator: styled(Base.Separator, s.Separator),
  Group: styled(Base.Group, s.Group),
  Link: styled(Base.Link, theme.Link, s.Link),

  // Combinations from the stock example; not part of Base UI.
  Toggle,
  ToggleGroup: styled(ToggleGroup, s.Group),
  SelectTrigger,
};
