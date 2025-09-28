import React from "react";
import Typography from "../atoms/Typography";
import Icon, { type IconProps } from "../atoms/Icon";

interface DetailItemProps {
  label: string;
  value: React.ReactNode;
  icon?: IconProps["name"];
  className?: string;
}

const DetailItem: React.FC<DetailItemProps> = ({
  label,
  value,
  icon,
  className = "",
}) => (
  <div className={`flex flex-col space-y-1 ${className}`}>
    <Typography
      variant="caption"
      className="text-gray-500 flex items-center gap-1 font-medium"
    >
      {icon && <Icon name={icon} className="h-4 w-4" />}
      {label}
    </Typography>
    <Typography variant="body" className="text-gray-900 font-semibold text-sm">
      {value}
    </Typography>
  </div>
);

export default DetailItem;
