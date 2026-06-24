import { weatherCacheService } from '../../services/weatherCacheService';
import { createWeatherCacheKey } from '../../../../shared/utils/createWeatherCacheKey';

jest.mock('../../../../shared/utils/createWeatherCacheKey');

const mockedKey = createWeatherCacheKey as jest.Mock;

describe('Weather Cache Service', () => {
  const mockLocation = 'Cape Town';
  const mockKey = 'cache-cape-town';

  const mockData = {
    location: { name: 'Cape Town' },
  } as any;

  beforeEach(() => {
    jest.clearAllMocks();
    localStorage.clear();
    mockedKey.mockReturnValue(mockKey);

    jest.spyOn(Date, 'now');
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  // ----------------------------
  // GET - valid cache
  // ----------------------------
  it('should return cached weather data when valid cache exists', () => {
    const timestamp = Date.now();

    localStorage.setItem(
      mockKey,
      JSON.stringify({
        timestamp,
        data: mockData,
      })
    );

    (Date.now as jest.Mock).mockReturnValue(timestamp);

    const result = weatherCacheService.get(mockLocation);

    expect(result).toEqual(mockData);
  });

  // ----------------------------
  // GET - no cache
  // ----------------------------
  it('should return null when no cached data exists', () => {
    const result = weatherCacheService.get(mockLocation);

    expect(result).toBeNull();
  });

  // ----------------------------
  // GET - expired cache
  // ----------------------------
  it('should remove and return null when cached data is expired', () => {
    const oldTimestamp = Date.now() - 999999999;

    localStorage.setItem(
      mockKey,
      JSON.stringify({
        timestamp: oldTimestamp,
        data: mockData,
      })
    );

    const result = weatherCacheService.get(mockLocation);

    expect(result).toBeNull();
    expect(localStorage.getItem(mockKey)).toBeNull();
  });

  // ----------------------------
  // GET - corrupted cache
  // ----------------------------
  it('should handle corrupted cache and remove invalid data', () => {
    localStorage.setItem(mockKey, 'invalid-json');

    const result = weatherCacheService.get(mockLocation);

    expect(result).toBeNull();
  });

  // ----------------------------
  // SET - stores data correctly
  // ----------------------------
  it('should store weather data in localStorage', () => {
    const setSpy = jest.spyOn(Storage.prototype, 'setItem');

    weatherCacheService.set(mockLocation, mockData);

    expect(setSpy).toHaveBeenCalled();

    const stored = JSON.parse(
      localStorage.getItem(mockKey) as string
    );

    expect(stored.data).toEqual(mockData);
    expect(stored.timestamp).toBeDefined();
  });

  // ----------------------------
  // SET - handles storage failure
  // ----------------------------
  it('should not throw when localStorage fails', () => {
    jest
      .spyOn(Storage.prototype, 'setItem')
      .mockImplementation(() => {
        throw new Error('Quota exceeded');
      });

    expect(() => {
      weatherCacheService.set(mockLocation, mockData);
    }).not.toThrow();
  });
});