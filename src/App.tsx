import {
  Box,
  Container,
  Heading,
  Spinner,
  Stack,
  Text,
} from '@chakra-ui/react';

import { SearchBar } from './features/weather/components/searchBar';
import { WeatherDetails } from './features/weather/components/weatherDetails';
import { WeatherGrid } from './features/weather/components/weatherGrid';

import { useWeather } from './features/weather/hooks/useWeather';

function App() {
  const {
    weather,
    selectedDay,
    loading,
    error,
    searchWeather,
    setSelectedDay,
  } = useWeather();

  return (
    <Container
      maxW="container.xl"
      py={8}
    >
      <Stack spacing={6}>
        <Heading>
          Weather Dashboard
        </Heading>

        <SearchBar
          onSearch={
            searchWeather
          }
        />

        {loading && (
          <Spinner />
        )}

        {error && (
          <Text color="red.500">
            {error}
          </Text>
        )}

        {weather &&
          selectedDay && (
            <>
              <WeatherDetails
                day={selectedDay}
                location={
                  weather.location
                }
                country={
                  weather.country
                }
              />

              <WeatherGrid
                days={
                  weather.timeline
                }
                selectedDay={
                  selectedDay
                }
                onSelect={
                  setSelectedDay
                }
              />
            </>
          )}
      </Stack>
    </Container>
  );
}

export default App;