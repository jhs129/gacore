import type { Meta, StoryObj } from "@storybook/react";
import EventCardHorizontal from ".";

const meta: Meta<typeof EventCardHorizontal> = {
  title: "UI/EventCardHorizontal",
  component: EventCardHorizontal,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
  args: {
    title: "Debates & Didactics Conference",
    startDay: "23",
    startMonth: "JUL",
    time: "All day",
    location: "Sea Island, GA",
    href: "#",
    imageUrl: "https://placehold.co/285x240.png",
    imageAlt: "Event image",
  },
};

export default meta;
type Story = StoryObj<typeof EventCardHorizontal>;

export const Default: Story = {};

export const DateRange: Story = {
  args: {
    title: "2026 Southeastern Multidisciplinary Approaches to Cancer Symposium",
    startDay: "23",
    startMonth: "JUL",
    endDay: "26",
    endMonth: "JUL",
    location: "Bluffton, SC",
  },
};

export const NoImage: Story = {
  args: {
    imageUrl: undefined,
    imageAlt: undefined,
  },
};
