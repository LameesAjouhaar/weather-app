export function formatWeatherDate(
  date: Date
): string {
  return new Intl.DateTimeFormat(
    'en-ZA',
    {
      day: 'numeric',
      month: 'short',
    }
  ).format(date);
}