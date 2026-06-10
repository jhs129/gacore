import * as React from "react";
import Image from "next/image";
import { ClockIcon, MapPinIcon, ArrowRightIcon } from "@heroicons/react/24/outline";
import DateBadge from "./DateBadge";

interface EventCardHorizontalProps {
  title: string;
  startDay: string;
  startMonth: string;
  endDay?: string;
  endMonth?: string;
  time: string;
  location: string;
  href: string;
  linkLabel?: string;
  imageUrl?: string;
  imageAlt?: string;
}

const EventCardHorizontal: React.FC<EventCardHorizontalProps> = ({
  title,
  startDay,
  startMonth,
  endDay,
  endMonth,
  time,
  location,
  href,
  linkLabel = "View details",
  imageUrl,
  imageAlt = "",
}) => (
  <a
    href={href}
    aria-label={`View details for ${title}`}
    className="flex flex-col overflow-hidden rounded-[20px] bg-white shadow-card transition-shadow duration-200 hover:shadow-card-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-green md:flex-row md:items-center"
  >
    <div className="flex min-w-0 flex-1 flex-col gap-6 p-6 md:py-6 md:pl-8 md:pr-0">
      <div className="flex items-center gap-2">
        <DateBadge day={startDay} month={startMonth} />
        {endDay && (
          <>
            <ArrowRightIcon className="h-6 w-6 shrink-0 text-ink" aria-hidden="true" />
            <DateBadge day={endDay} month={endMonth ?? startMonth} />
          </>
        )}
      </div>

      <div className="flex flex-col gap-4">
        <h3 className="font-primary font-normal text-ink text-[22px] leading-[30px] line-clamp-2">
          {title}
        </h3>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <span className="flex items-center gap-2 font-secondary text-sm leading-5 text-ink">
            <ClockIcon className="h-6 w-6 shrink-0" aria-hidden="true" />
            {time}
          </span>
          <span className="flex items-center gap-2 font-secondary text-sm leading-5 text-ink">
            <MapPinIcon className="h-6 w-6 shrink-0" aria-hidden="true" />
            {location}
          </span>
        </div>
      </div>

      <span className="self-start border-b border-brand-green font-secondary font-semibold text-base leading-4 text-brand-green">
        {linkLabel}
      </span>
    </div>

    <div className="relative h-56 w-full shrink-0 md:h-auto md:w-[285px] md:self-stretch">
      {imageUrl ? (
        <Image
          src={imageUrl}
          alt={imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, 285px"
          className="rounded-[20px] object-cover"
        />
      ) : (
        <div className="absolute inset-0 rounded-[20px] bg-gray-200" aria-hidden="true" />
      )}
    </div>
  </a>
);

export default EventCardHorizontal;
