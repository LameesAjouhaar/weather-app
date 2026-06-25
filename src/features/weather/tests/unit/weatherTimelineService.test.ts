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

   
    mockedFormatDate.mockImplementation(
      (date: Date) => `formatted-${date.getDate()}`
    );
  });

 
  it('creates 7 day timeline', () => {
    const result = buildWeatherTimeline(mockApiResponse);

    expect(result.timeline).toHaveLength(7);
  });

 
  it('marks offset 0 as current', () => {
    const result = buildWeatherTimeline(mockApiResponse);

    const current = result.timeline.find(
      (d) => d.type === 'current'
    );

    expect(current).toBeDefined();
    expect(current?.id).toBe('current');
  });


  it('marks positive offsets as forecast', () => {
    const result = buildWeatherTimeline(mockApiResponse);

    const forecasts = result.timeline.filter(
      (d) => d.type === 'forecast'
    );

    expect(forecasts.length).toBeGreaterThan(0);
  });

  
  it('marks negative offsets as history', () => {
    const result = buildWeatherTimeline(mockApiResponse);

    const history = result.timeline.filter(
      (d) => d.type === 'history'
    );

    expect(history.length).toBeGreaterThan(0);
  });

 
  it('maps weather description and icon', () => {
    const result = buildWeatherTimeline(mockApiResponse);

    result.timeline.forEach((day) => {
      expect(day.description).toBe('Sunny');
      expect(day.icon).toBe('icon.png');
    });
  });

 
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

 
  it('maps location fields correctly', () => {
    const result = buildWeatherTimeline(mockApiResponse);

    expect(result.location).toBe('Cape Town');
    expect(result.country).toBe('South Africa');
    expect(result.localTime).toBe('2026-06-24');
  });

 
  it('calls formatWeatherDate for each offset', () => {
    buildWeatherTimeline(mockApiResponse);

    expect(mockedFormatDate).toHaveBeenCalled();
  });
});