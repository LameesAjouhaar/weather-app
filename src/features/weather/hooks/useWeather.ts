import { useState } from 'react';

import { fetchWeather } from '../api/weatherApi';
import { buildWeatherTimeline } from '../services/weatherTimelineService';

import type {
  WeatherDay,
  WeatherDetails,
} from '../types/weather';

export function useWeather() {
  const [weather, setWeather] =
    useState<WeatherDetails | null>(null);

  const [selectedDay, setSelectedDay] =
    useState<WeatherDay | null>(null);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState<string | null>(null);

  const searchWeather = async (
    location: string
  ) => {
    try {
      setLoading(true);
      setError(null);

      const response =
        await fetchWeather(location);

      const weatherData =
        buildWeatherTimeline(response);

      setWeather(weatherData);

      setSelectedDay(
        weatherData.timeline.find(
          (item) => item.type === 'current'
        ) ?? null
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to load weather'
      );
    } finally {
      setLoading(false);
    }
  };

  return {
    weather,
    selectedDay,
    loading,
    error,
    searchWeather,
    setSelectedDay,
  };
}