import { Toggle as Base } from '@base-ui/react/toggle';
import { styled, theme } from './styled';
import s from './toggle.module.css';

export const Toggle = styled(Base, theme.Control, s.Toggle, theme.Chosen);

// A layout element from the stock examples; not part of Base UI.
export const TogglePanel = styled('div');
