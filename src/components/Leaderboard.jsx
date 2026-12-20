import styled from 'styled-components';
import { useQuery } from '@tanstack/react-query';
import { getLeaderboard } from '../api/leaderboard';

const Box = styled.aside`
  background: #ffffff;
  border-radius: 16px;
  padding: 20px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.06);
  min-width: 220px;
`;

const Heading = styled.h2`
  margin: 0 0 12px;
  font-size: 1.1rem;
  color: #2d3142;
`;

const Row = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 6px 0;
  border-bottom: 1px solid #f1f3f5;
  font-size: 0.95rem;
`;

const Empty = styled.p`
  color: #6c757d;
  font-size: 0.9rem;
`;

export const Leaderboard = () => {
  const { data = [], isLoading } = useQuery({
    queryKey: ['leaderboard'],
    queryFn: getLeaderboard,
  });

  return (
    <Box>
      <Heading>Лучшие результаты</Heading>
      {isLoading ? (
        <Empty>Загрузка...</Empty>
      ) : data.length === 0 ? (
        <Empty>Пока нет рекордов..</Empty>
      ) : (
        data.map((item, index) => (
          <Row key={item.id}>
            <span>
              №{index + 1} — {item.moves} ходов
            </span>
            <strong>{item.time} сек</strong>
          </Row>
        ))
      )}
    </Box>
  );
};