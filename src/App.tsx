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
import { ErrorBoundary } from './shared/components/errorBoundary';

import { useWeather } from './features/weather/hooks/useWeather';

function App() {
  const {
    weather,
    selectedDay,
    loading,
    error,
    searchWeather,
    setSelectedDay,
    resetWeather,
    fullApiResponse,
  } = useWeather();

  return (
    <ErrorBoundary>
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
            onReset={resetWeather}
          />

          {loading && (
            <Spinner />
          )}

          {error && (
            <Box
              p={4}
              bg="red.50"
              borderRadius="md"
              borderLeft="4px"
              borderLeftColor="red.400"
            >
              <Text color="red.800">
                ❌ {error}
              </Text>
            </Box>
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
                  current={fullApiResponse?.current}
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
    </ErrorBoundary>
  );
}

export default App;