# Projeto Template React - Apple HIG Style

Este é um template de projeto React.js focado em boas práticas de arquitetura, modularização e design seguindo as diretrizes do **Apple Human Interface Guidelines**.

## 🚀 Tecnologias Utilizadas

- **Vite**: Build tool extremamente rápida para desenvolvimento web.
- **React.js**: Biblioteca para construção de interfaces.
- **Styled Components**: Estilização baseada em componentes (CSS-in-JS).
- **Lucide React**: Biblioteca de ícones leves e modernos.

## 📁 Estrutura do Projeto

```text
/src
  /components  - Componentes reutilizáveis (Botões, Inputs, Cards, etc.)
  /pages       - Telas completas da aplicação (Login, Dashboard)
  /styles      - Temas e estilos globais (Cores, espaçamentos, sombras)
  /hooks       - Hooks customizados (Ex: useLocalStorage para persistência)
  /data        - Mock de banco de dados e arquivos de configuração
```

## 🎨 Identidade Visual (Apple Style)

- **Cantos Arredondados**: 12px padrão em todos os elementos.
- **Tipografia**: Uso de fontes do sistema para máxima legibilidade.
- **Efeito Glassmorphism**: Uso de `backdrop-filter: blur` e fundos translúcidos.
- **Cores**: Tons de cinza claro, branco puro e o azul clássico da Apple (#0071E3).
- **Sombras**: Camadas sutis para profundidade natural.

## 🛠️ Requisitos Mínimos

- **Node.js**: Versão 18 ou superior.
- **npm**: Versão 9 ou superior.

## 🏁 Como Rodar o Projeto

1. **Clonar as dependências:**
   ```bash
   npm install
   ```

2. **Iniciar o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```

3. **Acessar o projeto:**
   O terminal exibirá um endereço como `http://localhost:5173`. Clique no link para abrir no navegador.

## 📝 Simulação de Persistência

O projeto utiliza o hook customizado `useLocalStorage` para simular uma base de dados. Todos os itens cadastrados no Dashboard serão salvos no navegador do usuário, persistindo mesmo após o refresh da página.
