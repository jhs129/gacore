import * as React from "react";
import Image from "next/image";

export interface ContentMediaProps {
  titleLead: string;
  titleEmphasis: string;
  body: string;
  ctaLabel: string;
  ctaHref?: string;
  imageSrc: string;
  imageAlt: string;
  /** When true, the image is placed on the left and text on the right. */
  reverse?: boolean;
}

/**
 * Two-column content module: a heading with an italic, hand-underlined emphasis
 * word, supporting copy, and an outlined pill CTA paired with a square image.
 */
const ContentMedia: React.FC<ContentMediaProps> = ({
  titleLead,
  titleEmphasis,
  body,
  ctaLabel,
  ctaHref = "#",
  imageSrc,
  imageAlt,
  reverse = false,
}) => {
  return (
    <section className="px-6 py-20 md:px-12 lg:px-24">
      <div
        className={`mx-auto flex max-w-[1246px] flex-col items-center gap-14 lg:flex-row ${
          reverse ? "lg:flex-row-reverse" : ""
        }`}
      >
        <div className="flex w-full flex-col gap-8 lg:w-[575px]">
          <div className="flex flex-col gap-6">
            <h2 className="font-primary text-[36px] leading-[45px] text-ink">
              {titleLead}{" "}
              <span className="relative inline-block italic">
                {titleEmphasis}
                <Image
                  src="/home2/underline.svg"
                  alt=""
                  width={166}
                  height={7}
                  className="absolute -bottom-2 left-0 w-full"
                />
              </span>
            </h2>
            <p className="font-secondary text-[18px] leading-[26px] text-ink">
              {body}
            </p>
          </div>
          <a
            href={ctaHref}
            className="inline-flex h-11 w-fit items-center justify-center rounded-full border-[1.5px] border-brand-green px-6 font-secondary text-base font-semibold text-brand-green transition-colors hover:bg-brand-green hover:text-white"
          >
            {ctaLabel}
          </a>
        </div>

        <div className="relative aspect-square w-full overflow-hidden rounded-[20px] lg:w-[615px]">
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            sizes="(max-width: 992px) 100vw, 615px"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default ContentMedia;
