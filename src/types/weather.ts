// TODO: Define the interface for the current weather data.

export interface CurrentWeather {
    city: string;
    country: string;
    temperature: number;
    feelsLike: number;
    humidity: number;
    windSpeed: number;
    pressure: number;
    visibility: number;
    description: string;
    icon: string;
}

// TODO: Define the interface for the forecast data.

export interface Forecast {
    dateTime: string;
    temperature: number;
    feelsLike: number;
    humidity: number;
    windSpeed: number;
    description: string;
    icon: string;
}

// TODO: Define the interface representing the complete weather API 
// Response returned by our  backend.

export interface WeatherApiResponse {
    current: CurrentWeather;
    forecast: Forecast[];
}

// TODO: Define an interface for weather search parameters.

export interface WeatherSearchParams {
    city: string;
    country?: string;
}

// TODO: Define an interface for the applciation error responses.

export interface WeatherApiError {
    message: string;
    code: number;
}