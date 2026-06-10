import type { Meta, StoryObj } from "@storybook/react";
import GetInvolvedBanner from ".";

const meta: Meta<typeof GetInvolvedBanner> = {
  title: "UI/GetInvolvedBanner",
  component: GetInvolvedBanner,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  args: {
    headingStart: "Want to ",
    headingEmphasis: "get involved?",
    headingEnd: " Attend an upcoming event.",
    buttonLabel: "View all events",
    buttonHref: "/events",
  },
};

export default meta;
type Story = StoryObj<typeof GetInvolvedBanner>;

export const Default: Story = {};

export const NoEmphasis: Story = {
  args: {
    headingStart: "Join us at one of our upcoming events.",
    headingEmphasis: "",
    headingEnd: "",
  },
};
