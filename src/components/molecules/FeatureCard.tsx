import Icon from "../atoms/Icon";
import Typography from "../atoms/Typography";

interface FeatureCardProps {
  icon: "leaf" | "users" | "chart" | "shield" | "globe" | "heart";
  title: string;
  description: string;
}

const FeatureCard = ({ icon, title, description }: FeatureCardProps) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
      <div className="flex items-center justify-center w-16 h-16 bg-green-100 rounded-lg mb-4">
        <Icon name={icon} size="lg" className="text-green-600" />
      </div>
      <Typography variant="h4" className="mb-3">
        {title}
      </Typography>
      <Typography variant="body">{description}</Typography>
    </div>
  );
};

export default FeatureCard;
