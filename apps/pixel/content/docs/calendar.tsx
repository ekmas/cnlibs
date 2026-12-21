import { CalendarBasicDemo } from "@/components/docs/examples/calendar-basic-demo";
import { CalendarBookedDatesDemo } from "@/components/docs/examples/calendar-booked-dates-demo";
import { CalendarCaptionDemo } from "@/components/docs/examples/calendar-caption-demo";
import { CalendarCustomDaysDemo } from "@/components/docs/examples/calendar-custom-days-demo";
import { CalendarDemo } from "@/components/docs/examples/calendar-demo";
import { CalendarHijriDemo } from "@/components/docs/examples/calendar-hijri-demo";
import { CalendarPresetsDemo } from "@/components/docs/examples/calendar-presets-demo";
import { CalendarRangeDemo } from "@/components/docs/examples/calendar-range-demo";
import { CalendarRtlDemo } from "@/components/docs/examples/calendar-rtl-demo";
import { CalendarTimeDemo } from "@/components/docs/examples/calendar-time-demo";
import { CalendarWeekNumbersDemo } from "@/components/docs/examples/calendar-week-numbers-demo";
import { RtlPreview } from "@/components/docs/language-selector";
import type { DocVariant } from "@/content/docs/registry";

export const title = "Calendar";
export const description =
  "A date field component that lets users enter and edit dates.";

export const links = {
  shadcn: "https://ui.shadcn.com/docs/components/calendar",
};

export const variants: DocVariant[] = [
  {
    code: `"use client";

import { useState } from "react";
import { Calendar } from "@/components/ui/calendar";

export function CalendarDemo() {
  const [date, setDate] = useState<Date | undefined>(new Date());

  return (
    <Calendar
      className="px-border-md px-rounded-md"
      mode="single"
      onSelect={setDate}
      selected={date}
    />
  );
}`,
    description: "A single-date picker backed by react-day-picker.",
    id: "default",
    preview: <CalendarDemo />,
    title: "Default",
  },
  {
    description:
      'A basic calendar component. We used className="rounded-lg border" to style the calendar.',
    id: "basic",
    preview: <CalendarBasicDemo />,
    source: "calendar-basic-demo",
    title: "Basic",
  },
  {
    description: 'Use the mode="range" prop to enable range selection.',
    id: "range",
    preview: <CalendarRangeDemo />,
    source: "calendar-range-demo",
    title: "Range Calendar",
  },
  {
    description:
      'Use captionLayout="dropdown" to show month and year dropdowns.',
    id: "caption",
    preview: <CalendarCaptionDemo />,
    source: "calendar-caption-demo",
    title: "Month and Year Selector",
  },
  {
    description: 'styleName="base-nova"',
    id: "presets",
    preview: <CalendarPresetsDemo />,
    source: "calendar-presets-demo",
    title: "Presets",
  },
  {
    description: 'styleName="base-nova"',
    id: "time",
    preview: <CalendarTimeDemo />,
    source: "calendar-time-demo",
    title: "Date and Time Picker",
  },
  {
    description: 'styleName="base-nova"',
    id: "booked-dates",
    preview: <CalendarBookedDatesDemo />,
    source: "calendar-booked-dates-demo",
    title: "Booked dates",
  },
  {
    description: 'styleName="base-nova"',
    id: "custom-days",
    preview: <CalendarCustomDaysDemo />,
    source: "calendar-custom-days-demo",
    title: "Custom Cell Size",
  },
  {
    description: "Use showWeekNumber to show week numbers.",
    id: "week-numbers",
    preview: <CalendarWeekNumbersDemo />,
    source: "calendar-week-numbers-demo",
    title: "Week Numbers",
  },
  {
    description:
      "To enable RTL support in shadcn/ui, see the RTL configuration guide.",
    id: "rtl",
    preview: (
      <RtlPreview>
        <CalendarRtlDemo />
      </RtlPreview>
    ),
    source: "calendar-rtl-demo",
    title: "RTL",
  },
  {
    description:
      "Use react-day-picker's Persian build, @daypicker/persian, for a Persian (Jalali) calendar.",
    id: "hijri",
    preview: <CalendarHijriDemo />,
    source: "calendar-hijri-demo",
    title: "Persian / Hijri / Jalali Calendar",
  },
];
