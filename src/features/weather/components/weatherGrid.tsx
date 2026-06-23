import {
  SimpleGrid,
} from '@chakra-ui/react';

import type {
  WeatherDay,
} from '../types/weather';

import {
  WeatherCard,
} from './weatherCard';

interface Props {
  days: WeatherDay[];
  selectedDay: WeatherDay | null;
  onSelect: (
    day: WeatherDay
  ) => void;
}

export function WeatherGrid({
  days,
  selectedDay,
  onSelect,
}: Props) {
  return (
    <SimpleGrid
      columns={{
        base: 1,
        md: 4,
      }}
      spacing={4}
    >
      {days.map((day) => (
        <WeatherCard
          key={day.id}
          day={day}
          selected={
            selectedDay?.id === day.id
          }
          onSelect={onSelect}
        />
      ))}
    </SimpleGrid>
  );
}