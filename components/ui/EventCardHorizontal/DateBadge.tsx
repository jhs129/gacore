import * as React from "react";

interface DateBadgeProps {
  day: string;
  month: string;
}

const DateBadge: React.FC<DateBadgeProps> = ({ day, month }) => (
  <div className="flex flex-col items-center bg-[#FEF2EC] rounded-[7px] px-3 py-2 text-center text-ink">
    <span className="font-primary text-[28px] leading-9">{day}</span>
    <span className="font-secondary text-sm leading-5">{month}</span>
  </div>
);

export default DateBadge;
