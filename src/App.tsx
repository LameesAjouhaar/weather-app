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
      
      <Box minH="100vh" bg="gray.50" py={8}>
        <Container maxW="container.xl" data-testid="app-container">
          <Stack spacing={8}>

           
            <Box>
              <Heading size="lg" letterSpacing="tight" color="gray.900" fontWeight="bold">
                Weather Forecast
              </Heading>
              <Text color="gray.500" mt={1} fontSize="sm">
                Current conditions, forecast and historical weather insights.
              </Text>
            </Box>

        
            <Box data-testid="weather-search" width="100%">
              <SearchBar
                onSearch={searchWeather}
                onReset={resetWeather}
              />
            </Box>

          
            <Grid
              templateColumns={{
                base: '1fr',
                lg: '2.5fr 1fr',
              }}
              gap={8}
              alignItems="start"
            >
        
             
              <GridItem>
                <Stack spacing={6} width="100%">

             
                  {loading && (
                    <Center py={12} data-testid="loading-state">
                      <Spinner size="xl" color="blue.500" thickness="4px" />
                    </Center>
                  )}

               
                  {error && (
                    <Box
                      data-testid="error-message"
                      p={4}
                      bg="red.50"
                      borderRadius="lg"
                      borderWidth="1px"
                      borderColor="red.200"
                    >
                      <Text color="red.800" fontSize="sm" fontWeight="medium">❌ {error}</Text>
                    </Box>
                  )}

               
                  {!loading && !error && weather && selectedDay && (
                    <Box 
                      data-testid="weather-card" 
                      width="100%"
                      bg="white"
                      borderRadius="xl"
                      borderWidth="1px"
                      borderColor="gray.200"
                      boxShadow="sm" 
                      overflow="hidden"
                    >
                      <ScaleFade initialScale={0.97} in={Boolean(selectedDay)}>
                        <WeatherDetails
                          day={selectedDay}
                          location={weather.location}
                          country={weather.country}
                          current={fullApiResponse?.current}
                        />
                      </ScaleFade>
                    </Box>
                  )}
                </Stack>
              </GridItem>

             
              <GridItem width="100%">
                {!loading && !error && weather && selectedDay && (
                  <Box 
                    data-testid="weather-timeline" 
                    maxW={{ base: '100%', lg: '280px' }} 
                    width="100%"
                    ml="auto"
                 
                    mt={{ base: 0, lg: "12px" }} 
                  >
                 
                    <Text 
                      fontSize="xs" 
                      fontWeight="bold" 
                      color="#c084fc" 
                      textTransform="uppercase" 
                      letterSpacing="wider" 
                      mb={3}
                      display={{ base: 'none', lg: 'block' }}
                    >
                      Forecast Timeline
                    </Text>
                    
                    <WeatherGrid
                      days={weather.timeline}
                      selectedDay={selectedDay}
                      onSelect={setSelectedDay}
                    />
                  </Box>
                )}
              </GridItem>
            </Grid>

          </Stack>
        </Container>
      </Box>
    </ErrorBoundary>
  );
}

export default App;