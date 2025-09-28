import React from "react";
import Typography from "../atoms/Typography";
import Icon, { type IconProps } from "../atoms/Icon";

interface PlantListProps {
  title: string;
  items: string[];
  icon?: IconProps;
  variant?: "companion" | "incompatible";
}

const PlantList: React.FC<PlantListProps> = ({
  title,
  items,
  icon,
  variant = "companion",
}) => {
  const bgColor = variant === "companion" ? "bg-green-50" : "bg-red-50";
  const borderColor =
    variant === "companion" ? "border-green-200" : "border-red-200";
  const iconColor = variant === "companion" ? "text-green-600" : "text-red-600";

  return (
    <div className={`${bgColor} ${borderColor} border rounded-lg p-4`}>
      <Typography
        variant="h4"
        className="text-gray-900 mb-3 flex items-center gap-2"
      >
        {icon && <Icon name={icon.name} className={`h-5 w-5 ${iconColor}`} />}
        {title}
      </Typography>
      {items.length > 0 ? (
        <div className="flex flex-wrap gap-2">
          {items.map((item, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-white rounded-md text-sm font-medium text-gray-700 border"
            >
              {item}
            </span>
          ))}
        </div>
      ) : (
        <Typography variant="body" className="text-gray-500 italic text-sm">
          No hay elementos registrados
        </Typography>
      )}
    </div>
  );
};

export default PlantList;
