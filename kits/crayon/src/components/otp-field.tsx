import { OTPField as Base } from '@base-ui/react/otp-field';
import { styled } from './styled';
import s from './otp-field.module.css';

export const OTPField = {
  ...Base,
  Root: styled(Base.Root, s.Root),
  Input: styled(Base.Input, s.Input),
  Separator: styled(Base.Separator, s.Separator),

  // Layout elements from the stock examples; not part of Base UI.
  Field: styled('div', s.Field),
  Label: styled('label', s.Label),
  Description: styled('p', s.Description),
  Group: styled('div', s.Group),
};
