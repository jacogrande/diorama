import { Button as Base } from '@base-ui/react/button';
import { styled, theme } from './styled';
import s from './button.module.css';

/** The main button. `data-tone` makes it `quiet`, `flat` or `danger`. */
export const Button = styled(Base, theme.Control, s.Button);
