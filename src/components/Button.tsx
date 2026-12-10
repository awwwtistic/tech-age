import React from "react";
import { twMerge } from "tailwind-merge";
interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  className?: string;
}

const Button = ({ children, className, ...props }: Props) => {
  return (
    <button
      className={twMerge(
        "bg-ink text-sm text-white hover:bg-ink/80 hoverEffect px-6 py-2.5 rounded-btn font-medium disabled:opacity-50 disabled:cursor-not-allowed",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
