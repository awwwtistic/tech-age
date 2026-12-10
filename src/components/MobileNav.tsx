"use client";

import { useState } from "react";
import Link from "next/link";
import { HiMenuAlt2, HiX } from "react-icons/hi";
import { navBarList } from "@/constants";

interface Props {
  signedIn: boolean;
}

const MobileNav = ({ signedIn }: Props) => {
  const [open, setOpen] = useState(false);

  const links = [
    ...navBarList,
    { title: signedIn ? "Dashboard" : "Sign in", link: signedIn ? "/dashboard" : "/signin" },
    ...(signedIn ? [{ title: "Orders", link: "/orders" }] : []),
    // Studio link intentionally hidden (see Header.tsx).
  ];

  return (
    <div className="relative inline-flex md:hidden">
      <button
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Toggle navigation menu"
        aria-expanded={open}
        className="flex items-center justify-center w-9 h-9 cursor-pointer text-2xl text-ink"
      >
        {open ? <HiX /> : <HiMenuAlt2 />}
      </button>
      {open && (
        <nav className="absolute right-0 top-11 w-52 z-50 flex flex-col py-2 bg-surface border border-lineSoft rounded-card shadow-float">
          {links.map((item) => (
            <Link
              href={item.link}
              key={item.link}
              onClick={() => setOpen(false)}
              className="px-4 py-2.5 text-sm font-medium text-ink hover:text-brandRed hoverEffect"
            >
              {item.title}
            </Link>
          ))}
        </nav>
      )}
    </div>
  );
};

export default MobileNav;
