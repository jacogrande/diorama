import { Toggle } from '@base-ui/react/toggle';
import { ToggleGroup as Base } from '@base-ui/react/toggle-group';
import { styled, theme } from './styled';

export const ToggleGroup = styled(Base, theme.Track);
export const ToggleGroupItem = styled(Toggle, theme.Bare, theme.Chosen);
