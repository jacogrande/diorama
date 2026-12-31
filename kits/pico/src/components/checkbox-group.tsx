import { CheckboxGroup as Base } from '@base-ui/react/checkbox-group';
import { styled, theme } from './styled';
import s from './checkbox-group.module.css';

export const CheckboxGroup = styled(Base, s.CheckboxGroup);
export const CheckboxGroupCaption = styled('div', theme.Label);
export const CheckboxGroupItem = styled('label', s.Item);
