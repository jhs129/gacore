import dynamic from "next/dynamic";
import { Builder } from "@builder.io/react";

Builder.registerComponent(dynamic(() => import("./index")), {
  name: "EventCardHorizontal",
  friendlyName: "Event Card (Horizontal)",
  inputs: [
    { name: "title", type: "string", defaultValue: "Debates & Didactics Conference", required: true },
    { name: "startDay", type: "string", defaultValue: "23", required: true, helperText: "Day of month, e.g. 23" },
    { name: "startMonth", type: "string", defaultValue: "JUL", required: true, helperText: "Month abbreviation, e.g. JUL" },
    { name: "endDay", type: "string", required: false, helperText: "Optional end day — shows a date range with an arrow" },
    { name: "endMonth", type: "string", required: false, helperText: "Optional end month (defaults to the start month)" },
    { name: "time", type: "string", defaultValue: "All day", required: true },
    { name: "location", type: "string", defaultValue: "Sea Island, GA", required: true },
    { name: "linkLabel", type: "string", defaultValue: "View details", required: false },
    { name: "href", type: "string", defaultValue: "#", required: true, helperText: "URL of the event detail page" },
    {
      name: "imageUrl",
      type: "file",
      allowedFileTypes: ["jpeg", "jpg", "png", "svg", "webp"],
      required: false,
      helperText: "Event image shown on the right. If omitted, a placeholder is shown.",
    },
    { name: "imageAlt", type: "string", defaultValue: "", required: false, helperText: "Descriptive alt text for the event image" },
  ],
});
