import { memo } from 'react';
import { VStack, Text } from '@chakra-ui/react';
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
    
    <VStack spacing={2} align="stretch" width="100%">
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
    </VStack>
  );
});