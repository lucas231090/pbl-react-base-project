import { ThemeProvider } from 'styled-components';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { theme } from './styles/theme';
import { GlobalStyles } from './styles/GlobalStyles';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { useLocalStorage } from './hooks/useLocalStorage';

function App() {
  const [user, setUser] = useLocalStorage('user', null);

  const handleLogin = (email) => {
    setUser({ email, name: email.split('@')[0] });
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      <Router>
        <Routes>
          <Route 
            path="/login" 
            element={<Login onLogin={handleLogin} />} 
          />
          <Route 
            path="/" 
            element={<Dashboard user={user || { name: 'Visitante' }} onLogout={handleLogout} />} 
          />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;
