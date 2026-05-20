import styled from 'styled-components';

export const SplitLayout = styled.div`
  display: flex;
  height: 100vh;
  width: 100vw;
  overflow: hidden;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

export const LeftPanel = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background: ${({ theme }) => theme.colors.background};
  padding: 40px;
  position: relative;
  
  &::before {
    content: '';
    position: absolute;
    width: 300px;
    height: 300px;
    background: radial-gradient(circle, rgba(0, 113, 227, 0.1) 0%, transparent 70%);
    z-index: 0;
  }
`;

export const RightPanel = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-color: #FFFFFF;
  padding: 40px;
  box-shadow: -10px 0 30px rgba(0, 0, 0, 0.05);
  z-index: 1;

  @media (max-width: 768px) {
    flex: none;
    height: 100%;
    box-shadow: 0 -10px 30px rgba(0, 0, 0, 0.05);
  }
`;
