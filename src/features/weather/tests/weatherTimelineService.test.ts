import { describe, expect, it } from 'vitest';
import { buildWeatherTimeline } from '../services/weatherTimelineService';

describe('buildWeatherTimeline', () => {
  it('should generate seven timeline entries', () => {
    const result = buildWeatherTimeline({
      current: {
        temperature: 20,
        weather_descriptions: ['Sunny'],
        weather_icons: ['icon'],
        humidity: 50,
        wind_speed: 15,
        feelslike: 22,
   
      },
      location: {
        name: 'Cape Town',
        country: 'South Africa',
        localtime: '2026-06-22 12:00',
      },
    });

    expect(result.timeline).toHaveLength(7);
  });

  it('should contain three history days', () => {
    const result = buildWeatherTimeline({
      current: {
        temperature: 20,
        weather_descriptions: ['Sunny'],
        weather_icons: ['icon'],
        humidity: 50,
        wind_speed: 15,
        feelslike: 22,
   
      },
      location: {
        name: 'Cape Town',
        country: 'South Africa',
        localtime: '2026-06-22 12:00',
      },
    });

    const history = result.timeline.filter(
      (item) => item.type === 'history'
    );

    expect(history).toHaveLength(3);
  });

  it('should contain three forecast days', () => {
    const result = buildWeatherTimeline({
      current: {
        temperature: 20,
        weather_descriptions: ['Sunny'],
        weather_icons: ['icon'],
        humidity: 50,
        wind_speed: 15,
        feelslike: 22,
    
      },
      location: {
        name: 'Cape Town',
        country: 'South Africa',
        localtime: '2026-06-22 12:00',
      },
    });

    const forecast = result.timeline.filter(
      (item) => item.type === 'forecast'
    );

    expect(forecast).toHaveLength(3);
  });
});