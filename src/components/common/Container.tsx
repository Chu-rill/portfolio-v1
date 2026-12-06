import type { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
  size?: "read" | "sm" | "md" | "lg" | "xl" | "full";
}

const sizeClasses = {
  /** Article column: 18px text at about 70 characters a line. */
  read: "max-w-[40rem]",
  sm: "max-w-3xl",
  md: "max-w-4xl",
  lg: "max-w-6xl",
  xl: "max-w-7xl",
  full: "max-w-full",
};

export function Container({
  children,
  className = "",
  size = "xl",
}: ContainerProps) {
  return (
    <div
      className={`mx-auto px-4 sm:px-6 lg:px-8 w-full ${sizeClasses[size]} ${className}`}
    >
      {children}
    </div>
  );
}
