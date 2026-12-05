"use client";

import { useEffect, useState } from "react";

/** Live time in a given time zone. Renders a placeholder on the server to avoid hydration mismatch. */
export function LiveClock({ timeZone, className }: { timeZone: string; className?: string }) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const id = window.setInterval(tick, 15_000);
    return () => window.clearInterval(id);
  }, []);

  const text = now
    ? new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone }).format(now)
    : "--:--";

  return (
    <time className={className} dateTime={now?.toISOString()} suppressHydrationWarning>
      {text}
    </time>
  );
}
