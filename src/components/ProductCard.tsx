import React from "react";
import { ProductData } from "../../types";
import Link from "next/link";
import Image from "next/image";
import { urlFor } from "@/sanity/lib/image";
import { MdStar } from "react-icons/md";
import FormattedPrice from "./FormattedPrice";
import AddToCartButton from "./AddToCartButton";

const ProductCard = ({ item }: { item: ProductData }) => {
  const href = `/product/${item?.slug?.current}`;
  const category = item?.categories?.[0];

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-card border border-lineSoft bg-surface">
      {item?.isnew && (
        <span className="absolute left-4 top-4 z-10 bg-brandRed px-2 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-white">
          New
        </span>
      )}
      <Link href={href} className="block bg-surface px-6 pt-8" aria-label={item?.title}>
        {item?.image ? (
          <Image
            src={urlFor(item.image)?.url()}
            alt={item?.title}
            width={500}
            height={500}
            className="mx-auto h-52 w-full object-contain group-hover:scale-[1.03] hoverEffect"
          />
        ) : (
          <div className="mx-auto h-52 w-full bg-canvas" />
        )}
      </Link>
      <div className="flex flex-1 flex-col items-center px-5 pb-5 pt-4 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.08em] text-inkSubtle">
          {item?.brand}
          {category ? ` · ${category}` : ""}
        </p>
        <h2 className="mt-2 line-clamp-1 text-[20px] font-medium leading-snug text-ink">
          <Link href={href} className="hover:text-brandRed hoverEffect">
            {item?.title}
          </Link>
        </h2>
        <div className="mt-2 flex items-center gap-1" aria-label={`Rated ${item?.ratings} out of 5`}>
          {Array?.from({ length: 5 })?.map((_, index) => {
            const filled = index + 1 <= Math.floor(item?.ratings);
            const halfFilled =
              index + 1 > Math.floor(item?.ratings) &&
              index < Math.ceil(item?.ratings);

            return (
              <MdStar
                key={index}
                className={`text-sm ${
                  filled ? "text-ink" : halfFilled ? "text-ink/40" : "text-line"
                }`}
              />
            );
          })}
          <span className="ml-1 text-xs font-medium text-inkMuted">
            {item?.ratings?.toFixed(1)}
          </span>
        </div>
        <p className="mt-3 line-clamp-2 min-h-[42px] text-sm leading-relaxed text-inkMuted">
          {item?.description}
        </p>
        <div className="mt-3 flex items-baseline justify-center gap-2.5">
          <FormattedPrice
            amount={item?.price}
            className="text-[15px] font-medium text-ink"
          />
          {item?.rowprice > item?.price && (
            <FormattedPrice
              amount={item?.rowprice}
              className="text-sm text-inkSubtle line-through"
            />
          )}
        </div>
        <div className="mt-auto w-full pt-4">
          <AddToCartButton item={item} />
          <Link
            href={href}
            className="mt-3 inline-block text-sm font-medium text-ink underline-offset-4 hover:text-brandRed hover:underline hoverEffect"
          >
            Learn more ›
          </Link>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
