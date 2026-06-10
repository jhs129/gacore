import * as React from "react";
import CTAButton from "../CTAButton";

interface GetInvolvedBannerProps {
  headingStart: string;
  headingEmphasis: string;
  headingEnd: string;
  buttonLabel: string;
  buttonHref: string;
}

const GetInvolvedBanner: React.FC<GetInvolvedBannerProps> = ({
  headingStart,
  headingEmphasis,
  headingEnd,
  buttonLabel,
  buttonHref,
}) => (
  <section className="flex flex-col gap-6 px-6 pb-8 md:flex-row md:items-end lg:px-24 lg:pb-12">
    <h2 className="flex-1 font-primary font-normal text-ink text-3xl leading-tight lg:text-[36px] lg:leading-[45px]">
      {headingStart}
      <em className="italic">{headingEmphasis}</em>
      {headingEnd}
    </h2>
    <div className="shrink-0">
      <CTAButton label={buttonLabel} href={buttonHref} variant="outlined-green" />
    </div>
  </section>
);

export default GetInvolvedBanner;
