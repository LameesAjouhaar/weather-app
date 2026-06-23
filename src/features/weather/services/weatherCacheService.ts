import type {
  CachedWeather,
  WeatherApiResponse,
} from '../types/weather';

import {
  cacheDuration,
} from '../../../config/constants';

export const weatherCacheService = {
  get(location: string): WeatherApiResponse | null {
    const cacheKey = `weather-${location.toLowerCase()}`;

    const cached = localStorage.getItem(cacheKey);

    if (!cached) {
      return null;
    }

    try {
      const parsed: CachedWeather = JSON.parse(cached);

      const isExpired =
        Date.now() - parsed.timestamp > cacheDuration;

      if (isExpired) {
        localStorage.removeItem(cacheKey);
        return null;
      }

      return parsed.data;
    } catch {
      localStorage.removeItem(cacheKey);
      return null;
    }
  },

  set(
    location: string,
    data: WeatherApiResponse
  ): void {
    const cacheKey = `weather-${location.toLowerCase()}`;

    const payload: CachedWeather = {
      timestamp: Date.now(),
      data,
    };

    try {
    localStorage.setItem(
    cacheKey,
    JSON.stringify(payload)
    );
  } catch {
  // Ignore storage quota issues
}
  },
};