import type { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

export function Container({ children, className = "" }: ContainerProps) {
  return (
    <div
      className={`w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-14 ${className}`}
    >
      {children}
    </div>
  );
}
