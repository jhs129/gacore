import dynamic from "next/dynamic";
import { Builder } from "@builder.io/react";

Builder.registerComponent(dynamic(() => import("./index")), {
  name: "GetInvolvedBanner",
  friendlyName: "Get Involved Banner",
  inputs: [
    {
      name: "headingStart",
      type: "string",
      defaultValue: "Want to ",
      required: false,
      helperText: "Heading text before the italic phrase (keep the trailing space)",
    },
    {
      name: "headingEmphasis",
      type: "string",
      defaultValue: "get involved?",
      required: false,
      helperText: "Italicized emphasis phrase",
    },
    {
      name: "headingEnd",
      type: "string",
      defaultValue: " Attend an upcoming event.",
      required: false,
      helperText: "Heading text after the italic phrase (keep the leading space)",
    },
    { name: "buttonLabel", type: "string", defaultValue: "View all events", required: true },
    {
      name: "buttonHref",
      type: "string",
      defaultValue: "/events",
      required: true,
      helperText: "URL the button links to",
    },
  ],
});
