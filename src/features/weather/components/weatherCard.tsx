import {
  Box,
  Image,
  Text,
} from '@chakra-ui/react';


import type {
  WeatherDay,
} from '../types/weather';

interface Props {
  day: WeatherDay;
  selected: boolean;
  onSelect: (
    day: WeatherDay
  ) => void;
}

export function WeatherCard({
  day,
  selected,
  onSelect,
}: Props) {
  return (
    <Box
      p={4}
      borderWidth="1px"
      borderRadius="lg"
      cursor="pointer"
      bg={
        selected
          ? 'blue.50'
          : 'white'
      }
      onClick={() =>
        onSelect(day)
      }
    >
      <Text fontWeight="bold">
        {day.date}
      </Text>

      <Image
        src={day.icon}
        alt={day.description}
      />

      <Text>
        {day.temperature}°C
      </Text>
    </Box>
  );
}