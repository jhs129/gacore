import * as React from "react";
import Image from "next/image";

const stats = [
  {
    value: "3,000+",
    label: "patients and caregivers supported annually through our tools & resources.",
  },
  {
    value: "1,200+",
    label: "doctors and providers connected to Georgia CORE’s statewide network.",
  },
  {
    value: "250+",
    label: "clinical trials available across Georgia through our statewide research network.",
  },
  {
    value: "20+ years",
    label: "advancing cancer research, education, and navigation across Georgia.",
  },
];

/**
 * Homepage hero: headline + intro on the left, lifestyle image on the right,
 * and an overlapping white stat strip anchored to the bottom edge.
 */
const Hero: React.FC = () => {
  return (
    <section className="relative bg-[#fef2ec] rounded-b-[20px]">
      <div className="mx-auto grid max-w-[1440px] items-center lg:grid-cols-2">
        <div className="flex max-w-[640px] flex-col gap-6 px-6 py-16 md:px-12 lg:px-24 lg:py-32">
          <div className="flex flex-col gap-4 text-ink">
            <h1 className="font-primary text-[40px] leading-[1.1] lg:text-[48px] lg:leading-[58px]">
              Your trusted path to cancer care in Georgia.
            </h1>
            <p className="font-secondary text-[18px] leading-[26px]">
              Georgia CORE brings together researchers, healthcare leaders,
              advocates, and communities to improve cancer outcomes through
              research, education, and advocacy.
            </p>
          </div>
          <a
            href="#"
            className="inline-flex h-10 w-fit items-center justify-center rounded-full bg-brand-green px-6 font-secondary text-base font-semibold text-white transition-colors hover:bg-[#4a6740]"
          >
            Our Story
          </a>
          <div className="mt-2 flex items-center gap-8" aria-hidden="true">
            <span className="h-1 w-16 rounded-full bg-brand-green" />
            <span className="h-1 w-16 rounded-full bg-[#d6d5d5]" />
            <span className="h-1 w-16 rounded-full bg-[#d6d5d5]" />
          </div>
        </div>

        <div className="relative min-h-[320px] self-stretch lg:min-h-[600px]">
          <Image
            src="/home2/hero-bg.png"
            alt="A person enjoying the outdoors"
            fill
            sizes="(max-width: 992px) 100vw, 50vw"
            className="rounded-b-[20px] object-cover object-bottom"
            priority
          />
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-12 lg:px-14 lg:-mb-16">
        <div className="grid gap-6 rounded-[20px] bg-white px-8 py-8 shadow-card sm:grid-cols-2 lg:grid-cols-4 lg:px-24">
          {stats.map((stat) => (
            <div key={stat.value} className="flex flex-col gap-3 text-ink">
              <p className="font-primary text-[48px] leading-[58px]">
                {stat.value}
              </p>
              <p className="font-secondary text-sm leading-5">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
