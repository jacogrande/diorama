import { Field as Base } from '@base-ui/react/field';
import { styled, theme } from './styled';
import s from './field.module.css';

export const Field = {
  ...Base,
  Root: styled(Base.Root, s.Field),
  Label: styled(Base.Label, theme.Label),
  Control: styled(Base.Control, theme.Well, s.Input),
  Error: styled(Base.Error, s.Error),
  Description: styled(Base.Description, theme.Hint),
};
