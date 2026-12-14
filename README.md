# Weather Dashboard

A responsive weather dashboard built with **React**, **Next.js**, and **TypeScript**. The project is designed to let users search for cities, view current weather conditions, explore hourly and five-day forecasts, and switch between Fahrenheit and Celsius.

> **Project status:** In development. Features and setup instructions may change as the project progresses.

## Planned Features

- Search for weather by city
- Display current weather conditions
- View hourly weather information
- View a five-day forecast
- Switch between Fahrenheit and Celsius
- Display helpful loading and error states
- Keep a history of recent city searches
- Responsive layout for desktop and mobile screens

## Technology Stack

- [Next.js](https://nextjs.org/) with the App Router
- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Lucide React](https://lucide.dev/) for icons
- [Zod](https://zod.dev/) for data validation
- [OpenWeather](https://openweathermap.org/api) for weather data

## Getting Started

### Prerequisites

- Node.js (use a current LTS release)
- npm
- An OpenWeather API key

### Installation

1. Clone the repository:

   ```bash
   git clone YOUR_GITHUB_REPOSITORY_URL
   ```

2. Move into the project directory:

   ```bash
   cd weather-dashboard
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Create a `.env.local` file in the project root and add your API key:

   ```env
   OPENWEATHER_API_KEY=your_api_key_here
   ```

   Keep `.env.local` private. Do not commit your API key to GitHub.

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Variables

| Variable | Description |
| --- | --- |
| `OPENWEATHER_API_KEY` | API key used by the server to request weather data from OpenWeather |

An example environment file is provided as `.env.example`. Copy it to `.env.local` and add your own key.

## Project Structure

The application is organized by responsibility:

```text
src/
├── app/
│   ├── api/
│   │   └── weather/
│   │       └── route.ts
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── common/
│   ├── layout/
│   └── weather/
├── hooks/
├── lib/
└── types/
```

- `app/` contains the application routes, root layout, and weather API route.
- `components/` contains reusable interface components.
- `hooks/` contains client-side state and behavior.
- `lib/` contains API services, validation, and utility functions.
- `types/` contains shared TypeScript interfaces and types.

## API

Weather information is planned to come from the OpenWeather API. The Next.js Route Handler will act as the server-side entry point for weather requests so the API key does not need to be exposed in browser code.

- [OpenWeather API documentation](https://openweathermap.org/api)
- [Current Weather API](https://openweathermap.org/current)
- [5 Day / 3 Hour Forecast API](https://openweathermap.org/forecast5)

## Development Roadmap

- [ ] Set up the Next.js project and folder structure
- [ ] Create shared TypeScript interfaces
- [ ] Build the dashboard interface with mock data
- [ ] Implement the weather API route and data validation
- [ ] Connect the interface to live weather data
- [ ] Add temperature conversion and search history
- [ ] Add unit and end-to-end tests
- [ ] Deploy the application

## Testing

Testing will be added as the project develops. Planned tools include:

- [Vitest](https://vitest.dev/) for unit tests
- [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/) for component tests
- [Playwright](https://playwright.dev/) for end-to-end tests

## Contributing

This is a personal learning and portfolio project. Suggestions and constructive feedback are welcome.

## License

No license has been selected yet. Unless a license is added, all rights are reserved by the repository owner.
