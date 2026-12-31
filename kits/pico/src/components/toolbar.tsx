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
