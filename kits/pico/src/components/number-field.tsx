import { NumberField as Base } from '@base-ui/react/number-field';
import { styled, theme } from './styled';
import s from './number-field.module.css';

export const NumberField = {
  ...Base,
  Root: styled(Base.Root, s.Field),
  ScrubArea: styled(Base.ScrubArea, s.ScrubArea),
  ScrubAreaCursor: styled(Base.ScrubAreaCursor, s.ScrubAreaCursor),
  Group: styled(Base.Group, theme.Well, s.Group),
  Decrement: styled(Base.Decrement, theme.Control, s.Step),
  Input: styled(Base.Input, theme.Inner, s.Input),
  Increment: styled(Base.Increment, theme.Control, s.Step),

  // Layout elements from the stock examples; not part of Base UI.
  Label: styled('label', theme.Label, s.Label),
};
