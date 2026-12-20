import styled from 'styled-components';

const Banner = styled.div`
  margin: 24px auto 0;
  max-width: 420px;
  padding: 16px;
  border-radius: 14px;
  background: #ecfdf5;
  border: 1px solid #a7f3d0;
  color: #065f46;
  text-align: center;
  font-weight: 600;
`;

export const WinBanner = ({ moves, time }) => (
  <Banner>
    Победа! Вы нашли все пары за {moves} ходов и {time} сек. Результат сохранён в рекорды.
  </Banner>
);