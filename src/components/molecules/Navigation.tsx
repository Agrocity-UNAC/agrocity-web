import { Link } from "react-router";
import Button from "../atoms/Button";

const Navigation = () => {
  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-white shadow-sm">
      <div className="flex items-center">
        <Link to="/" className="text-2xl font-bold text-green-600">
          🌱 AgroCity
        </Link>
      </div>
      <div className="hidden md:flex items-center space-x-8">
        <a
          href="#features"
          className="text-gray-600 hover:text-green-600 transition-colors"
        >
          Características
        </a>
        <a
          href="#about"
          className="text-gray-600 hover:text-green-600 transition-colors"
        >
          Nosotros
        </a>
        <a
          href="#contact"
          className="text-gray-600 hover:text-green-600 transition-colors"
        >
          Contacto
        </a>
        <Link to="/login">
          <Button variant="primary" size="sm">
            Iniciar Sesión
          </Button>
        </Link>
      </div>
    </nav>
  );
};

export default Navigation;
