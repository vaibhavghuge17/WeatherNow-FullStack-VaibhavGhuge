
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface WeatherResponse {
  city: string;
  country: string;
  temperature: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  weatherCondition: string;
  isDay: number;
}

@Injectable({
  providedIn: 'root'
})
export class WeatherService {

  private apiUrl = 'https://weathernow-fullstack-vaibhavghuge.onrender.com/api/weather';

  constructor(private http: HttpClient) {}

  getWeather(city: string): Observable<WeatherResponse> {
    return this.http.get<WeatherResponse>(
      `${this.apiUrl}?city=${encodeURIComponent(city)}`
    );
  }
}
