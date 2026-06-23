# Weather App - Technical Documentation

## Overview

A production-ready weather application built with React, TypeScript, and Chakra UI. The application demonstrates clean code practices, responsive design, comprehensive testing, and efficient state management.

## Features

### Core Features
- **Current Weather Display**: Shows real-time weather for any location with current temperature, feels-like temperature, humidity, and wind speed
- **3-Day Forecast & History**: Displays weather tiles for the past 3 days and next 3 days
- **Interactive Selection**: Click any date tile to view detailed weather information for that day
- **Location Search**: Search for weather information by city name

### Bonus Features
- **Smooth Animations**: Fade-in and scale animations for tiles and weather details using Framer Motion
- **Responsive Design**: Optimized layouts for mobile (375px), tablet (768px), and desktop (1920px+) viewports
- **Smart Caching**: LocalStorage-based caching with 30-minute expiration for API responses
- **Error Handling**: Comprehensive error boundaries and user-friendly error messages
- **Production Ready**: Clean commit history, well-structured code, and comprehensive tests

## Tech Stack

```
Frontend Framework: React 19.2.6
Language: TypeScript 5.x
UI Framework: Chakra UI 2.8.2
Animations: Framer Motion 10.16.4
Build Tool: Vite 8.0+
Testing: Vitest + Playwright
API: WeatherStack (free tier)
State Management: React Hooks (useState, useCallback, useEffect)
```

## Installation & Setup

### Prerequisites
- Node.js 18+ or 20+
- npm or yarn package manager

### Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd weather-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create environment file**
   ```bash
   # Create .env file in root directory
   VITE_WEATHER_API_KEY=<your-weatherstack-api-key>
   VITE_WEATHER_BASE_URL=https://api.weatherstack.com
   ```

   Get a free API key from [WeatherStack](https://weatherstack.com)

4. **Start development server**
   ```bash
   npm run dev
   ```

   The app will be available at `http://localhost:5174`

5. **Build for production**
   ```bash
   npm run build
   ```

6. **Preview production build**
   ```bash
   npm run preview
   ```

## Usage

### Searching for Weather
1. Enter a city name in the search box
2. Click the "Search" button
3. Weather data loads automatically with caching

### Viewing Different Dates
1. Click on any date tile to view details for that day
2. Current day shows full weather details (feels like, humidity, wind)
3. Historical and forecast days show reference data with informational messages

### Clearing Selection
- Click the "Clear" button to reset to default location (Cape Town)

## Architecture

### Project Structure
```
src/
├── App.tsx                          # Root component with error boundary
├── components/
│   └── errorBoundary.tsx           # Error boundary component
├── features/weather/
│   ├── api/
│   │   └── weatherApi.ts           # API integration with error handling
│   ├── components/
│   │   ├── searchBar.tsx           # Location search component
│   │   ├── weatherCard.tsx         # Individual date tile (animated)
│   │   ├── weatherDetails.tsx      # Main weather display (animated)
│   │   └── weatherGrid.tsx         # Tile grid container
│   ├── hooks/
│   │   └── useWeather.ts           # Main weather state management
│   ├── services/
│   │   ├── weatherCacheService.ts  # LocalStorage caching logic
│   │   └── weatherTimelineService.ts # Timeline generation (current ±3 days)
│   ├── tests/
│   │   ├── weatherTimelineService.test.ts
│   │   └── useWeather.test.ts
│   └── types/
│       └── weather.ts              # TypeScript interfaces
├── providers/
│   └── chakraProvider.tsx          # Chakra UI setup
└── shared/
    └── utils/
        └── date.ts                 # Date formatting utilities
```

### State Management

**useWeather Hook** handles:
- Current weather data
- Selected day selection
- Loading/error states
- API response caching via fullApiResponse state

**Data Flow**:
```
WeatherStack API
       ↓
fetchWeather() → cache check → store in fullApiResponse
       ↓
buildWeatherTimeline() → create 7-day timeline
       ↓
Component renders with memoized selectors
```

### Caching Strategy

- **Implementation**: LocalStorage-based with 30-minute TTL
- **Cache Key**: `weather-{location-lowercase}`
- **Benefits**: 
  - Reduced API calls
  - Instant load for cached locations
  - Automatic expiration and cleanup

```typescript
// Example cache structure
{
  "weather-london": {
    timestamp: 1687614000000,
    data: { /* WeatherStack API response */ }
  }
}
```

## Error Handling

### Error Boundary
- Catches React component errors
- Shows user-friendly error message
- Provides reload option

### API Error Handling
- Network error detection
- API-specific error messages (429 rate limit, invalid query, etc.)
- Graceful fallback to default location

### User Feedback
- Loading spinner during API calls
- Styled error boxes with clear error messages
- Success indicators for searches

## Testing

### Unit Tests (Vitest)
```bash
npm run test
```

**Coverage**:
- Timeline generation logic
- Hook state management
- Cache functionality
- Date formatting utilities

**Test Files**:
- `src/features/weather/hooks/useWeather.test.ts`
- `src/features/weather/tests/weatherTimelineService.test.ts`

### E2E Tests (Playwright)
```bash
npx playwright test
```

**Test Scenarios**:
- Initial page load and default weather display
- Location search and result updates
- Date tile selection with dynamic content
- Error handling for invalid locations
- Clear/reset functionality
- Responsive layout on different viewports
- Animation presence verification

**Run specific test file**:
```bash
npx playwright test e2e/weather-app.spec.ts
```

**Debug mode**:
```bash
npx playwright test --debug
```

## Responsive Design

### Breakpoints (Chakra UI)
- **Mobile**: 0-479px (1 column)
- **Tablet**: 480-767px (2 columns)
- **Desktop**: 768px+ (4 columns)

### Components Responsive Behavior
- Weather details: Adapts text sizes and spacing
- Tile grid: Columns adjust based on viewport
- Search box: Full width on mobile, constrained on desktop
- Animations: Maintained across all screen sizes

## Performance Optimizations

### Code Splitting
- React lazy loading for route-based components (future)
- Tree-shaking with Vite

### Caching
- API response caching reduces repeated requests
- Browser cache headers respected

### Animation Performance
- Hardware-accelerated transforms (Framer Motion)
- Optimized re-renders with React.memo (future)

## Design Decisions & Trade-offs

### 1. Synthetic Forecast Data
**Decision**: Generate forecast by offsetting temperature from current data
**Rationale**: WeatherStack free tier only provides current weather
**Trade-off**: Not real forecast data, but demonstrates architecture for real integration

### 2. Weather Stats Only for Current Day
**Decision**: Show detailed weather stats only when current day is selected
**Rationale**: Only current day has reliable data; keeps UI clean
**Result**: Clear distinction between current vs. historical/forecast views

### 3. LocalStorage Caching
**Decision**: Use LocalStorage instead of service workers
**Rationale**: Simpler implementation, works across all browsers
**Trade-off**: Limited to ~5-10MB storage limit

### 4. Chakra UI + Framer Motion
**Decision**: Combine for animations
**Rationale**: Chakra provides accessible components, Framer adds smooth animations
**Result**: Professional UX with proper accessibility

## Future Enhancements

1. **Multiple Locations**: Save favorite locations
2. **Real Forecast Data**: Integrate paid WeatherStack plan or alternate API
3. **Service Workers**: Offline support with service workers
4. **PWA**: Progressive Web App capabilities
5. **Dark Mode**: Theme switching support
6. **Charts**: Historical trend visualization
7. **Geolocation**: Auto-detect user location
8. **Alerts**: Weather alert notifications

## Troubleshooting

### API Rate Limiting (429 Error)
- WeatherStack free tier has rate limits (~1000 req/month)
- Solution: Check caching is working, wait before retrying

### Build Errors
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Tests Failing
```bash
# Ensure server is running for E2E tests
npm run dev  # In one terminal
npm run test  # In another terminal
```

## Commit History

The repository maintains a clean, meaningful commit history:
- Feature branches for each requirement
- Descriptive commit messages
- Logical grouping of related changes

```bash
# Example commits:
git log --oneline
feat: Add weather details component with animation
feat: Implement weather caching with 30-min TTL
feat: Add comprehensive error handling
test: Add E2E tests for user workflows
test: Add unit tests for hooks
docs: Add technical documentation
```

## Contributing

Follow these practices:
1. Create feature branch: `git checkout -b feat/feature-name`
2. Write tests for new features
3. Ensure tests pass: `npm run test && npx playwright test`
4. Create descriptive commit message
5. Push and create pull request

## License

This project is part of a technical assessment and is proprietary.

## Support

For issues or questions:
1. Check the troubleshooting section
2. Review component comments and JSDoc
3. Check test files for usage examples
4. Review commit history for implementation details

---

**Last Updated**: June 23, 2026
**Version**: 1.0.0
**Status**: Production Ready ✅
