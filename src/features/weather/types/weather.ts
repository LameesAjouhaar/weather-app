export interface WeatherApiResponse {
  current: {
    temperature: number;
    feelslike: number;
    humidity: number;
    wind_speed: number;
    wind_dir?: string;
    wind_degree?: number;
    visibility?: number;
    uv_index?: number;
    weather_code?: number;
    is_day?: string;
    observation_time?: string;
    weather_descriptions: string[];
    weather_icons: string[];
    
  };
  location: {
    name: string;
    country: string;
    region?: string;
    lat?: string;
    lon?: string;
    localtime: string;
    localtime_epoch?: number;
    timezone_id?: string;
    utc_offset?: string;
  };
  request?: {
    type?: string;
    query?: string;
    language?: string;
    unit?: string;
  };
}

export interface WeatherDay {
  id: string;
  date: string;
  displayLabel?: string;
  temperature: number;
  description: string;
  icon: string;
  type: 'history' | 'current' | 'forecast';
}

export interface WeatherDetails {
  location: string;
  country: string;
  localTime: string;
  timeline: WeatherDay[];
}

export interface CachedWeather {
  timestamp: number;
  data: WeatherApiResponse;
}

