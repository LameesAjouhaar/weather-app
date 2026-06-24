import {
  Box,
  Heading,
  Image,
  Text,
  SimpleGrid,
  Stat,
  StatLabel,
  StatNumber,
  HStack,
  Divider,
  Flex,
} from '@chakra-ui/react';

import type { WeatherApiResponse, WeatherDay } from '../types/weather';

interface Props {
  day: WeatherDay;
  location: string;
  country: string;
  current?: WeatherApiResponse['current'];
}

export function WeatherDetails({
  day,
  location,
  country,
  current,
}: Props) {
  return (
    <Box
      p={8}
      borderWidth="1px"
      borderRadius="xl"
      boxShadow="lg"
      bg="white"
    >
      {/* Header */}
      <HStack justify="space-between" mb={6}>
        <Box>
          <Heading size="lg">
            {location}, {country}
          </Heading>

          <Text color="gray.500" mt={1}>
            {day.displayLabel ?? day.date}
          </Text>
        </Box>

        <Image
          src={day.icon}
          alt={day.description}
          boxSize="100px"
          objectFit="contain"
        />
      </HStack>

      {/* Main temperature */}
      <Flex align="baseline" gap={3} mb={6}>
        <Heading fontSize="7xl" fontWeight="semibold">
          {day.temperature}°C
        </Heading>

        <Text fontSize="2xl" color="gray.600">
          {day.description}
        </Text>
      </Flex>

      {/* Only current day stats */}
      {day.type === 'current' && current && (
        <>
          <Divider mb={6} />

          <Heading size="md" mb={4}>
            Weather Conditions
          </Heading>

          <SimpleGrid columns={{ base: 2, md: 4 }} spacing={6}>
            <Stat>
              <StatLabel>Feels Like</StatLabel>
              <StatNumber>{current.feelslike}°C</StatNumber>
            </Stat>

            <Stat>
              <StatLabel>Humidity</StatLabel>
              <StatNumber>{current.humidity}%</StatNumber>
            </Stat>

            <Stat>
              <StatLabel>Wind</StatLabel>
              <StatNumber>
                {current.wind_speed} km/h
                {current.wind_dir ? ` (${current.wind_dir})` : ''}
              </StatNumber>
            </Stat>
          </SimpleGrid>
        </>
      )}
    </Box>
  );
}