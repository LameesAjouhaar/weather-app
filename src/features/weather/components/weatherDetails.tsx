import {
  Box,
  Heading,
  Image,
  Text,
} from '@chakra-ui/react';

import type {
  WeatherDay,
} from '../types/weather';

interface Props {
  day: WeatherDay;
  location: string;
  country: string;
}

export function WeatherDetails({
  day,
  location,
  country,
}: Props) {
  return (
    <Box
      p={6}
      borderWidth="1px"
      borderRadius="lg"
    >
      <Heading size="md">
        {location}, {country}
      </Heading>

      <Text mt={2}>
        {day.date}
      </Text>

      <Image
        src={day.icon}
        alt={day.description}
      />

      <Text fontSize="4xl">
        {day.temperature}°C
      </Text>

      <Text>
        {day.description}
      </Text>
    </Box>
  );
}