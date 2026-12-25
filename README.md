# 🌦️ WeatherNow – Full Stack Weather Application

WeatherNow is a full-stack weather application that provides real-time weather information for cities around the world.

## 🚀 Features

- Search weather by city name.
- Get country information.
- Display current temperature.
- Display feels-like temperature.
- Show humidity and wind speed.
- Display weather conditions.
- Responsive user interface.
- Real-time weather data using Open-Meteo API.

## 📸 Project Screenshots

### Weather Application – Home Page
![Weather Home](weather-home.png)

### Weather Application – Weather Result
![Weather Result](weather-result.png)


## 🛠️ Technologies Used

**Frontend:**
- Angular
- TypeScript
- HTML
- CSS

**Backend:**
- Java
- Spring Boot
- REST API
- Maven

**External API:**
- Open-Meteo Geocoding API
- Open-Meteo Weather Forecast API

## 📂 Project Structure

```text
WeatherNow/
│
├── weather-backend/
│   └── Spring Boot Application
│
├── weather-frontend/
│   └── Angular Application
│
└── README.md
```

## ⚙️ How to Run the Project

### 1. Clone the Repository

```bash
git clone https://github.com/vaibhavghuge17/WeatherNow-FullStack-VaibhavGhuge.git
```

### 2. Run Backend

Open the backend folder:

```bash
cd weather-backend
```

Run:

```bash
mvn spring-boot:run
```

Backend URL:

```text
http://localhost:8080
```

### 3. Run Frontend

Open another terminal:

```bash
cd weather-frontend
npm install
ng serve
```

Frontend URL:

```text
http://localhost:4200
```

## 🔗 API Endpoint

```http
GET http://localhost:8080/api/weather?city=Nashik
```

Replace `Nashik` with any city name to get its weather information.

## 👨‍💻 Developer

**Vaibhav Ghuge**

Computer Engineering | Java Full Stack Developer

## 📌 Note

This project uses the Open-Meteo API to fetch weather information. No API key is required.

---

⭐ If you like this project, give it a star on GitHub!