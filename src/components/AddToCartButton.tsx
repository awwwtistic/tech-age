"use client";

import { twMerge } from "tailwind-merge";
import SmallLoader from "./SmallLoader";
import { useDispatch } from "react-redux";
import { useState } from "react";
import toast from "react-hot-toast";
import { addToCart } from "@/redux/shoppersSlice";
import { ProductData } from "../../types";

interface Props {
  className?: string;
  item: ProductData;
}

const AddToCartButton = ({ className, item }: Props) => {
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const handleAddToCart = () => {
    try {
      setLoading(true);
      dispatch(addToCart(item));
      toast.success(`${item?.title.substring(0, 12)} added successfully!`);
    } catch (error: unknown) {
      if (error instanceof Error) {
        toast.error(error.message);
      } else {
        toast.error("An unexpected error occurred.");
      }
    } finally {
      setLoading(false);
    }
  };
  return (
    <button
      onClick={handleAddToCart}
      className={twMerge(
        "bg-ink text-white w-full py-2.5 rounded-btn border border-ink hover:bg-ink/85 hoverEffect text-sm font-medium flex items-center justify-center gap-2",
        className
      )}
    >
      Add to cart {loading && <SmallLoader />}
    </button>
  );
};

export default AddToCartButton;
