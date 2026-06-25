import { env } from '../../../config/env';
import type { WeatherApiResponse } from '../types/weather';
import { weatherCacheService } from '../services/weatherCacheService';
import { requestTimeout, cachePrefix } from '../../../config/constants';


function createCacheKey(location: string): string {
  return `${cachePrefix}:${location.toLowerCase().trim()}`;
}

function buildUrl(location: string): string {
  const url = new URL(`${env.weatherBaseUrl}/current`);

  url.searchParams.set('access_key', env.weatherApiKey);
  url.searchParams.set('query', location.trim());

  return url.toString();
}

function createTimeoutSignal(timeoutMs: number) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  return {
    signal: controller.signal,
    cancel: () => clearTimeout(timeoutId),
  };
}

// Convert unknown runtime failures into a consistent application level error shape for the UI layer.

function normalizeError(error: unknown): Error {
  return new Error(
    error instanceof Error
      ? error.message
      : 'Unable to fetch weather data. Please try again.'
  );
}

export async function fetchWeather(
  location: string
): Promise<WeatherApiResponse> {
  const trimmedLocation = location.trim();

  if (!trimmedLocation) {
    throw new Error('Location is required');
  }

  const cacheKey = createCacheKey(trimmedLocation);

  // Return cached data when available before making a network request.

  const cached = weatherCacheService.get(cacheKey);
  if (cached) {
    return cached;
  }

  const url = buildUrl(trimmedLocation);
  const { signal, cancel } = createTimeoutSignal(requestTimeout);

  try {
    const response = await fetch(url, { signal });

    if (!response.ok) {
      throw new Error(`Weather API request failed (${response.status})`);
    }

    const data = await response.json();

    // WeatherStack may return HTTP 200 responses that still contain API level errors in the payload.

    if (data?.error || data?.success === false) {
      throw new Error(
        data?.error?.info ?? 'Weather API returned an error'
      );
    }

    weatherCacheService.set(cacheKey, data);

    return data;
  } catch (error) {
    throw normalizeError(error);
  } finally {
    cancel();
  }
}