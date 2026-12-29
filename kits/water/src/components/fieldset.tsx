import { Fieldset as Base } from '@base-ui/react/fieldset';
import { styled } from './styled';
import s from './fieldset.module.css';

export const Fieldset = {
  ...Base,
  Root: styled(Base.Root, s.Fieldset),
  Legend: styled(Base.Legend, s.Legend),
};
