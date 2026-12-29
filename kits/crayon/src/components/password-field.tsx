// Base UI ships PasswordField as a preview, so its API may still change.
import { PasswordFieldPreview as Base } from '@base-ui/react/password-field';
import { styled } from './styled';
import s from './password-field.module.css';

export const PasswordField = {
  ...Base,
  Group: styled(Base.Group, s.Group),
  Input: styled(Base.Input, s.Input),
  Toggle: styled(Base.Toggle, s.Toggle),
  ToggleIndicator: styled(Base.ToggleIndicator, s.Indicator),

  // Layout elements from the stock examples; not part of Base UI.
  Field: styled('div', s.Field),
  Label: styled('label', s.Label),
};
