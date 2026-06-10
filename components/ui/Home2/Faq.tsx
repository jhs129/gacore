"use client";

import * as React from "react";
import { ChevronIcon } from "./icons";

interface FaqItem {
  question: string;
  answer: string;
}

const faqs: FaqItem[] = [
  {
    question:
      "How can Georgia CORE support me or my loved one through cancer?",
    answer:
      "Lorem ipsum dolor sit amet consectetur. Sed vitae sapien magna nisi donec ut bibendum pulvinar. Tellus eleifend faucibus id id vel ultrices aliquam id. Mauris mi vivamus fringilla est felis odio aliquet cursus laoreet. Bibendum sit quis platea congue in et.",
  },
  {
    question: "How do I find a cancer clinical trial that's right for me?",
    answer:
      "Lorem ipsum dolor sit amet consectetur. Sed vitae sapien magna nisi donec ut bibendum pulvinar. Tellus eleifend faucibus id id vel ultrices aliquam id.",
  },
  {
    question:
      "How do I know if the cancer information I find online is trustworthy?",
    answer:
      "Lorem ipsum dolor sit amet consectetur. Sed vitae sapien magna nisi donec ut bibendum pulvinar. Tellus eleifend faucibus id id vel ultrices aliquam id.",
  },
  {
    question: "What if I can't afford treatment or screenings?",
    answer:
      "Lorem ipsum dolor sit amet consectetur. Sed vitae sapien magna nisi donec ut bibendum pulvinar. Tellus eleifend faucibus id id vel ultrices aliquam id.",
  },
  {
    question: "Where can I find support beyond medical treatment?",
    answer:
      "Lorem ipsum dolor sit amet consectetur. Sed vitae sapien magna nisi donec ut bibendum pulvinar. Tellus eleifend faucibus id id vel ultrices aliquam id.",
  },
];

const FaqRow = ({
  item,
  isOpen,
  onToggle,
}: {
  item: FaqItem;
  isOpen: boolean;
  onToggle: () => void;
}) => (
  <div className="border-b border-[#d6d5d5] py-6">
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={isOpen}
      className="flex w-full items-center justify-between gap-6 text-left"
    >
      <span className="font-primary text-[18px] leading-[25px] text-ink">
        {item.question}
      </span>
      <ChevronIcon
        className={`size-3 shrink-0 text-ink transition-transform ${
          isOpen ? "rotate-180" : ""
        }`}
      />
    </button>
    {isOpen && (
      <div className="flex flex-col gap-4 pr-10 pt-4">
        <p className="font-secondary text-base leading-[26px] text-ink">
          {item.answer}
        </p>
        <a
          href="#"
          className="w-fit border-b border-brand-green font-secondary text-base font-semibold text-brand-green"
        >
          Learn more
        </a>
      </div>
    )}
  </div>
);

/**
 * Two-thirds-width FAQ: a heading on the left and an accordion of common
 * questions on the right, with the first item open by default.
 */
const Faq: React.FC = () => {
  const [openIndex, setOpenIndex] = React.useState(0);

  return (
    <section className="bg-[#fef2ec] px-6 py-20 md:px-12 lg:px-24">
      <div className="mx-auto flex max-w-[1246px] flex-col gap-12 lg:flex-row lg:gap-24">
        <h2 className="font-primary text-[28px] leading-9 text-ink lg:w-[320px] lg:shrink-0">
          Frequently asked questions
        </h2>
        <div className="flex-1">
          {faqs.map((item, i) => (
            <FaqRow
              key={item.question}
              item={item}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Faq;
