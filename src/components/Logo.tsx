import Image from "next/image";
import Link from "next/link";
import React from "react";
import { twMerge } from "tailwind-merge";

const Logo = ({ className }: { className?: string }) => {
  return (
    <Link
      href={"/"}
      aria-label="TechAge home"
      className="inline-flex items-center gap-2.5 shrink-0"
    >
      <Image
        src="/techage-mark.svg"
        alt="TechAge logo"
        width={40}
        height={40}
        priority
        className="h-10 w-10"
      />
      <span
        className={twMerge(
          "text-[22px] leading-none font-extrabold tracking-tight text-ink",
          className
        )}
      >
        Tech<span className="text-brandBlue">Age</span>
      </span>
    </Link>
  );
};

export default Logo;
