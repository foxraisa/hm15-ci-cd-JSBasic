const API_BASE = 'https://api.openweathermap.org/data/2.5';
const KEY = import.meta.env.VITE_WEATHER_API_KEY; // Vite автоматически инжектит .env

export async function fetchWeather(city) {
  const url = `${API_BASE}/weather?q=${city}&units=metric&appid=${KEY}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
  return res.json();
}