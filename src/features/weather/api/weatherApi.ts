import { env } from '../../../config/env';
import type { WeatherApiResponse } from '../types/weather';
import { weatherCacheService } from '../services/weatherCacheService';

export async function fetchWeather(
  location: string
): Promise<WeatherApiResponse> {
  const trimmedLocation = location.trim();

  if (!trimmedLocation) {
    throw new Error('Location is required');
  }

  const cached =
    weatherCacheService.get(trimmedLocation);

  if (cached) {
    return cached;
  }

  const url =
    `${env.weatherBaseUrl}/current` +
    `?access_key=${env.weatherApiKey}` +
    `&query=${encodeURIComponent(trimmedLocation)}`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(
      `Weather API request failed (${response.status})`
    );
  }

  const data = await response.json();

  if (data.error || data.success === false) {
    throw new Error(
      data.error.info || 'Weather API error'
    );
  }

  weatherCacheService.set(
    trimmedLocation,
    data
  );

  return data;
}