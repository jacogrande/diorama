import { CheckboxGroup as Base } from '@base-ui/react/checkbox-group';
import { styled } from './styled';
import s from './checkbox-group.module.css';

export const CheckboxGroup = styled(Base, s.CheckboxGroup);
export const CheckboxGroupCaption = styled('div', s.Caption);
export const CheckboxGroupItem = styled('label', s.Item);
