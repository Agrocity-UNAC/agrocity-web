import Typography from "../atoms/Typography";
import StatCard from "../molecules/StatCard";

const Stats = () => {
  const stats = [
    { number: "10K+", label: "Productores Activos" },
    { number: "50+", label: "Ciudades Conectadas" },
    { number: "2M+", label: "Kg de Alimentos Producidos" },
    { number: "95%", label: "Reducción de Desperdicios" },
  ];

  return (
    <section className="py-20 px-6 bg-green-600">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <Typography variant="h2" className="mb-4 text-white">
            Impacto en Números
          </Typography>
          <Typography
            variant="body"
            className="text-green-100 max-w-2xl mx-auto"
          >
            Descubre cómo AgroCity está transformando la agricultura urbana en
            todo el mundo.
          </Typography>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <StatCard key={index} number={stat.number} label={stat.label} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
