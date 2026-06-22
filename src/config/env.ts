export const env = {
  weatherApiKey:
    import.meta.env.VITE_WEATHER_API_KEY as string,

  weatherBaseUrl:
    import.meta.env
      .VITE_WEATHER_API_BASE_URL as string,
};