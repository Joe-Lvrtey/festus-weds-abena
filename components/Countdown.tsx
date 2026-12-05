"use client";

import { useSyncExternalStore } from "react";

const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

// One shared 1-second clock. The snapshot is the current whole second, so it
// stays stable between ticks; on the server it is null to avoid a hydration mismatch.
function subscribe(onTick: () => void) {
  const id = setInterval(onTick, SECOND);
  return () => clearInterval(id);
}
const getSnapshot = () => Math.floor(Date.now() / SECOND) * SECOND;
const getServerSnapshot = () => null;

const pad = (n: number) => String(n).padStart(2, "0");

export function Countdown({ target }: { target: string }) {
  const now = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const remaining = now === null ? null : Math.max(0, new Date(target).getTime() - now);

  if (remaining === 0) {
    return <p className="countdown-done">Today&apos;s the day ♡</p>;
  }

  const units: [string, number | null][] = [
    ["Days", remaining === null ? null : Math.floor(remaining / DAY)],
    ["Hours", remaining === null ? null : Math.floor(remaining / HOUR) % 24],
    ["Mins", remaining === null ? null : Math.floor(remaining / MINUTE) % 60],
    ["Secs", remaining === null ? null : Math.floor(remaining / SECOND) % 60],
  ];

  return (
    <div className="countdown" aria-label="Countdown to the wedding">
      {units.map(([label, value]) => (
        <div key={label}>
          <strong>{value === null ? "--" : pad(value)}</strong>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}
