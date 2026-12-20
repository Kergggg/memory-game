import styled from 'styled-components';
import { Card } from './Card';

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(70px, 90px));
  gap: 12px;
  justify-content: center;
`;

export const GameBoard = ({ cards, openIds, matchedIds, onCardClick, isLocked }) => (
  <Grid>
    {cards.map((card) => {
      const isOpen = openIds.includes(card.id);
      const isMatched = matchedIds.includes(card.id);
      return (
        <Card
          key={card.id}
          emoji={card.emoji}
          isOpen={isOpen}
          isMatched={isMatched}
          onClick={() => onCardClick(card)}
          disabled={isLocked || isOpen}
        />
      );
    })}
  </Grid>
);