import styled from 'styled-components';

const Wrapper = styled.header`
  text-align: center;
  margin-bottom: 24px;
`;

const Title = styled.h1`
  margin: 0;
  color: #2d3142;
  font-size: 2rem;
`;

const Subtitle = styled.p`
  margin: 6px 0 0;
  color: #6c757d;
`;

export const Header = () => (
  <Wrapper>
    <Title>Memory</Title>
    <Subtitle>Найдите все пары карточек за минимальное число ходов</Subtitle>
  </Wrapper>
);