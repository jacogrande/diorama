import { Toggle as Base } from '@base-ui/react/toggle';
import { styled, theme } from './styled';

export const Toggle = styled(Base, theme.Bare, theme.Chosen);
export const TogglePanel = styled('div', theme.Track);
