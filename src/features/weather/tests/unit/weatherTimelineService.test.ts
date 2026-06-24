import { buildWeatherTimeline } from '../../services/weatherTimelineService';
import * as dateUtils from '../../../../shared/utils/date';

jest.mock('../../../../shared/utils/date', () => ({
  formatWeatherDate: jest.fn(),
}));

const mockedFormatDate = dateUtils.formatWeatherDate as jest.Mock;

describe('buildWeatherTimeline', () => {
  const mockApiResponse = {
    location: {
      name: 'Cape Town',
      country: 'South Africa',
      localtime: '2026-06-24',
    },
    current: {
      temperature: 20,
      weather_descriptions: ['Sunny'],
      weather_icons: ['icon.png'],
    },
  } as any;

  beforeEach(() => {
    jest.clearAllMocks();

    // make dates deterministic
    mockedFormatDate.mockImplementation(
      (date: Date) => `formatted-${date.getDate()}`
    );
  });

  // ----------------------------------
  // 1. builds correct timeline length
  // ----------------------------------
  it('creates 7 day timeline', () => {
    const result = buildWeatherTimeline(mockApiResponse);

    expect(result.timeline).toHaveLength(7);
  });

  // ----------------------------------
  // 2. includes current day correctly
  // ----------------------------------
  it('marks offset 0 as current', () => {
    const result = buildWeatherTimeline(mockApiResponse);

    const current = result.timeline.find(
      (d) => d.type === 'current'
    );

    expect(current).toBeDefined();
    expect(current?.id).toBe('current');
  });

  // ----------------------------------
  // 3. future days marked as forecast
  // ----------------------------------
  it('marks positive offsets as forecast', () => {
    const result = buildWeatherTimeline(mockApiResponse);

    const forecasts = result.timeline.filter(
      (d) => d.type === 'forecast'
    );

    expect(forecasts.length).toBeGreaterThan(0);
  });

  // ----------------------------------
  // 4. past days marked as history
  // ----------------------------------
  it('marks negative offsets as history', () => {
    const result = buildWeatherTimeline(mockApiResponse);

    const history = result.timeline.filter(
      (d) => d.type === 'history'
    );

    expect(history.length).toBeGreaterThan(0);
  });

  // ----------------------------------
  // 5. uses API base data correctly
  // ----------------------------------
  it('maps weather description and icon', () => {
    const result = buildWeatherTimeline(mockApiResponse);

    result.timeline.forEach((day) => {
      expect(day.description).toBe('Sunny');
      expect(day.icon).toBe('icon.png');
    });
  });

  // ----------------------------------
  // 6. handles missing description safely
  // ----------------------------------
  it('defaults description when missing', () => {
    const result = buildWeatherTimeline({
      ...mockApiResponse,
      current: {
        ...mockApiResponse.current,
        weather_descriptions: undefined,
      },
    });

    expect(
      result.timeline[0].description
    ).toBe('Unknown');
  });

  // ----------------------------------
  // 7. verifies location mapping
  // ----------------------------------
  it('maps location fields correctly', () => {
    const result = buildWeatherTimeline(mockApiResponse);

    expect(result.location).toBe('Cape Town');
    expect(result.country).toBe('South Africa');
    expect(result.localTime).toBe('2026-06-24');
  });

  // ----------------------------------
  // 8. ensures date util is used
  // ----------------------------------
  it('calls formatWeatherDate for each offset', () => {
    buildWeatherTimeline(mockApiResponse);

    expect(mockedFormatDate).toHaveBeenCalled();
  });
});