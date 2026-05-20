import styled from 'styled-components';

export const Button = styled.button`
  width: 100%;
  padding: 12px 24px;
  border-radius: ${({ theme }) => theme.borderRadius};
  background-color: ${({ variant, theme }) => 
    variant === 'secondary' ? theme.colors.surface : theme.colors.primary};
  color: ${({ variant, theme }) => 
    variant === 'secondary' ? theme.colors.text : '#FFFFFF'};
  border: ${({ variant, theme }) => 
    variant === 'secondary' ? `1px solid ${theme.colors.border}` : 'none'};
  font-size: 16px;
  font-weight: 500;
  transition: ${({ theme }) => theme.transitions.default};
  backdrop-filter: blur(10px);

  &:hover {
    opacity: 0.9;
    transform: translateY(-1px);
    box-shadow: ${({ theme }) => theme.shadows.card};
  }

  &:active {
    transform: translateY(0);
  }

  &:disabled {
    background-color: ${({ theme }) => theme.colors.secondary};
    cursor: not-allowed;
  }
`;
