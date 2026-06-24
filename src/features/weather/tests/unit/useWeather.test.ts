import { renderHook, act, waitFor } from '@testing-library/react';

// ---------------------------
// MOCKS (must be before import)
// ---------------------------
jest.mock('../../api/weatherApi', () => ({
  fetchWeather: jest.fn(),
}));

jest.mock('../../services/weatherTimelineService', () => ({
  buildWeatherTimeline: jest.fn(),
}));

// ---------------------------
// Imports
// ---------------------------
import { useWeather } from '../../hooks/useWeather';
import { fetchWeather } from '../../api/weatherApi';
import { buildWeatherTimeline } from '../../services/weatherTimelineService';
import { defaultLocation } from '../../../../config/constants';

// ---------------------------
// Typed mocks
// ---------------------------
const mockedFetchWeather =
  fetchWeather as jest.MockedFunction<typeof fetchWeather>;

const mockedBuildWeatherTimeline =
  buildWeatherTimeline as jest.MockedFunction<typeof buildWeatherTimeline>;

describe('useWeather', () => {
  const mockApiResponse = {
    location: { name: 'Cape Town' },
    current: {
      temperature: 20,
      weather_descriptions: ['Sunny'],
      weather_icons: ['icon.png'],
    },
  } as any;

  const mockWeatherData = {
    timeline: [
      { type: 'current', date: '2026-06-24' },
      { type: 'forecast', date: '2026-06-25' },
    ],
  } as any;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  // ---------------------------
  // 1. Default load on mount
  // ---------------------------
  it('loads weather automatically using default location', async () => {
    mockedFetchWeather.mockResolvedValue(mockApiResponse);
    mockedBuildWeatherTimeline.mockReturnValue(mockWeatherData);

    const { result } = renderHook(() => useWeather());

    await waitFor(() => {
      expect(mockedFetchWeather).toHaveBeenCalledWith(defaultLocation);
    });

    expect(mockedBuildWeatherTimeline).toHaveBeenCalledWith(
      mockApiResponse
    );

    expect(result.current.weather).toEqual(mockWeatherData);

    expect(result.current.selectedDay?.type).toBe('current');
  });

  // ---------------------------
  // 2. Search functionality
  // ---------------------------
  it('fetches weather when searching a location', async () => {
    mockedFetchWeather.mockResolvedValue(mockApiResponse);
    mockedBuildWeatherTimeline.mockReturnValue(mockWeatherData);

    const { result } = renderHook(() => useWeather());

    await act(async () => {
      await result.current.searchWeather('London');
    });

    expect(mockedFetchWeather).toHaveBeenCalledWith('London');
  });

  // ---------------------------
  // 3. Empty input validation
  // ---------------------------
  it('returns validation error for empty location', async () => {
    const { result } = renderHook(() => useWeather());

    await act(async () => {
      result.current.searchWeather('');
    });

    expect(result.current.error).toBe('Location is required');
  });

  // ---------------------------
  // 4. API error handling
  // ---------------------------
  it('handles API failure gracefully', async () => {
    mockedFetchWeather.mockRejectedValue(new Error('API failure'));

    const { result } = renderHook(() => useWeather());

    await act(async () => {
      await result.current.searchWeather('London');
    });

    await waitFor(() => {
      expect(result.current.error).toBe('API failure');
    });
  });

  // ---------------------------
  // 5. Reset behaviour
  // ---------------------------
  it('resets weather to default location', async () => {
    mockedFetchWeather.mockResolvedValue(mockApiResponse);
    mockedBuildWeatherTimeline.mockReturnValue(mockWeatherData);

    const { result } = renderHook(() => useWeather());

    await act(async () => {
      await result.current.resetWeather();
    });

    expect(mockedFetchWeather).toHaveBeenCalledWith(defaultLocation);
  });

  // ---------------------------
  // 6. Selected day logic
  // ---------------------------
  it('selects current day when available', async () => {
    mockedFetchWeather.mockResolvedValue(mockApiResponse);

    mockedBuildWeatherTimeline.mockReturnValue({
      timeline: [
        { type: 'forecast', date: '2026-06-25' },
        { type: 'current', date: '2026-06-24' },
      ],
    } as any);

    const { result } = renderHook(() => useWeather());

    await waitFor(() => {
      expect(result.current.selectedDay?.type).toBe('current');
    });
  });
});