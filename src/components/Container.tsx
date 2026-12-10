import React from "react";
import { twMerge } from "tailwind-merge";

interface Props {
  children: React.ReactNode;
  className?: string;
}

const Container = ({ children, className }: Props) => {
  return (
    <div className={twMerge("max-w-shell mx-auto px-4 sm:px-6 lg:px-10", className)}>
      {children}
    </div>
  );
};

export default Container;
