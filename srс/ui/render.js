export function renderWeather(data, container) {
  container.innerHTML = `
    <h2>${data.name}</h2>
    <p>Температура: ${data.main.temp}°C</p>
    <p>Ощущается как: ${data.main.feels_like}°C</p>
    <p>Ветер: ${data.wind.speed} м/с</p>
  `;
}