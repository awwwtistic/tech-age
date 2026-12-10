"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const categories = [
  { label: "All Products", href: "/shop" },
  { label: "Laptops", href: "/search?q=Laptops" },
  { label: "Smartphones", href: "/search?q=Smartphones" },
  { label: "Tablets", href: "/search?q=Tablets" },
  { label: "Audio", href: "/search?q=Audio" },
  { label: "Wearables", href: "/search?q=Wearables" },
  { label: "Accessories", href: "/search?q=Accessories" },
];

const hiddenPrefixes = ["/cart", "/orders", "/signin", "/dashboard", "/success", "/studio", "/contact"];

const CategoryNav = () => {
  const pathname = usePathname();
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("q");
    if (pathname === "/shop" || pathname?.startsWith("/product")) {
      setActive("All Products");
    } else if (q) {
      const match = categories.find(
        (c) => c.label.toLowerCase() === q.trim().toLowerCase()
      );
      setActive(match?.label ?? null);
    } else {
      setActive(null);
    }
  }, [pathname]);

  if (!pathname || hiddenPrefixes.some((prefix) => pathname.startsWith(prefix))) {
    return null;
  }

  return (
    <nav aria-label="Product categories" className="bg-surface border-b border-lineSoft">
      <div className="mx-auto flex max-w-shell gap-8 overflow-x-auto px-4 pt-3 sm:px-6 lg:px-10">
        {categories.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            onClick={() => setActive(item.label)}
            aria-current={active === item.label ? "true" : undefined}
            className={`category-tab ${active === item.label ? "category-tab-active" : ""}`}
          >
            {item.label}
          </Link>
        ))}
      </div>
    </nav>
  );
};

export default CategoryNav;
