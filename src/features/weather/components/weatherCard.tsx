import { Image, Text, VStack } from '@chakra-ui/react';
import type { WeatherDay } from '../types/weather';
import { Card } from '../../../shared/ui/card';

interface Props {
  day: WeatherDay;
  selected: boolean;
  onSelect: (day: WeatherDay) => void;
}

export function WeatherCard({ day, selected, onSelect }: Props) {
  return (
    <Card
      isSelected={selected}
      onClick={() => onSelect(day)}
    >
      <VStack align="start" spacing={2}>
        <Text fontWeight="bold">{day.date}</Text>

        <Image
          src={day.icon}
          alt={day.description}
          boxSize="40px"
        />

        <Text fontSize="lg">
          {day.temperature}°C
        </Text>

        <Text fontSize="sm" color="gray.500">
          {day.displayLabel}
        </Text>
      </VStack>
    </Card>
  );
}