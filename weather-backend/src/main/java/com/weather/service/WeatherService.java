
package com.weather.service;

import java.util.List;
import java.util.Map;
import java.util.LinkedHashMap;

import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

@Service
public class WeatherService {

    private final RestClient restClient = RestClient.create();

    public Map<String, Object> getWeather(String city) {

        // Step 1: Find city details
        Map<String, Object> geoResponse = restClient.get()
                .uri("https://geocoding-api.open-meteo.com/v1/search?name={city}&count=1&language=en&format=json", city)
                .retrieve()
                .body(Map.class);

        if (geoResponse == null || geoResponse.get("results") == null) {
            throw new RuntimeException("City not found! Please enter a valid city name.");
        }

        List<Map<String, Object>> results =
                (List<Map<String, Object>>) geoResponse.get("results");

        if (results.isEmpty()) {
            throw new RuntimeException("City not found! Please enter a valid city name.");
        }

        Map<String, Object> location = results.get(0);

        Object latitude = location.get("latitude");
        Object longitude = location.get("longitude");

        // Step 2: Get live weather
        Map<String, Object> weatherResponse = restClient.get()
                .uri("https://api.open-meteo.com/v1/forecast?latitude={latitude}&longitude={longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code,is_day&timezone=auto",
                        latitude, longitude)
                .retrieve()
                .body(Map.class);

        if (weatherResponse == null || weatherResponse.get("current") == null) {
            throw new RuntimeException("Weather data is unavailable!");
        }

        Map<String, Object> current =
                (Map<String, Object>) weatherResponse.get("current");

        // Step 3: Prepare response
        Map<String, Object> response = new LinkedHashMap<>();

        int weatherCode =
                ((Number) current.get("weather_code")).intValue();

        response.put("city", location.get("name"));
        response.put("country", location.get("country"));
        response.put("temperature", current.get("temperature_2m"));
        response.put("feelsLike", current.get("apparent_temperature"));
        response.put("humidity", current.get("relative_humidity_2m"));
        response.put("windSpeed", current.get("wind_speed_10m"));
        response.put("weatherCondition", getWeatherCondition(weatherCode));
        response.put("isDay", current.get("is_day"));

        return response;
    }

    // Step 4: Convert weather code into condition
    private String getWeatherCondition(int code) {

        switch (code) {

            case 0:
                return "Sunny";

            case 1:
                return "Mainly Clear";

            case 2:
                return "Partly Cloudy";

            case 3:
                return "Cloudy";

            case 45:
            case 48:
                return "Foggy";

            case 51:
            case 53:
            case 55:
            case 56:
            case 57:
            case 61:
            case 63:
            case 65:
            case 66:
            case 67:
            case 80:
            case 81:
            case 82:
                return "Rainy";

            case 71:
            case 73:
            case 75:
            case 77:
            case 85:
            case 86:
                return "Snowy";

            case 95:
            case 96:
            case 99:
                return "Thunderstorm";

            default:
                return "Unknown";
        }
    }
}
