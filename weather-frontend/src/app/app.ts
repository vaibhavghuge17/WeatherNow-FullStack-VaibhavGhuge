
import { Component, signal } from '@angular/core';
import { WeatherService, WeatherResponse } from './services/weather';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [],
  template: `
    <div class="page">

      <header class="navbar">
        <div class="logo">🌤️ WeatherNow</div>
        <span class="tagline">Your Live Weather Companion</span>
      </header>

      <main class="container">

        <section class="hero">
          <h1>Discover the Weather<br>
            <span>Anywhere in the World</span>
          </h1>

          <p>Get live weather updates for any city in the world.</p>

          <div class="search-box">
            <span>📍</span>

            <input
              #cityInput
              type="text"
              placeholder="Enter city name..."
              (keyup.enter)="searchWeather(cityInput.value)"
            >

            <button
              (click)="searchWeather(cityInput.value)"
              [disabled]="loading()">
              {{ loading() ? 'Searching...' : 'Search' }}
            </button>
          </div>

          @if (errorMessage()) {
            <p class="error-message">{{ errorMessage() }}</p>
          }

          @if (loading()) {
            <p class="loading-message">Fetching live weather...</p>
          }

        </section>

        @if (weatherData(); as weather) {

          <section class="weather-section">

            <div class="section-heading">
              <h2>Weather Information</h2>
              <span>● Live Data</span>
            </div>

            <div class="weather-card">

              <div class="weather-location">
                <div>
                  <h2>{{ weather.city }}, {{ weather.country }}</h2>
                  <p>Current Weather</p>
                </div>

                <div class="weather-icon">
                  {{ getWeatherIcon(weather.weatherCondition) }}
                </div>
              </div>

              <div class="temperature">
                <h1>
                  {{ weather.temperature }}<span>°C</span>
                </h1>
                <p>{{ weather.weatherCondition }}</p>
              </div>

              <div class="details">

                <div class="detail-box">
                  <span>🌡️</span>
                  <p>Feels Like</p>
                  <h3>{{ weather.feelsLike }}°C</h3>
                </div>

                <div class="detail-box">
                  <span>💧</span>
                  <p>Humidity</p>
                  <h3>{{ weather.humidity }}%</h3>
                </div>

                <div class="detail-box">
                  <span>💨</span>
                  <p>Wind Speed</p>
                  <h3>{{ weather.windSpeed }} km/h</h3>
                </div>

              </div>
            </div>

          </section>

        } @else {

          @if (!loading() && !errorMessage()) {
            <div class="empty-message">
              <span>🌍</span>
              <h2>Search Your City</h2>
              <p>Enter any city name to discover its live weather.</p>
            </div>
          }

        }

      </main>

      <footer>
        © 2026 WeatherNow | Powered by Open-Meteo
      </footer>

    </div>
  `,
  styles: [`
    .error-message {
      color: #dc2626;
      margin-top: 15px;
      font-weight: 600;
    }

    .loading-message {
      color: #2563eb;
      margin-top: 15px;
    }

    .empty-message {
      text-align: center;
      padding: 35px 15px;
      color: #64748b;
    }

    .empty-message span {
      font-size: 55px;
    }

    .empty-message h2 {
      margin: 15px 0 8px;
      color: #172554;
    }

    .search-box button:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
  `]
})
export class App {

  weatherData = signal<WeatherResponse | null>(null);
  loading = signal(false);
  errorMessage = signal('');

  constructor(private weatherService: WeatherService) {}

  searchWeather(city: string): void {

    const searchCity = city.trim();

    if (!searchCity) {
      this.errorMessage.set('Please enter a city name!');
      this.weatherData.set(null);
      return;
    }

    this.loading.set(true);
    this.errorMessage.set('');
    this.weatherData.set(null);

    this.weatherService.getWeather(searchCity).subscribe({

      next: (response) => {
        this.weatherData.set(response);
        this.loading.set(false);
      },

      error: (error) => {
        this.loading.set(false);
        this.weatherData.set(null);

        this.errorMessage.set(
          error.error?.error ||
          'Unable to fetch weather. Please try again.'
        );
      }

    });
  }

  getWeatherIcon(condition: string): string {

    const weather = condition.toLowerCase();

    if (weather.includes('sunny') || weather.includes('clear')) {
      return '☀️';
    }

    if (weather.includes('cloud')) {
      return '☁️';
    }

    if (weather.includes('rain')) {
      return '🌧️';
    }

    if (weather.includes('snow')) {
      return '❄️';
    }

    if (weather.includes('thunder')) {
      return '⛈️';
    }

    if (weather.includes('fog')) {
      return '🌫️';
    }

    return '🌤️';
  }
}
