import Typography from "../atoms/Typography";
import Button from "../atoms/Button";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div>
            <h3 className="text-2xl font-bold text-green-400 mb-4">
              🌱 AgroCity
            </h3>
            <Typography variant="body" className="text-gray-300 mb-4">
              Revolucionando la agricultura urbana con tecnología sostenible.
            </Typography>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Producto</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <a href="#" className="hover:text-green-400 transition-colors">
                  Características
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-green-400 transition-colors">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-green-400 transition-colors">
                  API
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Empresa</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <a href="#" className="hover:text-green-400 transition-colors">
                  Nosotros
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-green-400 transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-green-400 transition-colors">
                  Carreras
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Suscríbete</h4>
            <Typography variant="body" className="text-gray-300 mb-4">
              Recibe las últimas noticias sobre agricultura urbana.
            </Typography>
            <Button variant="primary" className="w-full">
              Suscribirse
            </Button>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 text-center">
          <Typography variant="caption" className="text-gray-400">
            © 2025 AgroCity. Todos los derechos reservados.
          </Typography>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
