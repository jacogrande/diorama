import { Input as Base } from '@base-ui/react/input';
import { styled, theme } from './styled';
import s from './input.module.css';

export const Input = styled(Base, theme.Well, s.Input);
export const InputLabel = styled('label', theme.Label, s.Label);
