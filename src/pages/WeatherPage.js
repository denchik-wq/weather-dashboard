import React from 'react';
import SearchForm from '../components/SearchForm';

export default function WeatherPage({ selectedCity, onCitySelect, weatherData, loading, error, unit }) {
  const convertTemp = (tempC) => {
    if (tempC === undefined || tempC === null) return '';
    return unit === 'F' ? Math.round((tempC * 9/5) + 32) : Math.round(tempC);
  };
  const tempSymbol = unit === 'F' ? '°F' : '°C';

  return (
    <div>
      <h2>Поточна погода та прогноз</h2>
      <SearchForm onCitySelect={onCitySelect} />

      {selectedCity && (
        <h3 style={{ marginTop: '15px' }}>{selectedCity.name}, {selectedCity.country}</h3>
      )}

      {loading && <p>Завантаження...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      {/* Поточна погода */}
      {weatherData && weatherData.current && (
        <div style={{ background: '#f4f4f4', padding: '15px', borderRadius: '8px', maxWidth: '350px', margin: '20px auto' }}>
          <p>Температура: <strong>{convertTemp(weatherData.current.temperature_2m)}{tempSymbol}</strong></p>
          <p>Вітер: {weatherData.current.wind_speed_10m} км/год</p>
          <p>Вологість: {weatherData.current.relative_humidity_2m}%</p>
        </div>
      )}

      {/* Погодинний прогноз на найближчу добу */}
      {weatherData && weatherData.hourly && (
        <div style={{ maxWidth: '400px', margin: '20px auto', textAlign: 'left' }}>
          <h4>Погодинний прогноз (на 24 години)</h4>
          <div style={{ display: 'flex', overflowX: 'auto', gap: '10px', paddingBottom: '10px' }}>
            {weatherData.hourly.time.slice(0, 24).map((time, index) => (
              <div key={time} style={{ background: '#e9ecef', padding: '8px', borderRadius: '5px', minWidth: '60px', textAlign: 'center', fontSize: '14px' }}>
                <div>{time.slice(11, 16)}</div>
                <div><strong>{convertTemp(weatherData.hourly.temperature_2m[index])}{tempSymbol}</strong></div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}