import Typography from "../atoms/Typography";

interface StatCardProps {
  number: string;
  label: string;
}

const StatCard = ({ number, label }: StatCardProps) => {
  return (
    <div className="text-center">
      <Typography variant="h2" className="text-white mb-2">
        {number}
      </Typography>
      <Typography variant="body" className="text-gray-600">
        {label}
      </Typography>
    </div>
  );
};

export default StatCard;
