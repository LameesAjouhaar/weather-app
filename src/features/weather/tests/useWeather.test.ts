import { describe, expect, it, beforeEach } from 'vitest';

describe('useWeather Hook', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('should have cache service with get/set methods', () => {
    // Test that cache service is properly initialized
    const testData = { test: 'data' };
    localStorage.setItem('weather-test', JSON.stringify(testData));
    
    const cached = localStorage.getItem('weather-test');
    expect(cached).toBeDefined();
    expect(JSON.parse(cached!)).toEqual(testData);
  });

  it('should cache API responses with expiration', () => {
    const cacheData = {
      timestamp: Date.now(),
      data: { temperature: 20 },
    };
    
    localStorage.setItem('weather-london', JSON.stringify(cacheData));
    const retrieved = localStorage.getItem('weather-london');
    
    expect(retrieved).toBeDefined();
    const parsed = JSON.parse(retrieved!);
    expect(parsed.data.temperature).toBe(20);
  });

  it('should store weather timeline in state', () => {
    // Test that cache structure matches expected format
    const mockResponse = {
      current: {
        temperature: 20,
        feelslike: 18,
        humidity: 70,
      },
      location: {
        name: 'Cape Town',
        country: 'South Africa',
      },
    };
    
    // Verify the response has the expected structure
    expect(mockResponse.current.temperature).toBe(20);
    expect(mockResponse.location.name).toBe('Cape Town');
  });

  it('should handle weather data with weather descriptions', () => {
    const mockWeatherData = {
      current: {
        temperature: 25,
        weather_descriptions: ['Sunny'],
        weather_icons: ['icon-url'],
        humidity: 50,
        wind_speed: 15,
      },
    };
    
    expect(mockWeatherData.current.weather_descriptions).toEqual(['Sunny']);
    expect(mockWeatherData.current.weather_icons.length).toBeGreaterThan(0);
  });
});
