// Importamos los componentes necesarios de la librería
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

// Importamos nuestras páginas
import Inicio from './componentes/Inicio';
import Nosotros from './componentes/Nosotros';

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Inicio</Link> | 
        <Link to="/nosotros">Sobre Nosotros</Link>
      </nav>
      <hr />
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/nosotros" element={<Nosotros />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;