"use client";

import { useEffect, useState } from "react";

/**
 * Displays live local time in Kolkata (IST) using tabular numerals.
 */
export function LiveKolkataClock() {
  const [timeText, setTimeText] = useState<string>("--:-- IST");

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });

    const update = () => {
      setTimeText(`${formatter.format(new Date())} IST`);
    };

    update();
    const timer = window.setInterval(update, 15_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <span className="tabular-nums text-[var(--color-ink-muted)]">
      {timeText}
    </span>
  );
}
