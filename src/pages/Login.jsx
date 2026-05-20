import { useState } from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { Logo } from '../components/Logo';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { SplitLayout, LeftPanel, RightPanel } from '../components/Layout';

const FormContainer = styled.div`
  width: 100%;
  max-width: 320px;
`;

const Title = styled.h1`
  font-size: 28px;
  font-weight: 600;
  margin-bottom: 8px;
  color: ${({ theme }) => theme.colors.text};
`;

const Subtitle = styled.p`
  font-size: 16px;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-bottom: 32px;
`;

export const Login = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && password) {
      onLogin(email);
      navigate('/');
    }
  };

  return (
    <SplitLayout>
      <LeftPanel>
        <Logo size={120} />
        <h2 style={{ marginTop: 24, fontWeight: 500, color: '#1D1D1F' }}>
          Conectando Ideias
        </h2>
      </LeftPanel>
      <RightPanel>
        <FormContainer>
          <Title>Entrar</Title>
          <Subtitle>Use sua conta para continuar.</Subtitle>
          <form onSubmit={handleSubmit}>
            <Input
              label="E-mail"
              type="email"
              placeholder="exemplo@apple.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Input
              label="Senha"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <Button type="submit" style={{ marginTop: 16 }}>
              Acessar
            </Button>
          </form>
        </FormContainer>
      </RightPanel>
    </SplitLayout>
  );
};
