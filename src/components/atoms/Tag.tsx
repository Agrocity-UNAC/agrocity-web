import React from "react";
import Icon from "./Icon";

interface TagProps {
  children: React.ReactNode;
  onRemove?: () => void;
  variant?: "default" | "primary" | "secondary";
  className?: string;
}

const Tag: React.FC<TagProps> = ({
  children,
  onRemove,
  variant = "default",
  className = "",
}) => {
  const baseClasses =
    "inline-flex items-center px-3 py-1 rounded-full text-sm font-medium";

  const variantClasses = {
    default: "bg-gray-100 text-gray-700",
    primary: "bg-green-100 text-green-700",
    secondary: "bg-blue-100 text-blue-700",
  };

  return (
    <span className={`${baseClasses} ${variantClasses[variant]} ${className}`}>
      <span>{children}</span>
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          className="ml-2 hover:text-red-500 transition-colors"
        >
          <Icon name="x" size="sm" />
        </button>
      )}
    </span>
  );
};

export default Tag;
