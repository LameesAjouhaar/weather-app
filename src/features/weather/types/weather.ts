export interface WeatherApiResponse {
  current: {
    temperature: number;
    weather_descriptions: string[];
    weather_icons: string[];
    humidity: number;
    wind_speed: number;
    feelslike: number;
  };
  location: {
    name: string;
    country: string;
    localtime: string;
  };
}

export interface WeatherDay {
  id: string;
  date: string;
  temperature: number;
  description: string;
  icon: string;
  type: 'history' | 'current' | 'forecast';
}

export interface CachedWeather {
  timestamp: number;
  data: WeatherApiResponse;
}

export interface WeatherDetails {
  location: string;
  country: string;
  localTime: string;
  timeline: WeatherDay[];
}