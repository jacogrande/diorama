import { Field as Base } from '@base-ui/react/field';
import { styled } from './styled';
import s from './field.module.css';

export const Field = {
  ...Base,
  Root: styled(Base.Root, s.Field),
  Label: styled(Base.Label, s.Label),
  Control: styled(Base.Control, s.Input),
  Error: styled(Base.Error, s.Error),
  Description: styled(Base.Description, s.Description),
};
