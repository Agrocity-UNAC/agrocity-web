import Typography from "./Typography";

interface MenuSectionProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

const MenuSection = ({ title, children, className = "" }: MenuSectionProps) => {
  return (
    <div className={`mb-6 ${className}`}>
      <Typography
        variant="caption"
        className="px-4 mb-3 text-gray-500 uppercase font-semibold tracking-wider"
      >
        {title}
      </Typography>
      <div className="space-y-1">{children}</div>
    </div>
  );
};

export default MenuSection;
