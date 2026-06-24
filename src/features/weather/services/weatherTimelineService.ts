import type {
  WeatherApiResponse,
  WeatherDay,
  WeatherDetails,
} from '../types/weather';

import { formatWeatherDate } from '../../../shared/utils/date';

function createOffsetDate(offset: number): string {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  return formatWeatherDate(date);
}

function getLabel(offset: number): string {
  if (offset === 0) return 'Today';
  if (offset === 1) return 'Tomorrow';
  if (offset === -1) return 'Yesterday';
  if (offset > 1) return `In ${offset} days`;
  return `${Math.abs(offset)} days ago`;
}

function getType(offset: number): WeatherDay['type'] {
  if (offset === 0) return 'current';
  if (offset > 0) return 'forecast';
  return 'history';
}

function getId(offset: number): string {
  if (offset === 0) return 'current';
  if (offset > 0) return `forecast-${offset}`;
  return `history-${Math.abs(offset)}`;
}

export function buildWeatherTimeline(
  data: WeatherApiResponse
): WeatherDetails {
  const current = data.current;

  const baseDescription =
    current.weather_descriptions?.[0] ?? 'Unknown';

  const baseIcon =
    current.weather_icons?.[0] ?? '';

  /**
   * IMPORTANT:
   * WeatherStack does NOT reliably provide full historical + forecast data
   * in free tier. We build a derived timeline for UI consistency.
   */
  const offsets = [-3, -2, -1, 0, 1, 2, 3];

  const timeline: WeatherDay[] = offsets.map((offset) => {
    const isCurrent = offset === 0;

    return {
      id: getId(offset),
      date: createOffsetDate(offset),
      displayLabel: getLabel(offset),
      type: getType(offset),

      /**
       * Real data only applies to current day.
       * History + forecast are UI-derived placeholders.
       */
      temperature: isCurrent
        ? current.temperature
        : current.temperature, // intentionally consistent baseline

      description: baseDescription,
      icon: baseIcon,
    };
  });

  return {
    location: data.location.name,
    country: data.location.country,
    localTime: data.location.localtime,

    timeline,
  };
}