"use client";
import { useEffect, useState } from "react";

export default function LiveClock({
  timezone,
  short = false,
}: {
  timezone: string;
  short?: boolean;
}) {
  const [time, setTime] = useState("");

  useEffect(() => {
    const formatter = short
      ? new Intl.DateTimeFormat("en-US", {
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
          timeZone: timezone,
          timeZoneName: "short",
        })
      : new Intl.DateTimeFormat("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          timeZone: timezone,
        });
    const tick = () => setTime(formatter.format(new Date()));
    tick();
    const id = setInterval(tick, short ? 15000 : 1000);
    return () => clearInterval(id);
  }, [timezone, short]);

  return <span suppressHydrationWarning>{time}</span>;
}
