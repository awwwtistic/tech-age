"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ImCross } from "react-icons/im";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";
import { ProductData } from "../../types";
import {
  decreaseQuantity,
  increaseQuantity,
  removeFromCart,
} from "@/redux/shoppersSlice";
import { urlFor } from "@/sanity/lib/image";
import FormattedPrice from "./FormattedPrice";
import { FaMinus, FaPlus } from "react-icons/fa6";

interface Props {
  cart: ProductData[];
  item: ProductData;
}

const CartItem = ({ item, cart }: Props) => {
  const [existingProduct, setExistingProduct] = useState<ProductData | null>(
    null
  );
  const dispatch = useDispatch();
  useEffect(() => {
    const availableProduct = cart?.find(
      (product) => product?._id === item?._id
    );
    if (availableProduct) {
      setExistingProduct(availableProduct);
    }
  }, [cart, item]);
  const handleMinus = () => {
    if ((existingProduct?.quantity as number) > 1) {
      dispatch(decreaseQuantity(item?._id));
      toast.success(`Quantity decreased successfully!`);
    } else {
      toast.error("Quantity can not decrease less than 1");
    }
  };
  return (
    <div className="w-full grid grid-cols-5 border-b border-lineSoft last:border-b-0 py-2">
      <div className="flex col-span-5 md:col-span-2 items-center gap-4 ml-4">
        <ImCross
          onClick={() => {
            dispatch(removeFromCart(item._id));
            toast.success(
              `${item?.title.substring(0, 12)}... deleted from cart`
            );
          }}
          className="text-inkSubtle hover:text-brandRed cursor-pointer hoverEffect"
        />
        <Link href={`/product/${item?.slug?.current}`}>
          {item?.image ? (
            <Image
              src={urlFor(item.image).url()}
              alt={item?.title}
              width={200}
              height={200}
              className="w-32 h-32 object-contain"
            />
          ) : (
            <div className="w-32 h-32 bg-bgLight" />
          )}
        </Link>
        <h1 className="font-medium text-ink">{item?.title.substring(0, 20)}</h1>
      </div>
      <div className="col-span-5 md:col-span-3 flex items-center justify-between py-4 md:py-0 px-4 lg:px-0">
        <p className="flex w-1/3 items-center text-lg font-semibold">
          <FormattedPrice amount={item?.price} />
        </p>
        <div className="flex w-1/3 items-center gap-6 text-lg">
          <span
            onClick={handleMinus}
            className="w-7 h-7 bg-surface text-sm text-inkMuted flex items-center justify-center hover:border-ink hover:text-ink cursor-pointer border border-line hoverEffect rounded-btn"
          >
            <FaMinus />
          </span>
          <p className="text-sm font-semibold">{item?.quantity}</p>
          <span
            onClick={() => {
              dispatch(increaseQuantity(item?._id));
              toast.success("Product added successfully");
            }}
            className="w-7 h-7 bg-surface text-sm text-inkMuted flex items-center justify-center hover:border-ink hover:text-ink cursor-pointer border border-line hoverEffect rounded-btn"
          >
            <FaPlus />
          </span>
        </div>
        <div className="w-1/3 flex items-center font-medium text-lg text-ink">
          <FormattedPrice amount={item.quantity * item.price} />
        </div>
      </div>
    </div>
  );
};

export default CartItem;
