import './App.css';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Contador from './pages/contador/Contador';
import Card from './pages/card/Card';
import Tarefa from './pages/tarefa/Tarefa';
import Login from './pages/login/Login';

function App() {
  return (
    <Router>
      <nav style={{ marginBottom: '2rem' }}>
        <Link to="/" style={{ margin: '0 1rem' }}>Login</Link>
        <Link to="/contador" style={{ margin: '0 1rem' }}>Contador</Link>
        <Link to="/card" style={{ margin: '0 1rem' }}>Card</Link>
        <Link to="/tarefa" style={{ margin: '0 1rem' }}>Tarefa</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/contador" element={<Contador />} />
        <Route path="/card" element={<Card titulo="Título" texto="Texto do card" img="https://via.placeholder.com/150" />} />
        <Route path="/tarefa" element={<Tarefa />} />
      </Routes>
    </Router>
  );
}

export default App;