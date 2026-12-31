import { MapPin, Clock } from 'lucide-react';
import { useParisTime } from '@/lib/contact/useParisTime';
import { weatherIcon, type Weather } from '@/lib/contact/weather';

type Props = { weather: Weather | null };

/** Avatar and "where / when" chips. The weather chip is last so it never shifts the others. */
export function ContactHeader({ weather }: Props) {
  const time = useParisTime();
  const WeatherIcon = weather ? weatherIcon(weather.code) : null;

  return (
    <div className="phead">
      <span className="av" aria-hidden="true">
        BN
        <img
          src="/profile.jpg"
          alt=""
          onError={(e) => e.currentTarget.remove()}
        />
      </span>
      <span className="chip">
        <MapPin aria-hidden="true" />
        Paris
      </span>
      <span className="chip">
        <Clock aria-hidden="true" />
        {time}
      </span>
      {weather && WeatherIcon && (
        <span className="chip">
          <WeatherIcon aria-hidden="true" />
          {`${weather.temp}°C`}
        </span>
      )}
    </div>
  );
}
