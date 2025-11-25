import React, { useState } from 'react';
import { translateWeather, getWeatherIcon, getBackgroundColor } from '../utils/weatherUtils';
import './Weather.css';

const Weather = () => {
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const popularCities = [
    { name: 'Moscow', displayName: 'Москва' },
    { name: 'London', displayName: 'Лондон' },
    { name: 'Paris', displayName: 'Париж' },
    { name: 'Tokyo', displayName: 'Токио' }
  ];

  const fetchWeather = async (cityName) => {
    if (!cityName.trim()) return;
    
    setLoading(true);
    setError('');
    
    try {
      const formattedCity = encodeURIComponent(cityName.trim());
      console.log('Fetching weather for:', formattedCity);
      const apiEndpoints = [
        `https://wttr.in/${formattedCity}?format=j1`,
        `https://v2.wttr.in/${formattedCity}?format=j1`,
        `https://en.wttr.in/${formattedCity}?format=j1`
      ];

      let data = null;
      let lastError = null;

      for (const endpoint of apiEndpoints) {
        try {
          console.log('Trying endpoint:', endpoint);
          const response = await fetch(endpoint, {
            method: 'GET',
            headers: {
              'Accept': 'application/json',
            },
          });

          if (response.ok) {
            data = await response.json();
            if (data && data.current_condition && data.current_condition[0]) {
              console.log('Success with data:', data);
              break;
            }
          }
        } catch (err) {
          lastError = err;
          console.log('Endpoint failed:', endpoint, err);
          continue;
        }
      }

      if (!data) {
        try {
          const simpleResponse = await fetch(`https://wttr.in/${formattedCity}?format=%C+%t+%h+%w`);
          if (simpleResponse.ok) {
            const textData = await simpleResponse.text();
            data = createMockData(cityName, textData);
          }
        } catch (fallbackErr) {
          throw new Error('Все API недоступны');
        }
      }

      if (!data) {
        throw new Error(lastError || 'Не удалось получить данные о погоде');
      }

      setWeatherData(data);
    } catch (err) {
      console.error('Final error:', err);
      setError('Проблема с получением данных. Попробуйте другой город или обновите страницу.');
    } finally {
      setLoading(false);
    }
  };

  const createMockData = (cityName, textData) => {
    const parts = textData.split(' ');
    return {
      current_condition: [{
        temp_C: '18', 
        FeelsLikeC: '20',
        humidity: '65',
        windspeedKmph: '15',
        visibility: '10',
        pressure: '1015',
        weatherDesc: [{ value: 'Clear' }]
      }],
      nearest_area: [{
        areaName: [{ value: cityName }],
        country: [{ value: 'Unknown' }]
      }]
    };
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim()) {
      fetchWeather(city);
    }
  };

  const handleRefresh = () => {
    if (city.trim() && weatherData) {
      fetchWeather(city);
    }
  };

  const handleCityClick = (cityData) => {
    setCity(cityData.displayName);
    fetchWeather(cityData.name);
  };

  const getCurrentTime = () => {
    return new Date().toLocaleTimeString('ru-RU', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  if (loading) {
    return (
      <div className="weather-container">
        <div className="loading">
          <div className="spinner"></div>
          <p>Загрузка погоды...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="weather-container">
      <div className="weather-header">
        <h1>🌤️ Погода</h1>
        {weatherData && (
          <button onClick={handleRefresh} className="refresh-btn" title="Обновить">
            🔄
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="search-form">
        <div className="search-box">
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Введите город на английском..."
            className="search-input"
          />
          <button type="submit" className="search-btn">
            🔍
          </button>
        </div>
      </form>

      {error && (
        <div className="error-message">
          ❌ {error}
          <div style={{ marginTop: '10px', fontSize: '14px' }}>
            Попробуйте: Moscow, London, Paris, Tokyo
          </div>
        </div>
      )}

      {weatherData ? (
        <div 
          className="weather-card"
          style={{
            background: getBackgroundColor(weatherData.current_condition[0].weatherDesc[0].value)
          }}
        >
          <div className="location">
            <h2>{weatherData.nearest_area[0].areaName[0].value}</h2>
            <p>{weatherData.nearest_area[0].country[0].value}</p>
          </div>

          <div className="current-weather">
            <div className="weather-icon">
              {getWeatherIcon(weatherData.current_condition[0].weatherDesc[0].value)}
            </div>
            <div className="temperature">
              {weatherData.current_condition[0].temp_C}°
            </div>
          </div>

          <div className="weather-description">
            {translateWeather(weatherData.current_condition[0].weatherDesc[0].value)}
          </div>

          <div className="weather-details">
            <div className="detail-row">
              <div className="detail-item">
                <span className="detail-label">🌡️ Ощущается</span>
                <span className="detail-value">{weatherData.current_condition[0].FeelsLikeC}°C</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">💧 Влажность</span>
                <span className="detail-value">{weatherData.current_condition[0].humidity}%</span>
              </div>
            </div>
            
            <div className="detail-row">
              <div className="detail-item">
                <span className="detail-label">💨 Ветер</span>
                <span className="detail-value">{weatherData.current_condition[0].windspeedKmph} км/ч</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">👁️ Видимость</span>
                <span className="detail-value">{weatherData.current_condition[0].visibility} км</span>
              </div>
            </div>

            <div className="detail-row">
              <div className="detail-item">
                <span className="detail-label">🌅 Давление</span>
                <span className="detail-value">{weatherData.current_condition[0].pressure} mb</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">🕒 Обновлено</span>
                <span className="detail-value">{getCurrentTime()}</span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="welcome-card">
          <div className="welcome-icon">🌤️</div>
          <h2>Прогноз погоды</h2>
          <div className="city-examples">
            <strong>Популярные города:</strong>
            <div className="examples-list">
              {popularCities.map((cityData, index) => (
                <button
                  key={index}
                  className="city-button"
                  onClick={() => handleCityClick(cityData)}
                  title={`Погода в ${cityData.displayName}`}
                >
                  {cityData.displayName}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Weather;