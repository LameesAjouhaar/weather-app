# Weather Forecast Application

## Overview

Weather application using React and TypeScript that demonstrates:

* Clean architecture and separation of concerns
* API integration using the Fetch API
* Responsive and accessible UI design
* State management using React hooks
* Testing strategy using Jest and Playwright
* Scalability and maintainability considerations

The application displays:

* Current weather conditions
* 3-day forecast
* 3-day historical weather data
* Interactive weather timeline selection
* Responsive layouts for desktop and mobile devices

---

## Technology Stack

### Core

* React
* TypeScript
* Vite

### UI

* Chakra UI

### Testing

* Jest
* React Testing Library
* Playwright

### Data Source

* WeatherStack API

---

## Running the Application

### Install Dependencies

```bash
npm install
```

### Configure Environment Variables

Create a `.env` file in the project root:

```env
VITE_WEATHER_API_KEY=your_api_key
VITE_WEATHER_API_BASE_URL=http://api.weatherstack.com
```

### Start Development Server

```bash
npm run dev
```

Application will be available at:

```bash
http://localhost:5173
```

---

## Running Tests

### Unit Tests

```bash
npm run test
```

### Playwright E2E Tests

```bash
npx playwright test
```

### Playwright UI Runner

```bash
npx playwright test --ui
```

---

## Project Structure

```text
src/
├── config/
├── features/
│   └── weather/
│       ├── api/
│       ├── components/
│       ├── hooks/
│       ├── services/
│       ├── tests/
│       └── types/
├── shared/
│   ├── components/
│   └── utils/
└── App.tsx
```

The project follows a feature based structure to keep related functionality grouped together and improve scalability.

---

## Architecture Decisions

### Custom Hook for Weather Logic

All weather related state management and business logic is encapsulated inside a custom hook:

```typescript
useWeather()
```

Responsibilities include:

* Data fetching
* Loading states
* Error handling
* Day selection
* Search functionality
* Reset functionality

This keeps UI components focused purely on presentation.

---

### Service Layer

Weather data transformation is handled in dedicated services.

Example:

```typescript
weatherTimelineService.ts
```

Responsibilities:

* Convert API responses into UI friendly models
* Build historical and forecast timelines
* Keep transformation logic outside components

Benefits:

* Easier testing
* Better separation of concerns
* Reusable business logic

---

### Component Responsibilities

#### App.tsx

Acts as the composition layer.

Responsible for:

* Layout
* Conditional rendering
* Connecting hook state to components

#### WeatherDetails

Displays detailed weather information for the selected day.

#### WeatherGrid

Displays the timeline and handles user interaction.

#### SearchBar

Handles weather searches and reset functionality.

---

## Responsive Design

The application supports:

* Mobile devices
* Tablets
* Desktop screens

Responsive behavior is achieved through Chakra UI responsive props.


This allows the layout to stack vertically on smaller screens while displaying side by side on larger screens.

---

## Caching Strategy

To improve performance and reduce unnecessary API requests, browser storage caching was implemented.

Benefits:

* Faster repeat searches
* Reduced API usage
* Better user experience

A cache key strategy is used to uniquely identify weather requests.

---

## Testing Strategy

### Unit Tests (Jest)

Unit tests focus on business logic and isolated functionality.

Examples:

* Weather timeline generation
* Weather cache service
* Utility functions

### End to End Tests (Playwright)

Playwright tests validate core user journeys:

* Application loads successfully
* Weather data is displayed
* Searching for a location
* Reset functionality
* Error handling

This combination provides confidence at both implementation and user workflow levels.

---

## Trade Offs & Assumptions

### WeatherStack Free Tier Limitations

The free WeatherStack plan does not provide true historical weather data or future forecasts.

To satisfy the assessment requirements, timeline data is generated using the available API response and transformed into a unified weather timeline model.

If this application were productionized, I would:

* Upgrade to a paid WeatherStack plan
* Or use an API that supports historical and forecast endpoints

### Testing Environment Variables

To keep focus on business logic and maintain delivery timelines, testing efforts were prioritised around:

* Service layer functionality
* User facing workflows

A production implementation would include dedicated environment abstraction and dependency injection to simplify testing.

---

## Future Improvements

Given additional time, I would implement:

* API retry strategy
* Request cancellation using AbortController
* Skeleton loaders
* Service Worker caching
* Improved accessibility auditing
* Increased unit test coverage
* Geolocation : Auto detect user location
---

## Summary

This solution focuses on maintainability, separation of concerns, responsiveness and testability while delivering the required functionality within the constraints of the WeatherStack free tier.

The architecture has been structured to support future growth.
