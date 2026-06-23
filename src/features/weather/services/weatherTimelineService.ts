// src/features/weather/services/weatherTimelineService.ts
import type {
  WeatherApiResponse,
  WeatherDay,
  WeatherDetails,
} from '../types/weather';

import { formatWeatherDate } from '../../../shared/utils/date';

function createTemperatureOffset(baseTemp: number, offset: number): number {
  return Math.round(baseTemp + offset * 1.2);
}

function getDateOffset(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return formatWeatherDate(date);
}

function getDisplayLabel(offset: number): string {
  if (offset === 0) return 'Today';
  if (offset === 1) return 'Tomorrow';
  if (offset === -1) return 'Yesterday';
  if (offset > 1) return ` In ${offset} Days`;
  return `${Math.abs(offset)} Days Ago`;
}

function getWeatherType(offset: number): WeatherDay['type'] {
  if (offset === 0) return 'current';
  if (offset > 0) return 'forecast';
  return 'history';
}

function getTimelineId(offset: number): string {
  if (offset === 0) return 'current';
  if (offset > 0) return `forecast-${offset}`;
  return `history-${Math.abs(offset)}`;
}

export function buildWeatherTimeline(data: WeatherApiResponse): WeatherDetails {
  const current = data.current;
  const baseDescription = current.weather_descriptions?.[0] ?? 'Unknown';
  const baseIcon = current.weather_icons?.[0] ?? '';

  const offsets = [-3, -2, -1, 0, 1, 2, 3];

  const timeline: WeatherDay[] = offsets.map((offset) => ({
    id: getTimelineId(offset),
    date: getDateOffset(offset),
    displayLabel: getDisplayLabel(offset),
    temperature: createTemperatureOffset(current.temperature, offset),
    description: baseDescription,
    icon: baseIcon,
    type: getWeatherType(offset),
  }));

  return {
    location: data.location.name,
    country: data.location.country,
    localTime: data.location.localtime,
    timeline,
  };
}