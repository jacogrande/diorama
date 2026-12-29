import { NumberField as Base } from '@base-ui/react/number-field';
import { styled } from './styled';
import s from './number-field.module.css';

export const NumberField = {
  ...Base,
  Root: styled(Base.Root, s.Field),
  ScrubArea: styled(Base.ScrubArea, s.ScrubArea),
  ScrubAreaCursor: styled(Base.ScrubAreaCursor, s.ScrubAreaCursor),
  Group: styled(Base.Group, s.Group),
  Decrement: styled(Base.Decrement, s.Decrement),
  Input: styled(Base.Input, s.Input),
  Increment: styled(Base.Increment, s.Increment),

  // Layout elements from the stock examples; not part of Base UI.
  Label: styled('label', s.Label),
};
