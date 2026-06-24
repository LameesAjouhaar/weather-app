import {
  Box,
  Container,
  Heading,
  ScaleFade,
  Stack,
  Text,
  Grid,
  GridItem,
  Spinner,
  Center,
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
      <Container maxW="container.xl" py={8} data-testid="app-container">
        <Stack spacing={6}>

          {/* HEADER */}
          <Box>
            <Heading>Weather Forecast</Heading>

            <Text color="gray.600" mt={1}>
              Current conditions, forecast and historical weather.
            </Text>
          </Box>

          {/* SEARCH */}
          <Box maxW="500px" data-testid="weather-search">
            <SearchBar
              onSearch={searchWeather}
              onReset={resetWeather}
            />
          </Box>

          {/* LOADING */}
          {loading && (
            <Center py={10} data-testid="loading-state">
              <Spinner size="xl" />
            </Center>
          )}

          {/* ERROR */}
          {error && (
            <Box
              data-testid="error-message"
              p={4}
              bg="red.50"
              borderRadius="md"
              borderLeft="4px"
              borderLeftColor="red.400"
            >
              <Text color="red.800">❌ {error}</Text>
            </Box>
          )}

          {/* WEATHER CONTENT */}
          {!loading && !error && weather && selectedDay && (
            <Box data-testid="weather-card">
              <Grid
                templateColumns={{
                  base: '1fr',
                  lg: '3fr 1.2fr',
                }}
                gap={6}
                alignItems="start"
              >
                <GridItem>
                  <ScaleFade
                    initialScale={0.95}
                    in={Boolean(selectedDay)}
                  >
                    <WeatherDetails
                      day={selectedDay}
                      location={weather.location}
                      country={weather.country}
                      current={fullApiResponse?.current}
                    />
                  </ScaleFade>
                </GridItem>

                <GridItem>
                  <Box data-testid="weather-timeline">
                    <WeatherGrid
                      days={weather.timeline}
                      selectedDay={selectedDay}
                      onSelect={setSelectedDay}
                    />
                  </Box>
                </GridItem>
              </Grid>
            </Box>
          )}

          {/* EMPTY STATE */}
          {!loading &&
            !error &&
            weather &&
            !weather.timeline.length && (
              <Center py={10} data-testid="empty-state">
                <Text color="gray.500">
                  No weather data available
                </Text>
              </Center>
            )}
        </Stack>
      </Container>
    </ErrorBoundary>
  );
}

export default App;