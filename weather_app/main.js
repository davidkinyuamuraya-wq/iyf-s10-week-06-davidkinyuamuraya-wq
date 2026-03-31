// DOM elements
const form = document.getElementById("searchForm");
const input = document.getElementById("cityInput");
const loading = document.getElementById("loading");
const error = document.getElementById("error");
const weather = document.getElementById("weather");

// 🔥 PUT YOUR REAL API KEY HERE
const API_KEY = "78958fd1a5839eda1cc8987216dc270e";

const API_URL =
  "https://api.openweathermap.org/data/2.5/weather";


// Submit form
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const city = input.value.trim();
  if (!city) return;

  fetchWeather(city);
  input.value = "";
});


async function fetchWeather(city) {

  loading.classList.remove("hidden");
  error.classList.add("hidden");
  weather.classList.add("hidden");

  try {

    const url =
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("City not found");
    }

    const data = await response.json();

    displayWeather(data);

  } catch (err) {

    error.textContent = err.message;
    error.classList.remove("hidden");

  } finally {
    loading.classList.add("hidden");
  }
}


function displayWeather(data) {

  document.getElementById("cityName").textContent =
    `${data.name}, ${data.sys.country}`;

  document.getElementById("temp").textContent =
    `${Math.round(data.main.temp)}°C`;

  document.getElementById("description").textContent =
    data.weather[0].description;

  document.getElementById("details").textContent =
    `Feels like ${Math.round(data.main.feels_like)}°C | 
     Humidity ${data.main.humidity}% | 
     Wind ${data.wind.speed} m/s`;

  weather.classList.remove("hidden");
}
