// Weather Dashboard JavaScript
// Replace 'YOUR_API_KEY' with your OpenWeatherMap API key
const API_KEY = 'YOUR_API_KEY';
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

// DOM Elements
const cityInput = document.getElementById('city-input');
const searchBtn = document.getElementById('search-btn');
const errorEl = document.getElementById('error');
const loader = document.getElementById('loader');
const card = document.getElementById('weather-card');
const cityEl = document.getElementById('city');
const datetimeEl = document.getElementById('datetime');
const tempEl = document.getElementById('temp');
const descEl = document.getElementById('description');
const humidityEl = document.getElementById('humidity');
const windEl = document.getElementById('wind');
const iconEl = document.getElementById('icon');

// Show loading spinner
function showLoader() {
  loader.classList.remove('hidden');
  card.classList.add('hidden');
  errorEl.classList.add('hidden');
}

// Hide loading spinner
function hideLoader() {
  loader.classList.add('hidden');
}

// Display error message
function showError(message) {
  errorEl.textContent = message;
  errorEl.classList.remove('hidden');
  card.classList.add('hidden');
}

// Display weather data in the card
function displayWeather(data) {
  // Data mapping from API
  cityEl.textContent = `${data.name}, ${data.sys.country}`;
  tempEl.textContent = Math.round(data.main.temp);
  descEl.textContent = data.weather[0].description;
  humidityEl.textContent = data.main.humidity;
  windEl.textContent = data.wind.speed;
  const iconCode = data.weather[0].icon;
  iconEl.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  iconEl.alt = data.weather[0].description;

  // Show card
  card.classList.remove('hidden');
}

// Fetch weather by city name using fetch API
async function fetchWeather(city) {
  if (!API_KEY || API_KEY === 'YOUR_API_KEY') {
    showError('Please set your OpenWeatherMap API key in script.js');
    hideLoader();
    return;
  }

  showLoader();
  try {
    const url = `${BASE_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;
    const res = await fetch(url);

    if (!res.ok) {
      if (res.status === 404) {
        showError('City not found. Please try another city.');
      } else {
        showError('Error fetching weather. Please try again later.');
      }
      hideLoader();
      return;
    }

    const data = await res.json();
    displayWeather(data);
  } catch (err) {
    showError('Network error. Please check your connection.');
  } finally {
    hideLoader();
  }
}

// Update current date and time in the UI every second
function startDateTimeUpdater() {
  function update() {
    const now = new Date();
    const options = { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' };
    const datePart = now.toLocaleDateString(undefined, options);
    const timePart = now.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    datetimeEl.textContent = `${datePart} • ${timePart}`;
  }
  update();
  setInterval(update, 1000);
}

// Event listeners for search
searchBtn.addEventListener('click', () => {
  const city = cityInput.value.trim();
  if (city) fetchWeather(city);
});

cityInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    const city = cityInput.value.trim();
    if (city) fetchWeather(city);
  }
});

// On initial load, show default city weather and start datetime
window.addEventListener('load', () => {
  startDateTimeUpdater();
  const defaultCity = 'London';
  fetchWeather(defaultCity);
});
