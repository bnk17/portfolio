import { useEffect, useState } from 'react';

const formatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Paris',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
});

const format = () => formatter.format(new Date());

/** Current Paris time as HH:MM, refreshed on each minute boundary. */
export function useParisTime(): string {
  const [now, setNow] = useState(format);

  useEffect(() => {
    let interval: number | undefined;
    const tick = () => setNow(format());
    const timeout = window.setTimeout(
      () => {
        tick();
        interval = window.setInterval(tick, 60_000);
      },
      60_000 - (Date.now() % 60_000)
    );
    return () => {
      window.clearTimeout(timeout);
      window.clearInterval(interval);
    };
  }, []);

  return now;
}
