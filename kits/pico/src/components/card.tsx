import { styled } from './styled';
import s from './card.module.css';

/** A raised sheet that holds one group of related things. Don't put a card inside a card. */
export const Card = {
  Root: styled('section', s.Card),
  Header: styled('header', s.Header),
  Title: styled('h2', s.Title),
  Body: styled('div', s.Body),
};
