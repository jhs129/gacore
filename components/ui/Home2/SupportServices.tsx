import * as React from "react";
import Image from "next/image";
import { NavigatorIcon, SupportIcon, SearchIcon } from "./icons";

const cards = [
  {
    Icon: NavigatorIcon,
    title: "Talk to a patient navigator",
    body: "Get help coordinating care, finding answers, or building a survivorship plan.",
    linkLabel: "Find a navigator",
  },
  {
    Icon: SupportIcon,
    title: "Join a support group",
    body: "Connect with others who’ve been there, in person or virtually.",
    linkLabel: "Find a support group",
  },
  {
    Icon: SearchIcon,
    title: "Explore additional resources",
    body: "Browse guides, programs, and services built for life after treatment.",
    linkLabel: "View all resources",
  },
];

/**
 * Full-width lifestyle image with an overlapping white card that holds a
 * headline and three support-service cards.
 */
const SupportServices: React.FC = () => {
  return (
    <section className="flex flex-col items-center">
      <div className="relative h-[400px] w-full lg:h-[810px]">
        <Image
          src="/home2/support-bg.jpg"
          alt="A group of people in a sunlit field"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>

      <div className="relative z-10 -mt-40 w-full max-w-[1248px] px-6 lg:-mt-[200px] lg:px-0">
        <div className="flex flex-col gap-12 rounded-[20px] bg-white px-6 pb-10 pt-12 shadow-card md:px-12">
          <h2 className="font-primary text-[28px] leading-9 text-ink">
            Together, we can transform cancer care in Georgia.
          </h2>
          <div className="flex flex-col gap-4 lg:flex-row">
            {cards.map(({ Icon, title, body, linkLabel }) => (
              <div
                key={title}
                className="flex flex-1 flex-col gap-8 rounded-[20px] bg-white p-6 shadow-card"
              >
                <Icon className="size-10 text-ink" />
                <div className="flex flex-col gap-4">
                  <h3 className="font-primary text-[18px] leading-[25px] text-ink">
                    {title}
                  </h3>
                  <p className="font-secondary text-base leading-[26px] text-ink">
                    {body}
                  </p>
                  <a
                    href="#"
                    className="w-fit border-b border-brand-green font-secondary text-base font-semibold text-brand-green"
                  >
                    {linkLabel}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SupportServices;
