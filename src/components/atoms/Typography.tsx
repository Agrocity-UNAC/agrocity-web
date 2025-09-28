import type { JSX } from "react";

interface TypographyProps {
  children: React.ReactNode;
  variant: "h1" | "h2" | "h3" | "h4" | "body" | "caption";
  className?: string;
}

const Typography = ({ children, variant, className = "" }: TypographyProps) => {
  const classes = {
    h1: "text-4xl md:text-6xl font-bold text-gray-900",
    h2: "text-3xl md:text-4xl font-bold text-gray-900",
    h3: "text-2xl md:text-3xl font-semibold text-gray-900",
    h4: "text-xl md:text-2xl font-semibold text-gray-900",
    body: "text-base md:text-lg text-gray-600",
    caption: "text-sm text-gray-500",
  };

  const Tag = variant.startsWith("h")
    ? (variant as keyof JSX.IntrinsicElements)
    : "p";

  return <Tag className={`${classes[variant]} ${className}`}>{children}</Tag>;
};

export default Typography;
