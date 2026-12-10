"use client";
import { resetCart } from "@/redux/shoppersSlice";
import { StoreState } from "@/types";
import { useSession } from "next-auth/react";
import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import Loader from "./Loader";
import Link from "next/link";
import {
  HiCheckCircle,
  HiHome,
  HiInformationCircle,
  HiMail,
} from "react-icons/hi";

const SuccessContainer = ({ id }: { id: string }) => {
  const { cart } = useSelector((state: StoreState) => state?.shoppers);
  const dispatch = useDispatch();
  const { data: session, status } = useSession();
  const email = session?.user?.email;
  const [loading, setLoading] = useState(false);
  const savingOrderRef = useRef<string | null>(null);

  useEffect(() => {
    if (status !== "authenticated" || !email || !cart.length) return;

    const orderKey = `${id}:${email}:${cart
      .map((item) => `${item._id}:${item.quantity}:${item.price}`)
      .join("|")}`;

    // Session/cart object identity changes during rehydration used to retrigger
    // this effect and POST the same order several times.
    if (savingOrderRef.current === orderKey) return;
    savingOrderRef.current = orderKey;

    let cancelled = false;

    const saveOrder = async () => {
      setLoading(true);
      try {
        const totalAmt = cart.reduce(
          (sum, item) => sum + item?.price * item?.quantity,
          0
        );
        const response = await fetch("/api/saveorder", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            cart,
            email,
            id,
            totalAmt,
          }),
        });

        const data = await response.json();
        if (data?.success) {
          dispatch(resetCart());
        } else {
          savingOrderRef.current = null;
          toast.error(data?.message || "Failed to save your order");
        }
      } catch {
        savingOrderRef.current = null;
        toast.error("Failed to save your order");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    saveOrder();

    return () => {
      cancelled = true;
    };
  }, [cart, dispatch, email, id, status]);
  return (
    <div>
      {loading || status === "loading" ? (
        <Loader
          title={`Payment is processing... Please do not press back button`}
        />
      ) : (
        <div className="flex min-h-[60vh] items-center justify-center px-4 py-24">
          <div className="w-full max-w-md space-y-8 text-center">
            <div className="relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-32 w-32 rounded-full bg-canvas"></div>
              </div>
              <div className="relative">
                <HiCheckCircle className="mx-auto h-24 w-24 text-ink" />
              </div>
            </div>
            <h2 className="mt-6 text-[32px] font-bold leading-tight text-ink">
              Success!
            </h2>
            <p className="mt-2 text-sm text-inkMuted">
              Your action has been completed successfully.
            </p>
            <div className="mt-8 space-y-6">
              <p className="text-[15px] leading-relaxed text-inkMuted">
                Thank you for your submission. We&apos;ve received your
                information and will process it shortly. You should receive a
                confirmation email within the next few minutes.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link
                  href="/"
                  className="inline-flex items-center px-6 py-3 bg-ink text-white text-sm font-medium rounded-btn hover:bg-ink/85 hoverEffect"
                >
                  <HiHome className="mr-2 h-5 w-5" />
                  Home
                </Link>
                <Link
                  href="/orders"
                  className="inline-flex items-center px-6 py-3 bg-surface text-ink border border-line text-sm font-medium rounded-btn hover:border-ink hoverEffect"
                >
                  <HiInformationCircle className="mr-2 h-5 w-5" />
                  Orders
                </Link>
                <Link
                  href="/shop"
                  className="inline-flex items-center px-6 py-3 bg-surface text-ink border border-line text-sm font-medium rounded-btn hover:border-ink hoverEffect"
                >
                  <HiMail className="mr-2 h-5 w-5" />
                  Continue Shopping
                </Link>
              </div>
            </div>
            <div className="mt-10 flex justify-center space-x-4">
              <div className="h-3 w-3 rounded-full bg-line"></div>
              <div className="h-3 w-3 rounded-full bg-line"></div>
              <div className="h-3 w-3 rounded-full bg-ink"></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SuccessContainer;
