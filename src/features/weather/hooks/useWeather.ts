import { useState, useEffect, useCallback } from 'react';
import { fetchWeather } from '../api/weatherApi';
import { buildWeatherTimeline } from '../services/weatherTimelineService';
import type {
  WeatherDetails,
  WeatherDay,
  WeatherApiResponse,
} from '../types/weather';
import { defaultLocation } from '../../../config/constants';


export function useWeather() {
  const [weather, setWeather] = useState<WeatherDetails | null>(null);
  const [selectedDay, setSelectedDay] = useState<WeatherDay | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fullApiResponse, setFullApiResponse] =
    useState<WeatherApiResponse | null>(null);

  const loadWeather = useCallback(async (location: string) => {
    if (!location?.trim()) {
      setError('Location is required');
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const response = await fetchWeather(location);

      setFullApiResponse(response);

      const weatherData = buildWeatherTimeline(response);

      setWeather(weatherData);

      // Prefer current day if available, otherwise fallback to first timeline entry

      setSelectedDay(
        weatherData.timeline.find((item) => item.type === 'current') ??
          weatherData.timeline[0] ??
          null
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
  }, []);

  useEffect(() => {
    loadWeather(defaultLocation);
  }, [loadWeather]);

  const searchWeather = useCallback(
    (location: string) => loadWeather(location),
    [loadWeather]
  );

  const resetWeather = useCallback(() => {
    loadWeather(defaultLocation);
  }, [loadWeather]);

  return {
    weather,
    selectedDay,
    loading,
    error,
    searchWeather,
    setSelectedDay,
    resetWeather,
    fullApiResponse,
  };
}