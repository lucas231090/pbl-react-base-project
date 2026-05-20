import styled from 'styled-components';

export const Card = styled.div`
  background-color: ${({ theme }) => theme.colors.surface};
  border-radius: ${({ theme }) => theme.borderRadius};
  padding: 24px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  backdrop-filter: blur(20px);
  box-shadow: ${({ theme }) => theme.shadows.card};
  transition: ${({ theme }) => theme.transitions.default};

  &:hover {
    transform: scale(1.02);
  }
`;
