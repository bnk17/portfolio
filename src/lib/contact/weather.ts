import {
  Cloud,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSnow,
  CloudSun,
  Sun,
  type LucideIcon,
} from 'lucide-react';
import { PARIS_LAT, PARIS_LON } from './constants';

export type Weather = { temp: number; code: number };

const TTL_MS = 15 * 60 * 1000;
const TIMEOUT_MS = 4000;
const URL =
  `https://api.open-meteo.com/v1/forecast?latitude=${PARIS_LAT}` +
  `&longitude=${PARIS_LON}&current=temperature_2m,weather_code`;

export function weatherIcon(code: number): LucideIcon {
  if (code === 0) return Sun;
  if (code <= 2) return CloudSun;
  if (code === 3) return Cloud;
  if (code >= 45 && code <= 48) return CloudFog;
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82))
    return CloudRain;
  if ((code >= 71 && code <= 77) || (code >= 85 && code <= 86))
    return CloudSnow;
  if (code >= 95) return CloudLightning;
  return Cloud;
}

function isCurrentForecast(
  data: unknown
): data is { current: { temperature_2m: number; weather_code: number } } {
  if (typeof data !== 'object' || data === null || !('current' in data)) {
    return false;
  }
  const current = data.current;
  return (
    typeof current === 'object' &&
    current !== null &&
    'temperature_2m' in current &&
    typeof current.temperature_2m === 'number' &&
    'weather_code' in current &&
    typeof current.weather_code === 'number'
  );
}

let cache: { at: number; value: Weather } | null = null;
let inflight: Promise<Weather | null> | null = null;

/** Returns cached weather for 15 min, else fetches it. Resolves null on any failure. */
export function getParisWeather(): Promise<Weather | null> {
  if (cache && Date.now() - cache.at < TTL_MS) {
    return Promise.resolve(cache.value);
  }
  if (inflight) return inflight;

  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), TIMEOUT_MS);

  inflight = fetch(URL, { signal: controller.signal })
    .then((res) => (res.ok ? res.json() : null))
    .then((data: unknown) => {
      if (!isCurrentForecast(data)) return null;
      const value = {
        temp: Math.round(data.current.temperature_2m),
        code: data.current.weather_code,
      };
      cache = { at: Date.now(), value };
      return value;
    })
    .catch(() => null)
    .finally(() => {
      window.clearTimeout(timer);
      inflight = null;
    });

  return inflight;
}
