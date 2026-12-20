import styled from 'styled-components';

const CardWrapper = styled.button`
  height: 84px;
  border: none;
  border-radius: 14px;
  font-size: 2rem;
  cursor: pointer;
  transition: background 0.2s;
  background: ${({ $open, $matched }) =>
    $matched ? '#d1fae5' : $open ? '#ffffff' : '#4f46e5'};
  color: #2d3142;
  box-shadow: 0 4px 10px rgba(79, 70, 229, 0.25);

  &:disabled {
    cursor: default;
  }
`;

export const Card = ({ emoji, isOpen, isMatched, onClick, disabled }) => (
  <CardWrapper
    $open={isOpen}
    $matched={isMatched}
    onClick={onClick}
    disabled={disabled || isMatched}
  >
    {isOpen || isMatched ? emoji : '?'}
  </CardWrapper>
);