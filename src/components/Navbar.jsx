import React from 'react';
// TODO: Importar Link de react-router-dom
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav>
      <div className="nav-container">
        <div className="nav-logo">🍽️ Recetario Digital</div>
        <div className="nav-links">
          {/* TODO: Agregar los Links aquí */}
          <Link to="/home">Inicio</Link>
          <Link to="/contacto">Contacto</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;