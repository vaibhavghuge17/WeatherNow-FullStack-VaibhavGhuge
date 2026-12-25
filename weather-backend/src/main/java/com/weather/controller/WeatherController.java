
package com.weather.controller;

import java.util.Map;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.weather.service.WeatherService;

import org.springframework.web.bind.annotation.CrossOrigin;


@CrossOrigin(origins = {
    "http://localhost:4200",
    "https://weathernow-fullstack-vaibhavghuge-1.onrender.com"
})
@RestController
public class WeatherController {

    private final WeatherService weatherService;

    public WeatherController(WeatherService weatherService) {
        this.weatherService = weatherService;
    }

    @GetMapping("/api/weather")
    public Map<String, Object> getWeather(
            @RequestParam String city) {

        return weatherService.getWeather(city);
    }

}
