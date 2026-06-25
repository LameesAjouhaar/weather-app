import type { CachedWeather, WeatherApiResponse } from '../types/weather';
import { cacheDuration } from '../../../config/constants';
import { createWeatherCacheKey } from '../../../shared/utils/createWeatherCacheKey';

function isExpired(timestamp: number): boolean {
  return Date.now() - timestamp > cacheDuration;
}

export const weatherCacheService = {
  get(location: string): WeatherApiResponse | null {
    const cacheKey = createWeatherCacheKey(location);

    const cached = localStorage.getItem(cacheKey);
    if (!cached) return null;

    try {
      const parsed: CachedWeather = JSON.parse(cached);

      if (isExpired(parsed.timestamp)) {
        localStorage.removeItem(cacheKey);
        return null;
      }

      return parsed.data;
    } catch {
      console.warn('[WeatherCache] Failed to parse cached data');
      localStorage.removeItem(cacheKey);
      return null;
    }
  },

  set(location: string, data: WeatherApiResponse): void {
    const cacheKey = createWeatherCacheKey(location);

    const payload: CachedWeather = {
      timestamp: Date.now(),
      data,
    };

    try {
      localStorage.setItem(cacheKey, JSON.stringify(payload));
    } catch {
      console.warn('[WeatherCache] Storage quota exceeded or unavailable');
    }
  },
};