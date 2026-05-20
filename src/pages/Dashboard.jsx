import { useState } from 'react';
import styled from 'styled-components';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Card } from '../components/Card';
import { SplitLayout, LeftPanel, RightPanel } from '../components/Layout';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { Trash2 } from 'lucide-react';

const Container = styled.div`
  width: 100%;
  max-width: 480px;
`;

const Title = styled.h2`
  font-size: 24px;
  font-weight: 600;
  margin-bottom: 24px;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
  width: 100%;
  max-width: 600px;
  overflow-y: auto;
  padding: 20px;
  max-height: 80vh;

  &::-webkit-scrollbar {
    width: 6px;
  }
  &::-webkit-scrollbar-thumb {
    background: ${({ theme }) => theme.colors.border};
    border-radius: 10px;
  }
`;

const ItemContent = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const ItemInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const ItemTitle = styled.h3`
  font-size: 16px;
  font-weight: 500;
`;

const ItemDescription = styled.p`
  font-size: 14px;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

export const Dashboard = ({ user, onLogout }) => {
  const [items, setItems] = useLocalStorage('items', []);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  const handleAddItem = (e) => {
    e.preventDefault();
    if (name && description) {
      const newItem = {
        id: Date.now(),
        name,
        description,
        createdAt: new Date().toLocaleDateString()
      };
      setItems([newItem, ...items]);
      setName('');
      setDescription('');
    }
  };

  const removeItem = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  return (
    <SplitLayout>
      <LeftPanel>
        <Container>
          <p style={{ fontSize: 14, color: '#86868B', marginBottom: 8 }}>
            Olá, {user?.name || 'Visitante'}
          </p>
          <Title>Novo Cadastro</Title>
          <form onSubmit={handleAddItem}>
            <Input 
              label="Nome do Item" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex: MacBook Pro"
              required
            />
            <Input 
              label="Descrição" 
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Ex: M3 Max, 64GB RAM"
              required
            />
            <Button type="submit">Cadastrar Item</Button>
            <Button 
              variant="secondary" 
              onClick={onLogout} 
              style={{ marginTop: 12 }}
            >
              Sair da Conta
            </Button>
          </form>
        </Container>
      </LeftPanel>
      <RightPanel style={{ backgroundColor: '#F5F5F7', justifyContent: 'flex-start', paddingTop: 60 }}>
        <Title style={{ marginLeft: 20 }}>Itens Cadastrados</Title>
        <Grid>
          {items.length === 0 ? (
            <p style={{ textAlign: 'center', color: '#86868B' }}>Nenhum item encontrado.</p>
          ) : (
            items.map(item => (
              <Card key={item.id}>
                <ItemContent>
                  <ItemInfo>
                    <ItemTitle>{item.name}</ItemTitle>
                    <ItemDescription>{item.description}</ItemDescription>
                    <span style={{ fontSize: 12, color: '#86868B', marginTop: 4 }}>
                      {item.createdAt}
                    </span>
                  </ItemInfo>
                  <button 
                    onClick={() => removeItem(item.id)}
                    style={{ background: 'none', border: 'none', color: '#FF3B30', padding: 8 }}
                  >
                    <Trash2 size={18} />
                  </button>
                </ItemContent>
              </Card>
            ))
          )}
        </Grid>
      </RightPanel>
    </SplitLayout>
  );
};
