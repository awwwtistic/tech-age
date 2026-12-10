"use client";

import { MdStar } from "react-icons/md";
import Link from "next/link";
import { ProductData } from "../../types";
import AddToCartButton from "./AddToCartButton";
import FormattedPrice from "./FormattedPrice";

interface Props {
  product: ProductData;
}
const ProductInfo = ({ product }: Props) => {
  const category = product?.categories?.[0];
  const specs = [
    { label: "Brand", value: product?.brand },
    { label: "Category", value: category },
    {
      label: "Availability",
      value:
        product?.quantity > 0 ? `In stock (${product.quantity})` : "Out of stock",
    },
    { label: "Rating", value: `${product?.ratings?.toFixed(1)} / 5` },
  ].filter((spec) => spec.value);

  return (
    <div className="flex flex-col gap-5">
      <nav aria-label="Breadcrumb" className="text-xs text-inkMuted">
        <Link href="/" className="hover:text-ink hoverEffect">
          Home
        </Link>
        <span className="mx-2">/</span>
        <Link href="/shop" className="hover:text-ink hoverEffect">
          Shop
        </Link>
        {category && (
          <>
            <span className="mx-2">/</span>
            <Link
              href={`/search?q=${encodeURIComponent(category)}`}
              className="hover:text-ink hoverEffect"
            >
              {category}
            </Link>
          </>
        )}
      </nav>

      {product?.isnew && (
        <span className="w-fit bg-brandRed px-2 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-white">
          New
        </span>
      )}

      <h1 className="text-[34px] font-bold leading-tight text-ink">
        {product?.title}
      </h1>

      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <FormattedPrice
          amount={product?.price}
          className="text-2xl font-medium text-ink"
        />
        {product?.rowprice > product?.price && (
          <>
            <FormattedPrice
              amount={product?.rowprice}
              className="text-base text-inkSubtle line-through"
            />
            <span className="text-sm font-medium text-brandRed">
              Save <FormattedPrice amount={product?.rowprice - product?.price} />
            </span>
          </>
        )}
      </div>

      <div className="flex items-center gap-2">
        <div className="flex items-center gap-0.5" aria-label={`Rated ${product?.ratings} out of 5`}>
          {Array?.from({ length: 5 })?.map((_, index) => {
            const filled = index + 1 <= Math.floor(product?.ratings);
            const halfFilled =
              index + 1 > Math.floor(product?.ratings) &&
              index < Math.ceil(product?.ratings);

            return (
              <MdStar
                key={index}
                className={`text-lg ${
                  filled ? "text-ink" : halfFilled ? "text-ink/40" : "text-line"
                }`}
              />
            );
          })}
        </div>
        <p className="text-sm font-medium text-inkMuted">
          {product?.ratings?.toFixed(1)} / 5
        </p>
      </div>

      <p className="max-w-xl text-[15px] leading-relaxed text-inkMuted">
        {product?.description}
      </p>

      <AddToCartButton item={product} className="rounded-btn py-3.5 text-[15px]" />

      <dl className="mt-2 grid grid-cols-2 gap-x-6">
        {specs.map((spec) => (
          <div key={spec.label} className="border-t border-lineSoft py-3">
            <dt className="text-xs font-bold uppercase tracking-[0.08em] text-inkSubtle">
              {spec.label}
            </dt>
            <dd className="mt-1 text-sm font-medium text-ink">{spec.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
};

export default ProductInfo;
