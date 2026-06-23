import {
  Box,
  Image,
  Text,
} from '@chakra-ui/react';
import { keyframes } from '@emotion/react';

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

const scaleUp = keyframes`
  from {
    transform: scale(1);
  }
  to {
    transform: scale(1.05);
  }
`;

export function WeatherCard({
  day,
  selected,
  onSelect,
}: Props) {
  return (
    <Box
      p={4}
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
      borderColor={selected ? 'blue.400' : 'gray.200'}
      borderWidth={selected ? '2px' : '1px'}
      transition="all 0.2s ease-in-out"
      _hover={{
        animation: `${scaleUp} 0.2s ease-in-out forwards`,
        boxShadow: 'md',
      }}
      _active={{
        transform: 'scale(0.98)',
      }}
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