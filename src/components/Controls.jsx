import styled from 'styled-components';

const Panel = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 24px;
  margin-bottom: 20px;
  flex-wrap: wrap;
`;

const Stat = styled.div`
  background: #ffffff;
  padding: 10px 18px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  font-weight: 600;
  color: #2d3142;
`;

const Button = styled.button`
  background: #4f46e5;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.2s;

  &:hover {
    background: #4338ca;
  }
`;

export const Controls = ({ moves, time, onRestart }) => (
  <Panel>
    <Stat>Ходы: {moves}</Stat>
    <Stat>Время: {time} сек</Stat>
    <Button onClick={onRestart}>Начать заново</Button>
  </Panel>
);