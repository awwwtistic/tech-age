import React from "react";
import { BannerData } from "../../types";
import { getBannersData } from "@/lib/getData";
import Image from "next/image";
import { urlFor } from "@/sanity/lib/image";
import Link from "next/link";
import FormattedPrice from "./FormattedPrice";

const Banner = async () => {
  const banners: BannerData[] = await getBannersData();
  const singleBanner = banners?.[0];

  if (!singleBanner) return null;

  const primaryLinkClass =
    "inline-flex items-center justify-center bg-ink text-white text-sm font-medium px-7 py-3 rounded-btn hover:bg-ink/80 hoverEffect";
  const secondaryLinkClass =
    "inline-flex items-center text-sm font-medium text-ink underline-offset-4 hover:text-brandRed hover:underline hoverEffect";

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
      {/* Hero product */}
      <div className="overflow-hidden rounded-card border border-lineSoft bg-surface md:col-span-2">
        <div className="grid h-full items-center md:grid-cols-2">
          <div className="flex flex-col items-start gap-4 p-8 lg:p-12">
            <span className="text-xs font-bold uppercase tracking-[0.08em] text-brandRed">
              Sale
            </span>
            <p className="text-[28px] font-medium leading-tight text-ink">
              {singleBanner?.title}
            </p>
            <h2 className="max-w-md text-4xl font-bold leading-[1.15] text-ink lg:text-5xl">
              {singleBanner?.subtitle}
            </h2>
            <p className="max-w-sm text-sm leading-relaxed text-inkMuted">
              {singleBanner?.description}
            </p>
            <p className="text-[15px] font-medium text-ink">
              <FormattedPrice amount={singleBanner?.price} />
            </p>
            <div className="flex flex-wrap items-center gap-5 pt-1">
              <Link href={"/shop"} className={primaryLinkClass}>
                Buy Now
              </Link>
              <Link href={"/shop"} className={secondaryLinkClass}>
                Learn more ›
              </Link>
            </div>
          </div>
          {singleBanner?.image && (
            <div className="bg-canvas p-6 lg:p-10">
              <Image
                width={800}
                height={600}
                src={urlFor(singleBanner?.image)?.url()}
                alt={singleBanner.title}
                priority
                className="mx-auto h-72 w-full object-contain md:h-[380px]"
              />
            </div>
          )}
        </div>
      </div>

      {/* Secondary series cards */}
      <div className="flex flex-col gap-5">
        {banners.slice(1, 3).map((item: BannerData) => (
          <div
            key={item._id}
            className="flex flex-1 items-center overflow-hidden rounded-card border border-lineSoft bg-surface p-6 group"
          >
            <div className="flex w-1/2 flex-col">
              <div>
                <p className="text-[20px] font-medium leading-snug text-ink">{item?.title}</p>
                <h2 className="mt-1 text-[28px] font-bold leading-tight text-ink">
                  {item?.subtitle}
                </h2>
              </div>
              <p className="mt-3 text-sm text-inkMuted">
                From{" "}
                <FormattedPrice
                  amount={item?.price}
                  className="font-medium text-ink"
                />
              </p>
              <Link href={"/shop"} className={`mt-4 ${secondaryLinkClass}`}>
                Shop now ›
              </Link>
            </div>
            <Image
              src={urlFor(item?.image).url()}
              alt={item.title}
              width={500}
              height={500}
              className="h-44 w-1/2 object-contain group-hover:scale-[1.03] hoverEffect"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Banner;
