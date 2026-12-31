import { useEffect, useState } from 'react';
import { getParisWeather, type Weather } from './weather';

/** Loads Paris weather once the menu is opened. Stays null if it fails. */
export function useParisWeather(active: boolean): Weather | null {
  const [weather, setWeather] = useState<Weather | null>(null);

  useEffect(() => {
    if (!active) return;
    let alive = true;
    void getParisWeather().then((value) => {
      if (alive && value) setWeather(value);
    });
    return () => {
      alive = false;
    };
  }, [active]);

  return weather;
}
