import { memo } from 'react';
import { SimpleGrid, Text } from '@chakra-ui/react';
import type { WeatherDay } from '../types/weather';
import { WeatherCard } from './weatherCard';


interface Props {
  days: WeatherDay[];
  selectedDay: WeatherDay | null;
  onSelect: (day: WeatherDay) => void;
}

export const WeatherGrid = memo(function WeatherGrid({
  days,
  selectedDay,
  onSelect,
}: Props) {
  if (!days.length) {
    return <Text>No weather data available</Text>;
  }

  return (
    <SimpleGrid columns={{ base: 1, md: 2, lg: 3, }} spacing={4}>
      {days.map((day) => {
        const isSelected = selectedDay?.id === day.id;

        return (
          <WeatherCard
            key={day.id}
            day={day}
            selected={isSelected}
            onSelect={onSelect}
          />
        );
      })}
    </SimpleGrid>
  );
});