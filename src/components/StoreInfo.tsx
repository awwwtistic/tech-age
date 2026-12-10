import Link from "next/link";
import { MdAccessTime, MdLocationOn, MdPhone, MdStar } from "react-icons/md";
import { businessInfo } from "@/constants";

const StoreInfo = () => {
  return (
    <section className="mt-16 lg:mt-20" aria-labelledby="visit-store-heading">
      <h2
        id="visit-store-heading"
        className="text-[32px] font-bold leading-tight text-ink lg:text-[40px]"
      >
        Visit our Kandivali East store
      </h2>
      <p className="mt-2 max-w-xl text-sm leading-relaxed text-inkMuted">
        Sales, accessories and professional laptop &amp; mobile repair —
        walk in or call us.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
        <div className="rounded-card border border-lineSoft bg-surface p-6">
          <MdLocationOn className="text-2xl text-ink" aria-hidden />
          <h3 className="mt-4 text-[20px] font-medium text-ink">Store address</h3>
          <address className="mt-2 text-sm not-italic leading-relaxed text-inkMuted">
            {businessInfo.addressLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={businessInfo.directionsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center bg-ink px-5 py-2.5 text-sm font-medium text-white rounded-btn hover:bg-ink/85 hoverEffect"
            >
              Get Directions
            </a>
            <a
              href={businessInfo.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center border border-line bg-surface px-5 py-2.5 text-sm font-medium text-ink rounded-btn hover:border-ink hoverEffect"
            >
              View on Maps
            </a>
          </div>
        </div>

        <div className="rounded-card border border-lineSoft bg-surface p-6">
          <MdAccessTime className="text-2xl text-ink" aria-hidden />
          <h3 className="mt-4 text-[20px] font-medium text-ink">Hours &amp; contact</h3>
          <p className="mt-2 text-sm text-inkMuted">{businessInfo.hours}</p>
          <p className="mt-4">
            <a
              href={businessInfo.phoneHref}
              className="inline-flex items-center gap-2 text-[15px] font-medium text-ink hover:text-brandRed hoverEffect"
            >
              <MdPhone aria-hidden /> {businessInfo.phoneDisplay}
            </a>
          </p>
          <ul className="mt-3 space-y-1.5 text-sm text-inkMuted">
            {businessInfo.enquiries.map((item) => (
              <li key={item.display}>
                {item.label}:{" "}
                <a href={item.href} className="font-medium text-ink hover:text-brandRed hoverEffect">
                  {item.display}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-card border border-lineSoft bg-surface p-6">
          <div className="flex items-center gap-1" aria-label={`Rated ${businessInfo.rating} out of 5`}>
            {Array.from({ length: 5 }).map((_, index) => (
              <MdStar
                key={index}
                className={`text-xl ${
                  index + 1 <= Math.floor(businessInfo.rating)
                    ? "text-ink"
                    : index < Math.ceil(businessInfo.rating)
                      ? "text-ink/40"
                      : "text-line"
                }`}
              />
            ))}
          </div>
          <h3 className="mt-4 text-[20px] font-medium text-ink">
            {businessInfo.rating} from {businessInfo.reviewCount} Google reviews
          </h3>
          <blockquote className="mt-2 text-sm leading-relaxed text-inkMuted">
            “{businessInfo.reviewQuote}”
          </blockquote>
          <p className="mt-3 text-xs text-inkSubtle">— Google review</p>
        </div>
      </div>
    </section>
  );
};

export default StoreInfo;
