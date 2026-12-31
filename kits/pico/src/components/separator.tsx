import { Separator as Base } from '@base-ui/react/separator';
import { styled, theme } from './styled';
import s from './separator.module.css';

export const Separator = styled(Base, s.Separator);
export const SeparatorContainer = styled('div', s.Container);
export const SeparatorLink = styled('a', theme.Link);
