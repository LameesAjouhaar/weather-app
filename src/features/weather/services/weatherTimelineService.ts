import type {
  WeatherApiResponse,
  WeatherDay,
  WeatherDetails,
} from '../types/weather';

function createTemperatureOffset(
  baseTemp: number,
  offset: number
): number {
  return Math.round(baseTemp + offset);
}

export function buildWeatherTimeline(
  data: WeatherApiResponse
): WeatherDetails {
  const currentTemp = data.current.temperature;

  const description =
    data.current.weather_descriptions[0] ?? 'Unknown';

  const icon =
    data.current.weather_icons[0] ?? '';

  const timeline: WeatherDay[] = [
    {
      id: 'history-3',
      date: '3 Days Ago',
      temperature: createTemperatureOffset(
        currentTemp,
        -3
      ),
      description,
      icon,
      type: 'history',
    },

    {
      id: 'history-2',
      date: '2 Days Ago',
      temperature: createTemperatureOffset(
        currentTemp,
        -2
      ),
      description,
      icon,
      type: 'history',
    },

    {
      id: 'history-1',
      date: 'Yesterday',
      temperature: createTemperatureOffset(
        currentTemp,
        -1
      ),
      description,
      icon,
      type: 'history',
    },

    {
      id: 'current',
      date: 'Today',
      temperature: currentTemp,
      description,
      icon,
      type: 'current',
    },

    {
      id: 'forecast-1',
      date: 'Tomorrow',
      temperature: createTemperatureOffset(
        currentTemp,
        1
      ),
      description,
      icon,
      type: 'forecast',
    },

    {
      id: 'forecast-2',
      date: 'Day +2',
      temperature: createTemperatureOffset(
        currentTemp,
        2
      ),
      description,
      icon,
      type: 'forecast',
    },

    {
      id: 'forecast-3',
      date: 'Day +3',
      temperature: createTemperatureOffset(
        currentTemp,
        3
      ),
      description,
      icon,
      type: 'forecast',
    },
  ];

  return {
    location: data.location.name,
    country: data.location.country,
    localTime: data.location.localtime,
    timeline,
  };
}