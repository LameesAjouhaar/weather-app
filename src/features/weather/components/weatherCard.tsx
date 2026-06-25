import { Image, Text, HStack, Box } from '@chakra-ui/react';
import type { WeatherDay } from '../types/weather';

interface Props {
  day: WeatherDay;
  selected: boolean;
  onSelect: (day: WeatherDay) => void;
}

export function WeatherCard({ day, selected, onSelect }: Props) {
  const isRealData = day.type === 'current';

  return (
    <Box
      onClick={() => onSelect(day)}
      cursor="pointer"
      width="100%"
      py={1.5}
      px={3}
      bg={selected ? '#151632' : 'white'}
      borderWidth="1px"
      borderColor={selected ? '#c084fc' : 'gray.200'}
      borderRadius="md"
      opacity={isRealData || selected ? 1 : 0.65}
      _hover={{ 
        opacity: 1, 
        bg: selected ? '#151632' : 'gray.50',
        borderColor: selected ? '#c084fc' : 'gray.300',
        boxShadow: '0 2px 4px rgba(0,0,0,0.02)'
      }}
      transition="all 0.12s ease-in-out"
    >
      <HStack width="100%" justify="space-between" align="center" spacing={2}>
        
        <HStack spacing={2}>
          <Image
            src={day.icon}
            alt={day.description}
            boxSize="18px"
            objectFit="cover" 
            borderRadius="full" 
          />
          <Text 
            fontWeight="bold" 
            fontSize="xs" 
          
            color={selected ? 'white' : 'gray.700'}
          >
            {day.date}
          </Text>
        </HStack>

        <Box minW="35px" textAlign="right">
          <Text 
            fontSize="xs" 
            fontWeight="bold" 
            color={selected ? '#c084fc' : 'gray.900'}
          >
            {day.temperature}°C
          </Text>
        </Box>

      </HStack>
    </Box>
  );
}