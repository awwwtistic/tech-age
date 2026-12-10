import { twMerge } from "tailwind-merge";
import type { InputHTMLAttributes } from "react";

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  type: string;
  placeholder: string;
  className?: string;
}

const Input = ({ type, placeholder, className, ...props }: Props) => {
  return (
    <input
      type={type}
      placeholder={placeholder}
      className={twMerge(
        "py-2.5 px-3.5 border border-line/70 bg-surface text-sm outline-none placeholder:text-inkSubtle focus-visible:border-ink rounded-btn hoverEffect",
        className
      )}
      {...props}
    />
  );
};

export default Input;
