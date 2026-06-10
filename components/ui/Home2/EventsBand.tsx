import * as React from "react";
import Image from "next/image";
import { ArrowIcon, ClockIcon, LocationIcon } from "./icons";

interface EventDate {
  day: string;
  month: string;
}

interface HomeEvent {
  dates: EventDate[];
  title: string;
  time: string;
  location: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
}

const events: HomeEvent[] = [
  {
    dates: [{ day: "23", month: "JUL" }],
    title: "Debates & Didactics Conference",
    time: "All day",
    location: "Sea Island, GA",
    href: "#",
    imageSrc: "/home2/event-1.png",
    imageAlt: "Debates & Didactics Conference",
  },
  {
    dates: [
      { day: "23", month: "JUL" },
      { day: "26", month: "JUL" },
    ],
    title: "2026 Southeastern Multidisciplinary…",
    time: "All day",
    location: "Bluffton, SC",
    href: "#",
    imageSrc: "/home2/event-2.png",
    imageAlt: "2026 Southeastern Multidisciplinary conference",
  },
];

const DateBadge = ({ date }: { date: EventDate }) => (
  <div className="flex flex-col items-center rounded-[7px] bg-[#fef2ec] px-3 py-2 text-center text-ink">
    <span className="font-primary text-[28px] leading-9">{date.day}</span>
    <span className="font-secondary text-sm leading-5">{date.month}</span>
  </div>
);

const MetaItem = ({
  icon,
  children,
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
}) => (
  <div className="flex items-center gap-2 text-ink">
    <span className="text-ink">{icon}</span>
    <span className="font-secondary text-sm leading-5">{children}</span>
  </div>
);

const EventCard = ({ event }: { event: HomeEvent }) => (
  <a
    href={event.href}
    className="group flex flex-1 flex-col overflow-hidden rounded-[20px] bg-white shadow-card transition-shadow hover:shadow-card-hover lg:flex-row lg:items-stretch"
  >
    <div className="flex flex-1 flex-col gap-6 p-8">
      <div className="flex items-center gap-2">
        {event.dates.map((date, i) => (
          <React.Fragment key={i}>
            {i > 0 && <ArrowIcon className="size-6 text-ink" />}
            <DateBadge date={date} />
          </React.Fragment>
        ))}
      </div>
      <div className="flex flex-col gap-4">
        <h3 className="font-primary text-[22px] leading-[30px] text-ink">
          {event.title}
        </h3>
        <div className="flex items-center gap-6">
          <MetaItem icon={<ClockIcon className="size-6" />}>
            {event.time}
          </MetaItem>
          <MetaItem icon={<LocationIcon className="size-6" />}>
            {event.location}
          </MetaItem>
        </div>
      </div>
      <span className="w-fit border-b border-brand-green font-secondary text-base font-semibold text-brand-green">
        View details
      </span>
    </div>
    <div className="relative h-56 w-full shrink-0 lg:h-auto lg:w-[290px]">
      <Image
        src={event.imageSrc}
        alt={event.imageAlt}
        fill
        sizes="(max-width: 992px) 100vw, 290px"
        className="object-cover"
      />
    </div>
  </a>
);

/**
 * Events band: an invitational header with a hand-underlined emphasis phrase
 * and a row of horizontal event cards.
 */
const EventsBand: React.FC = () => {
  return (
    <section className="px-6 md:px-12 lg:px-24">
      <div className="mx-auto max-w-[1248px]">
        <div className="flex flex-col items-start gap-6 pb-12 pt-20 md:flex-row md:items-end md:justify-between">
          <h2 className="max-w-[700px] font-primary text-[36px] leading-[45px] text-ink">
            Want to{" "}
            <span className="relative inline-block italic">
              get involved?
              <Image
                src="/home2/underline.svg"
                alt=""
                width={198}
                height={7}
                className="absolute -bottom-2 left-0 w-full"
              />
            </span>{" "}
            Attend an upcoming event.
          </h2>
          <a
            href="#"
            className="inline-flex h-11 shrink-0 items-center justify-center rounded-full border-[1.5px] border-brand-green px-6 font-secondary text-base font-semibold text-brand-green transition-colors hover:bg-brand-green hover:text-white"
          >
            View all events
          </a>
        </div>

        <div className="flex flex-col gap-8 pb-20 lg:flex-row">
          {events.map((event) => (
            <EventCard key={event.title} event={event} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default EventsBand;
