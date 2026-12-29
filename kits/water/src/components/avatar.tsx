import { Avatar as Base } from '@base-ui/react/avatar';
import { styled } from './styled';
import s from './avatar.module.css';

export const Avatar = {
  ...Base,
  Root: styled(Base.Root, s.Root),
  Image: styled(Base.Image, s.Image),
  Fallback: styled(Base.Fallback, s.Fallback),
};
