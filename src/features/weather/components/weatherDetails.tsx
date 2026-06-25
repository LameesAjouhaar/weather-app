import {
  Box,
  Heading,
  Image,
  Text,
  Divider,
  Flex,
  VStack,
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
      p={6}
      borderRadius="xl"
      w="100%"
      bgGradient="linear(to-br, #0f1123, #151632, #1b172b)"
      borderWidth="1px"
      borderColor="rgba(255, 255, 255, 0.08)"
      boxShadow="0 20px 40px -15px rgba(15, 17, 35, 0.5)"
    >
      
      <Flex justify="space-between" align="center" mb={3}>
        <Text
          fontSize="xs"
          fontWeight="bold"
          color="purple.300" 
          letterSpacing="wider"
          textTransform="uppercase"
        >
          {day.type === 'current' ? 'CURRENT WEATHER' : 'WEATHER FORECAST'}
        </Text>
        <Text fontSize="sm" fontWeight="semibold" color="gray.400">
          {day.displayLabel ?? day.date}
        </Text>
      </Flex>
      
      
      <Divider borderColor="rgba(255, 255, 255, 0.1)" mb={4} />

      <Box mb={6}>
        <Heading size="md" fontWeight="bold" color="white">
          {location}, {country}
        </Heading>
      </Box>

      <Flex 
        direction={{ base: 'column', md: 'row' }} 
        justify="space-between" 
        align={{ base: 'stretch', md: 'start' }}
        gap={{ base: 6, md: 16 }}
      >
        
        <Flex align="center" gap={4} minW="220px">
     
          <Box
            p={2}
            bg="rgba(255, 255, 255, 0.05)"
            borderRadius="2xl"
            borderWidth="1px"
            borderColor="rgba(255, 255, 255, 0.08)"
          >
            <Image
              src={day.icon}
              alt={day.description}
              boxSize="84px"
              objectFit="contain"
            />
          </Box>
          <VStack align="start" spacing={0}>
            <Heading fontSize="7xl" fontWeight="bold" lineHeight="1" letterSpacing="-2px" color="white">
              {day.temperature}°C
            </Heading>
            
            <Text fontSize="md" fontWeight="medium" color="purple.200" mt={2}>
              {day.description}
            </Text>
          </VStack>
        </Flex>

        <VStack flex="1" spacing={0} align="stretch">
          {day.type === 'current' && current && (
            <>
        
              <Flex 
                justify="space-between" 
                py={3} 
                px={3}
                mb={2}
                bg="rgba(255, 255, 255, 0.03)"
                borderRadius="lg"
                borderBottom="1px solid" 
                borderColor="rgba(255, 255, 255, 0.05)"
              >
                <Text fontSize="md" color="gray.400">Feels Like</Text>
                <Text fontSize="md" fontWeight="bold" color="white">
                  {current.feelslike}°C
                </Text>
              </Flex>

              <Flex 
                justify="space-between" 
                py={3} 
                px={3}
                mb={2}
                bg="rgba(255, 255, 255, 0.03)"
                borderRadius="lg"
                borderBottom="1px solid" 
                borderColor="rgba(255, 255, 255, 0.05)"
              >
                <Text fontSize="md" color="gray.400">Wind</Text>
                <Text fontSize="md" fontWeight="bold" color="white">
                  {current.wind_speed} km/h{current.wind_dir ? ` (${current.wind_dir})` : ''}
                </Text>
              </Flex>

              <Flex 
                justify="space-between" 
                py={3} 
                px={3}
                bg="rgba(255, 255, 255, 0.03)"
                borderRadius="lg"
                borderBottom="1px solid" 
                borderColor="rgba(255, 255, 255, 0.05)"
              >
                <Text fontSize="md" color="gray.400">Humidity</Text>
                <Text fontSize="md" fontWeight="bold" color="white">
                  {current.humidity}%
                </Text>
              </Flex>
            </>
          )}
        </VStack>

      </Flex>
    </Box>
  );
}