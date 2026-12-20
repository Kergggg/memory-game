import { useEffect, useState } from 'react';
import styled, { createGlobalStyle } from 'styled-components';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Header } from './components/Header';
import { Controls } from './components/Controls';
import { GameBoard } from './components/GameBoard';
import { Leaderboard } from './components/Leaderboard';
import { WinBanner } from './components/WinBanner';
import { saveScore } from './api/leaderboard';

const GlobalStyle = createGlobalStyle`
  * {
    box-sizing: border-box;
  }

  body {
    margin: 0;
    background: #f5f7fb;
  }
`;

const EMOJIS = ['🍎', '🚀', '🐱', '🎧', '⚽', '🌵', '🍕', '🎲'];

const Layout = styled.main`
  max-width: 900px;
  margin: 0 auto;
  padding: 32px 16px;
  font-family: system-ui, -apple-system, sans-serif;
`;

const Content = styled.div`
  display: flex;
  gap: 32px;
  justify-content: center;
  align-items: flex-start;
  flex-wrap: wrap;
`;

const createDeck = () => {
  const pairs = [...EMOJIS, ...EMOJIS].map((emoji, index) => ({
    id: index,
    emoji,
  }));
  return pairs.sort(() => Math.random() - 0.5);
};

export default function App() {
  const queryClient = useQueryClient();
  const [cards, setCards] = useState(createDeck);
  const [openIds, setOpenIds] = useState([]);
  const [matchedIds, setMatchedIds] = useState([]);
  const [moves, setMoves] = useState(0);
  const [time, setTime] = useState(0);
  const [isLocked, setIsLocked] = useState(false);
  const [isWon, setIsWon] = useState(false);

  const { mutate: saveResult } = useMutation({
    mutationFn: saveScore,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['leaderboard'] });
    },
  });

  useEffect(() => {
    if (isWon) return;
    const timer = setInterval(() => setTime((t) => t + 1), 1000);
    return () => clearInterval(timer);
  }, [isWon]);

  useEffect(() => {
    if (isWon) return;
    if (cards.length > 0 && matchedIds.length === cards.length) {
      setIsWon(true);
      saveResult({
        id: Date.now(),
        moves,
        time,
      });
    }
  }, [matchedIds, cards.length, isWon, moves, time, saveResult]);

  const handleCardClick = (card) => {
    if (isLocked || openIds.includes(card.id)) return;

    const nextOpen = [...openIds, card.id];
    setOpenIds(nextOpen);

    if (nextOpen.length === 2) {
      setMoves((m) => m + 1);
      const [firstId, secondId] = nextOpen;
      const first = cards.find((c) => c.id === firstId);
      const second = cards.find((c) => c.id === secondId);

      if (first.emoji === second.emoji) {
        setMatchedIds((prev) => [...prev, firstId, secondId]);
        setOpenIds([]);
      } else {
        setIsLocked(true);
        setTimeout(() => {
          setOpenIds([]);
          setIsLocked(false);
        }, 700);
      }
    }
  };

  const handleRestart = () => {
    setCards(createDeck());
    setOpenIds([]);
    setMatchedIds([]);
    setMoves(0);
    setTime(0);
    setIsLocked(false);
    setIsWon(false);
  };

  return (
    <>
      <GlobalStyle />
      <Layout>
        <Header />
        <Controls moves={moves} time={time} onRestart={handleRestart} />
        <Content>
          <div>
            <GameBoard
              cards={cards}
              openIds={openIds}
              matchedIds={matchedIds}
              onCardClick={handleCardClick}
              isLocked={isLocked}
            />
            {isWon && <WinBanner moves={moves} time={time} />}
          </div>
          <Leaderboard />
        </Content>
      </Layout>
    </>
  );
}