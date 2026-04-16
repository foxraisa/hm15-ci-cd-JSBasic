import { fetchWeather } from './api/weather.js';
import { renderWeather } from './ui/render.js';

const form = document.querySelector('#search-form');
const container = document.querySelector('#weather-container');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const city = e.target.city.value.trim();
  if (!city) return;

  try {
    container.textContent = 'Загрузка...';
    const data = await fetchWeather(city);
    renderWeather(data, container);
  } catch (err) {
    container.textContent = `Ошибка: ${err.message}`;
    console.error('Weather fetch failed:', err); // В продакшене отправляем в Sentry/лог
  }
});