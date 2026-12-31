import { Radio as BaseRadio } from '@base-ui/react/radio';
import { RadioGroup as Base } from '@base-ui/react/radio-group';
import { styled, theme } from './styled';
import s from './radio-group.module.css';

export const RadioGroup = styled(Base, s.RadioGroup);

export const Radio = {
  ...BaseRadio,
  Root: styled(BaseRadio.Root, s.Radio),
  Indicator: styled(BaseRadio.Indicator, s.Indicator),
};

// Layout elements from the stock examples; not part of Base UI.
export const RadioGroupCaption = styled('div', theme.Label);
export const RadioGroupItem = styled('label', s.Item);
