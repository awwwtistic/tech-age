"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import emptyCart from "@/assets/emptyCart.png";
import { useDispatch, useSelector } from "react-redux";
import { StoreState } from "../../types";
import toast from "react-hot-toast";
import { resetCart } from "@/redux/shoppersSlice";
import FormattedPrice from "./FormattedPrice";
import { motion } from "framer-motion";
import Link from "next/link";
import CartItem from "./CartItem";
import { useSession } from "next-auth/react";

const CartContainer = () => {
  const [totalAmt, setTotalAmt] = useState(0);
  const { cart } = useSelector((state: StoreState) => state?.shoppers);
  const dispatch = useDispatch();
  const { data: session } = useSession();
  const handleReset = () => {
    const confirmed = window.confirm("Are you sure to reset your Cart?");
    if (confirmed) {
      dispatch(resetCart());
      toast.success("Cart reset successfully!");
    }
  };

  useEffect(() => {
    let price = 0;
    cart.map((item) => {
      price += item?.price * item?.quantity;
      return price;
    });
    setTotalAmt(price);
  }, [cart]);

  const createCheckout = async () => {
    const response = await fetch("/api/checkout", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        items: cart,
        email: session?.user?.email,
      }),
    });

    const { url } = await response.json();

    if (url) {
      window.location.href = url;
    }
  };

  return (
    <div>
      {cart?.length > 0 ? (
        <div className="pb-20">
          <div className="w-full h-14 bg-surface border border-lineSoft rounded-card text-inkMuted hidden lg:grid grid-cols-5 place-content-center px-6 text-sm font-medium">
            <h2 className="col-span-2">Product</h2>
            <h2>Price</h2>
            <h2>Quantity</h2>
            <h2>Sub Total</h2>
          </div>
          <div className="mt-4 overflow-hidden rounded-card border border-lineSoft bg-surface">
            {cart.map((item) => (
              <div key={item?._id}>
                <CartItem item={item} cart={cart} />
              </div>
            ))}
          </div>
          <button
            onClick={handleReset}
            className="mt-4 rounded-btn border border-brandRed px-5 py-2 text-sm font-medium text-brandRed hover:bg-brandRed hover:text-white hoverEffect"
          >
            Reset cart
          </button>
          <div className="mt-4 flex flex-col md:flex-row justify-between rounded-card border border-lineSoft bg-surface p-4 items-center gap-3 md:gap-0">
            <div className="flex items-center gap-4">
              <input
                type="text"
                placeholder="Coupon Number"
                className="w-44 lg:w-52 h-10 px-3.5 border border-line/70 bg-surface text-sm outline-none rounded-btn placeholder:text-inkSubtle focus:border-ink hoverEffect"
              />
              <p className="text-sm font-medium">Apply Coupon</p>
            </div>
            <p className="text-sm text-inkMuted">Update Cart</p>
          </div>
          <div className="max-w-7xl gap-4 flex justify-end mt-4">
            <div className="w-96 flex flex-col gap-4">
              <h1 className="text-[28px] font-medium leading-tight text-right text-ink">Cart totals</h1>
              <div className="overflow-hidden rounded-card border border-lineSoft bg-surface">
                <p className="flex items-center justify-between border-b border-lineSoft py-3 text-sm px-4 text-inkMuted">
                  Subtotal <FormattedPrice amount={totalAmt} className="font-medium text-ink" />
                </p>
                <p className="flex items-center justify-between border-b border-lineSoft py-3 text-sm px-4 text-inkMuted">
                  Shipping Charge
                  <span className="font-medium text-ink">
                    <FormattedPrice amount={0} />
                  </span>
                </p>
                <p className="flex items-center justify-between py-3 text-sm px-4 text-inkMuted">
                  Total
                  <span className="font-medium text-base text-ink">
                    <FormattedPrice amount={totalAmt} />
                  </span>
                </p>
              </div>
              <div className="flex justify-end flex-col text-center">
                <button
                  onClick={createCheckout}
                  disabled={!session?.user}
                  className="bg-ink text-white hover:bg-ink/85 hoverEffect px-8 py-3.5 rounded-btn text-sm font-medium disabled:bg-ink/40 disabled:cursor-not-allowed"
                >
                  Proceed to Checkout
                </button>
                {!session?.user && (
                  <Link
                    href={"/signin"}
                    className="text-sm font-medium text-brandRed underline-offset-4 hover:underline"
                  >
                    Please sign in to make Checkout
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col md:flex-row justify-center items-center gap-4 py-32"
        >
          <div>
            <Image
              src={emptyCart}
              alt="emptyCart"
              className="w-80 rounded-card p-4 mx-auto"
            />
          </div>
          <div className="max-w-[500px] p-6 py-10 bg-surface border border-lineSoft flex flex-col gap-4 items-center rounded-card text-center">
            <h1 className="text-xl font-bold">
              Your cart is empty
            </h1>
            <p className="text-sm leading-relaxed px-6 -mt-1 text-inkMuted">
              Browse laptops, phones, audio and accessories — your cart lives
              to serve. Give it purpose.
            </p>
            <Link
              href={"/shop"}
              className="bg-ink text-white hover:bg-ink/85 hoverEffect px-8 py-3 rounded-btn text-sm font-medium"
            >
              Continue Shopping
            </Link>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default CartContainer;
