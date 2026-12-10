import React from "react";
import Container from "./Container";
import Logo from "./Logo";
import Link from "next/link";
import { MdStar } from "react-icons/md";
import { businessInfo } from "@/constants";

const columns = [
  {
    title: "Shop",
    links: [
      { label: "All Products", href: "/shop" },
      { label: "Laptops", href: "/search?q=Laptops" },
      { label: "Smartphones", href: "/search?q=Smartphones" },
      { label: "Tablets", href: "/search?q=Tablets" },
      { label: "Audio", href: "/search?q=Audio" },
    ],
  },
  {
    title: "Your Account",
    links: [
      { label: "Sign In", href: "/signin" },
      { label: "Dashboard", href: "/dashboard" },
      { label: "Cart", href: "/cart" },
      { label: "Your Orders", href: "/orders" },
    ],
  },
  {
    title: "Visit Us",
    links: [
      { label: "Contact & Hours", href: "/contact" },
      { label: "Get Directions", href: businessInfo.directionsUrl, external: true },
      { label: `Call ${businessInfo.phoneDisplay}`, href: businessInfo.phoneHref },
      { label: `Instagram ${businessInfo.instagramHandle}`, href: businessInfo.instagramUrl, external: true },
    ],
  },
];

const Footer = () => {
  return (
    <footer className="bg-surface border-t border-lineSoft mt-20">
      <Container className="py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
        <div className="lg:col-span-2 flex flex-col gap-4">
          <Logo />
          <p className="max-w-sm text-sm leading-relaxed text-inkMuted">
            {businessInfo.blurb}
          </p>
          <a
            href={businessInfo.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-fit items-center gap-1.5 text-sm font-medium text-ink hover:text-brandRed hoverEffect"
            aria-label={`Rated ${businessInfo.rating} from ${businessInfo.reviewCount} Google reviews — view on Google Maps`}
          >
            <MdStar className="text-base text-ink" aria-hidden />
            {businessInfo.rating} · {businessInfo.reviewCount} Google reviews
          </a>
        </div>
        {columns.map((column) => (
          <div key={column.title}>
            <h3 className="text-xs font-bold uppercase tracking-[0.08em] text-ink mb-4">
              {column.title}
            </h3>
            <div className="flex flex-col">
              {column.links.map((link) =>
                "external" in link && link.external ? (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="py-1.5 text-sm text-inkMuted hover:text-ink hoverEffect"
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="py-1.5 text-sm text-inkMuted hover:text-ink hoverEffect"
                  >
                    {link.label}
                  </Link>
                )
              )}
            </div>
          </div>
        ))}
      </Container>
      <div className="border-t border-lineSoft">
        <Container className="py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-inkSubtle">
          <p>© {new Date().getFullYear()} TechAge. All rights reserved.</p>
          <p>Kandivali East, Mumbai · {businessInfo.hours}</p>
        </Container>
      </div>
    </footer>
  );
};

export default Footer;
