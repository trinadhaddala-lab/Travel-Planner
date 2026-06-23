document.addEventListener('DOMContentLoaded', () => {
  const cityInput = document.getElementById('city-input');
  const searchBtn = document.getElementById('search-weather-btn');
  const resultDiv = document.getElementById('weather-result');
  const recentSpan = document.getElementById('recent-cities');

  // Replace with actual OpenWeatherMap API Key
  const API_KEY = 'YOUR_API_KEY_HERE';

  if (searchBtn) {
    // Load recent
    const loadRecent = () => {
      const recent = localStorage.getItem('recentCity');
      if (recent) recentSpan.innerText = recent;
    };
    loadRecent();

    searchBtn.addEventListener('click', async () => {
      const city = cityInput.value.trim();
      if (!city) return;

      try {
        resultDiv.innerHTML = '<p>Loading...</p>';
        const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`);
        
        if (res.status === 401) throw new Error('Invalid or missing OpenWeather API Key');
        if (!res.ok) throw new Error('City not found');
        
        const data = await res.json();
        
        resultDiv.innerHTML = `
          <h3>${data.name}, ${data.sys.country}</h3>
          <img class="weather-icon" src="http://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" alt="icon">
          <p><strong>Temp:</strong> ${data.main.temp}°C</p>
          <p><strong>Humidity:</strong> ${data.main.humidity}%</p>
          <p><strong>Wind:</strong> ${data.wind.speed} m/s</p>
        `;

        localStorage.setItem('recentCity', data.name);
        loadRecent();
      } catch (err) {
        resultDiv.innerHTML = `<p class="error-msg" style="display:block;">${err.message}</p>`;
      }
    });
  }
});
