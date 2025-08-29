
import Header from './components/Header';
import Footer from './components/Footer';
import { useState } from 'react';

function App() {
  const [dark, setDark] = useState(false);
  const navStyle = {
    marginBottom: '2rem',
    display: 'flex',
    justifyContent: 'center',
    gap: '1rem',
  };
  const linkStyle = (isActive: boolean) => ({
    margin: '0 1rem',
    color: isActive ? '#1d4ed8' : dark ? '#fff' : '#222',
    fontWeight: isActive ? 'bold' : 'normal',
    textDecoration: 'none',
    background: isActive ? '#e0e7ff' : 'transparent',
    borderRadius: '10px',
    padding: '0.25rem 0.75rem',
  });
  return (
    <div className={dark ? 'dark' : ''} style={{ minHeight: '100vh', background: dark ? '#18181b' : '#f1f5f9', color: dark ? '#fff' : '#222' }}>
      <Router>
        <Header />
        <button onClick={() => setDark(d => !d)} style={{ position: 'absolute', right: 20, top: 20 }}>
          {dark ? '🌙 Tema Escuro' : '☀️ Tema Claro'}
        </button>
        <nav style={navStyle}>
          <Link to="/" style={({ isActive }) => linkStyle(isActive ?? false)}>Login</Link>
          <Link to="/contador" style={({ isActive }) => linkStyle(isActive ?? false)}>Contador</Link>
          <Link to="/card" style={({ isActive }) => linkStyle(isActive ?? false)}>Card</Link>
          <Link to="/tarefa" style={({ isActive }) => linkStyle(isActive ?? false)}>Tarefa</Link>
        </nav>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/contador" element={<Contador />} />
          <Route path="/card" element={<Card titulo="Título" texto="Texto do card" img="https://via.placeholder.com/150" />} />
          <Route path="/tarefa" element={<Tarefa />} />
          <Route path="*" element={<h2 style={{ color: 'red', marginTop: '2rem' }}>404 - Página não encontrada</h2>} />
        </Routes>
        <Footer />
      </Router>
    </div>
  );
}

export default App;