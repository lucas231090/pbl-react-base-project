import styled from 'styled-components';

const InputContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
  margin-bottom: 16px;
`;

const Label = styled.label`
  font-size: 14px;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-left: 4px;
`;

const StyledInput = styled.input`
  width: 100%;
  padding: 12px 16px;
  border-radius: ${({ theme }) => theme.borderRadius};
  border: 1px solid ${({ theme }) => theme.colors.border};
  background-color: ${({ theme }) => theme.colors.surface};
  font-size: 16px;
  transition: ${({ theme }) => theme.transitions.default};
  backdrop-filter: blur(10px);

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.primary};
    box-shadow: 0 0 0 4px rgba(0, 113, 227, 0.1);
  }

  &::placeholder {
    color: ${({ theme }) => theme.colors.secondary};
  }
`;

export const Input = ({ label, ...props }) => (
  <InputContainer>
    {label && <Label>{label}</Label>}
    <StyledInput {...props} />
  </InputContainer>
);
