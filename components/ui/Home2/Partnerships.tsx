import * as React from "react";
import Image from "next/image";

const partnerLogos = [
  { src: "/home2/logo-2.png", alt: "Partner logo", w: 70, h: 82 },
  { src: "/home2/logo-3.png", alt: "Partner logo", w: 141, h: 87 },
  { src: "/home2/logo-4.png", alt: "Partner logo", w: 131, h: 71 },
  { src: "/home2/logo-5.svg", alt: "Partner logo", w: 136, h: 29 },
  { src: "/home2/logo-6.png", alt: "NCORP partner logo", w: 149, h: 52 },
  { src: "/home2/logo-7.png", alt: "Georgia Cancer Control Consortium logo", w: 158, h: 52 },
  { src: "/home2/logo-8.png", alt: "NGHS partner logo", w: 106, h: 76 },
  { src: "/home2/logo-9.png", alt: "Partner logo", w: 100, h: 26 },
  { src: "/home2/logo-10.png", alt: "CPN partner logo", w: 90, h: 66 },
];

/**
 * "Featured partnerships": a highlighted GASCO partnership with a logo wall and
 * a pull-quote from a partner.
 */
const Partnerships: React.FC = () => {
  return (
    <section className="bg-[#fef2ec] px-6 py-20 md:px-12 lg:px-24">
      <div className="mx-auto flex max-w-[1246px] flex-col gap-12">
        <h2 className="font-primary text-[36px] leading-[45px] text-ink">
          Featured partnerships
        </h2>

        <div className="flex flex-col gap-[72px]">
          <div className="flex flex-col gap-[127px] lg:flex-row">
            <div className="flex w-full flex-col gap-8 lg:w-[405px] lg:shrink-0">
              <div className="flex flex-col gap-6">
                <Image
                  src="/home2/logo-gasco.png"
                  alt="GASCO logo"
                  width={238}
                  height={59}
                  className="h-[59px] w-auto object-contain"
                />
                <p className="font-secondary text-base leading-[1.5] text-black">
                  Georgia CORE partners with GASCO to expand oncology research,
                  increase access to clinical trials, and enhance cancer care
                  across Georgia.
                </p>
              </div>
              <a
                href="#"
                className="inline-flex h-11 w-fit items-center justify-center rounded-full border-[1.5px] border-brand-green px-6 font-secondary text-base font-semibold text-brand-green transition-colors hover:bg-brand-green hover:text-white"
              >
                Learn more
              </a>
            </div>

            <div className="grid flex-1 grid-cols-2 items-center gap-x-10 gap-y-8 opacity-[0.64] sm:grid-cols-3">
              {partnerLogos.map((logo, i) => (
                <div
                  key={i}
                  className="flex h-[88px] items-center justify-center"
                >
                  <Image
                    src={logo.src}
                    alt={logo.alt}
                    width={logo.w}
                    height={logo.h}
                    className="max-h-full w-auto object-contain"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="h-px w-full bg-[#d6d5d5]" />

          <blockquote className="flex w-full max-w-[966px] flex-col gap-4 border-l-2 border-[#f9a77e] pl-6 text-ink">
            <p className="font-primary text-[22px] italic leading-[1.35]">
              Lorem ipsum dolor sit amet consectetur. Sed vitae sapien magna
              nisi donec ut bibendum pulvinar. Tellus eleifend faucibus id id
              vel ultrices aliquam id. Mauris mi vivamus fringilla est felis
              odio aliquet cursus laoreet. Bibendum sit quis platea congue in
              et.
            </p>
            <cite className="font-secondary text-[15px] not-italic">
              — Partner
            </cite>
          </blockquote>
        </div>
      </div>
    </section>
  );
};

export default Partnerships;
