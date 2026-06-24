import { cachePrefix} from '../../config/constants';

export function createWeatherCacheKey(location: string): string {
  return `${cachePrefix}:${location.toLowerCase().trim()}`;
}