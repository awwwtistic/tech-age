import React from "react";
import { GoRocket } from "react-icons/go";
import { FaClockRotateLeft } from "react-icons/fa6";
import { FaWallet } from "react-icons/fa6";
import { PiChats } from "react-icons/pi";

const data = [
  {
    title: "Free delivery",
    description: "Fast delivery across Mumbai",
    icon: <GoRocket />,
  },
  {
    title: "90 Days Return",
    description: "If goods have problems",
    icon: <FaClockRotateLeft />,
  },
  {
    title: "Secure Payment",
    description: "100% secure payment",
    icon: <FaWallet />,
  },
  {
    title: "24/7 Support",
    description: "Dedicated support",
    icon: <PiChats />,
  },
];

const Facilities = () => {
  return (
    <div className="py-14 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
      {data?.map((item) => (
        <div
          key={item?.title}
          className="flex flex-col sm:flex-row items-center gap-3"
        >
          <span className="text-[28px] text-ink">{item?.icon}</span>
          <div className="text-center sm:text-left">
            <h2 className="uppercase text-sm font-bold tracking-wide">{item?.title}</h2>
            <p className="text-sm text-inkMuted">{item?.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Facilities;
