"use client";
import { StoreState } from "@/types";
import Link from "next/link";
import React from "react";
import { RiShoppingCart2Fill } from "react-icons/ri";
import { useSelector } from "react-redux";

const SideBarCartIcon = () => {
  const { cart } = useSelector((state: StoreState) => state?.shoppers);
  return (
    <Link
      href={"/cart"}
      className="bg-surface w-16 h-[70px] rounded-card flex flex-col gap-1 text-ink justify-center items-center shadow-float overflow-x-hidden group cursor-pointer relative border border-lineSoft"
    >
      <div className="flex justify-center items-center">
        <RiShoppingCart2Fill className="text-2xl -translate-x-12 group-hover:translate-x-3 transition-transform duration-200" />
        <RiShoppingCart2Fill className="text-2xl -translate-x-3 group-hover:translate-x-12 transition-transform duration-200" />
      </div>
      <p className="text-xs font-medium">Buy Now</p>
      <p className="absolute top-1 right-2 bg-brandRed text-white text-xs w-4 h-4 rounded-full flex items-center justify-center font-semibold">
        {cart ? cart?.length : 0}
      </p>
    </Link>
  );
};

export default SideBarCartIcon;
