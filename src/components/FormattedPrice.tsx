import React from "react";
import { twMerge } from "tailwind-merge";
interface Props {
  amount: number;
  className?: string;
}

const FormattedPrice = ({ amount, className }: Props) => {
  const priceFormat = new Number(amount).toLocaleString("en-IN", {
    currency: "INR",
    style: "currency",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });

  return <span className={twMerge("text-base", className)}>{priceFormat}</span>;
};

export default FormattedPrice;
