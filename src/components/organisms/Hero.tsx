import Button from "../atoms/Button";
import Typography from "../atoms/Typography";

const Hero = () => {
  return (
    <section className="bg-gradient-to-br from-green-50 to-blue-50 py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <Typography variant="h1" className="mb-6">
              Transformando la{" "}
              <span className="text-green-600">Agricultura Urbana</span> del
              Futuro
            </Typography>
            <Typography variant="body" className="mb-8 max-w-lg">
              AgroCity conecta productores urbanos, optimiza recursos y crea
              comunidades sostenibles para un futuro más verde y próspero.
            </Typography>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="primary" size="lg">
                Explorar Plataforma
              </Button>
              <Button variant="outline" size="lg">
                Ver Demo
              </Button>
            </div>
          </div>
          <div className="flex justify-center">
            <div className="w-full max-w-md h-80 bg-gradient-to-br from-green-200 to-green-400 rounded-2xl flex items-center justify-center">
              <div className="text-6xl">🌾</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
