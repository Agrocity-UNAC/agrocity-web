import Typography from "../atoms/Typography";

interface ContentCardProps {
  children?: React.ReactNode;
  title?: string;
  subtitle?: string;
  className?: string;
  variant?: "default" | "centered" | "compact";
}

const ContentCard = ({
  children,
  title,
  subtitle,
  className = "",
  variant = "default",
}: ContentCardProps) => {
  const getVariantClasses = () => {
    switch (variant) {
      case "centered":
        return "text-center";
      case "compact":
        return "p-6";
      default:
        return "";
    }
  };

  const paddingClass = variant === "compact" ? "p-6" : "p-8";

  return (
    <div
      className={`bg-white ${paddingClass} rounded-2xl shadow-xl ${getVariantClasses()} ${className}`}
    >
      {(title || subtitle) && (
        <div className={`mb-8 ${variant === "centered" ? "text-center" : ""}`}>
          {title && (
            <Typography variant="h1" className="mb-4">
              {title}
            </Typography>
          )}
          {subtitle && (
            <Typography variant="body" className="text-gray-600">
              {subtitle}
            </Typography>
          )}
        </div>
      )}
      {children}
    </div>
  );
};

export default ContentCard;
