import DashboardLayout from "./DashboardLayout";
import ContentCard from "../molecules/ContentCard";

interface PageLayoutProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  cardVariant?: "default" | "centered" | "compact";
  maxWidth?: "sm" | "md" | "lg" | "xl" | "2xl" | "6xl";
  className?: string;
}

const PageLayout = ({
  children,
  title,
  subtitle,
  cardVariant = "default",
  maxWidth = "6xl",
  className = "",
}: PageLayoutProps) => {
  const getMaxWidthClass = () => {
    const widthClasses = {
      sm: "max-w-sm",
      md: "max-w-md",
      lg: "max-w-lg",
      xl: "max-w-xl",
      "2xl": "max-w-2xl",
      "6xl": "max-w-6xl",
    };
    return widthClasses[maxWidth];
  };

  return (
    <DashboardLayout>
      <div className={`${getMaxWidthClass()} mx-auto ${className}`}>
        <ContentCard title={title} subtitle={subtitle} variant={cardVariant}>
          {children}
        </ContentCard>
      </div>
    </DashboardLayout>
  );
};

export default PageLayout;
