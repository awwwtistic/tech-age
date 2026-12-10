import { twMerge } from "tailwind-merge";

interface Props {
  children: React.ReactNode;
  className?: string;
}

const Title = ({ children, className }: Props) => {
  return (
    <h2 className={twMerge("text-[28px] leading-tight font-medium", className)}>{children}</h2>
  );
};

export default Title;
