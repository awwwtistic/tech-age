import Container from "@/components/Container";
import { businessInfo } from "@/constants";
import { MdAccessTime, MdLocationOn, MdPhone, MdStar } from "react-icons/md";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact — TechAge Computer Zone, Kandivali East",
  description:
    "Visit Tech-Age Computer Zone at Shop No. 2 & 3, Suryakiran Tower, Akurli Road, Kandivali East, Mumbai 400101. Open daily 10 AM–10 PM. Call +91 98703 57266.",
};

const ContactPage = () => {
  return (
    <Container className="py-10 lg:py-14">
      <h1 className="text-[32px] font-bold leading-tight text-ink lg:text-[40px]">
        Contact {businessInfo.name}
      </h1>
      <p className="mt-2 max-w-xl text-sm leading-relaxed text-inkMuted">
        {businessInfo.blurb}
      </p>

      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
        <section className="rounded-card border border-lineSoft bg-surface p-6" aria-label="Store address">
          <MdLocationOn className="text-2xl text-ink" aria-hidden />
          <h2 className="mt-4 text-[20px] font-medium text-ink">Visit the store</h2>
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
              View on Google Maps
            </a>
          </div>
        </section>

        <section className="rounded-card border border-lineSoft bg-surface p-6" aria-label="Opening hours and phone numbers">
          <MdAccessTime className="text-2xl text-ink" aria-hidden />
          <h2 className="mt-4 text-[20px] font-medium text-ink">Hours &amp; phone</h2>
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
        </section>

        <section className="rounded-card border border-lineSoft bg-surface p-6" aria-label="Reviews and social profiles">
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
          <h2 className="mt-4 text-[20px] font-medium text-ink">
            {businessInfo.rating} from {businessInfo.reviewCount} Google reviews
          </h2>
          <blockquote className="mt-2 text-sm leading-relaxed text-inkMuted">
            “{businessInfo.reviewQuote}”
          </blockquote>
          <p className="mt-4 text-sm text-inkMuted">
            Instagram:{" "}
            <a
              href={businessInfo.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-ink underline-offset-4 hover:text-brandRed hover:underline hoverEffect"
            >
              {businessInfo.instagramHandle}
            </a>
          </p>
        </section>
      </div>
    </Container>
  );
};

export default ContactPage;
