import Icon from "./Icon";
import Typography from "./Typography";

interface MenuItemProps {
  icon: "leaf" | "users" | "chart" | "shield" | "globe" | "heart";
  label: string;
  isActive?: boolean;
  onClick?: () => void;
  className?: string;
}

const MenuItem = ({
  icon,
  label,
  isActive = false,
  onClick,
  className = "",
}: MenuItemProps) => {
  const baseClasses =
    "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 cursor-pointer";
  const activeClasses = isActive
    ? "bg-green-100 text-green-700 border-r-4 border-green-600"
    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900";

  return (
    <div
      className={`${baseClasses} ${activeClasses} ${className}`}
      onClick={onClick}
    >
      <Icon name={icon} size="md" />
      <Typography variant="body" className="font-medium">
        {label}
      </Typography>
    </div>
  );
};

export default MenuItem;
