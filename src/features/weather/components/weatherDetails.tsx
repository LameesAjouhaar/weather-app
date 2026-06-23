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
import { keyframes } from '@emotion/react';

import type { WeatherApiResponse, WeatherDay } from '../types/weather';

interface Props {
  day: WeatherDay;
  location: string;
  country: string;
  current?: WeatherApiResponse['current'];
}

const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

export function WeatherDetails({ day, location, country, current }: Props) {
 
  return (
    <Box
      p={8}
      borderWidth="1px"
      borderRadius="xl"
      boxShadow="lg"
      bg="white"
      key={day.id}
      animation={`${fadeInUp} 0.3s ease-out`}
    >
      <HStack justify="space-between" mb={6}>
        <Box>
          <Heading size="lg">{location}, {country}</Heading>
          <Text color="gray.500" mt={1}>
            {day.displayLabel || day.date}
            {current?.observation_time && ` • ${current.observation_time}`}
          </Text>
        </Box>
        <Image
          src={day.icon}
          alt={day.description}
          boxSize="100px"
          objectFit="contain"
        />
      </HStack>

      <Flex align="baseline" gap={3} mb={6}>
        <Heading fontSize="7xl" fontWeight="semibold">
          {day.temperature}°C
        </Heading>
        <Text fontSize="2xl" color="gray.600">
          {day.description}
        </Text>
      </Flex>

      {/* Only show detailed weather stats for current day */}
      {day.type === 'current' && current && (
        <>
          <Divider mb={6} />

          {/* Main Weather Stats */}
          <Heading size="md" mb={4}>Weather Conditions</Heading>
          <SimpleGrid columns={{ base: 2, md: 4 }} spacing={6} mb={8}>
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
                {current.wind_speed} km/h {current.wind_dir && `(${current.wind_dir})`}
              </StatNumber>
            </Stat>
          </SimpleGrid>
        </>
      )}

    </Box>
  );
}