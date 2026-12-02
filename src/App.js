import React, { useState, useEffect } from 'react';
import { getWeatherData } from './services/weather';
import WeatherPage from './pages/WeatherPage';
import SavedCitiesPage from './pages/SavedCitiesPage';
import SettingsPage from './pages/SettingsPage';
import './style.css';

function App() {
  const [activeTab, setActiveTab] = useState('weather'); 
  const [selectedCity, setSelectedCity] = useState(null);
  const [weatherData, setWeatherData] = useState(null);
  const [savedCities, setSavedCities] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [unit, setUnit] = useState('C');

  useEffect(() => {
    const storedCities = localStorage.getItem('savedCities');
    const storedUnit = localStorage.getItem('tempUnit');
    const lastCity = localStorage.getItem('selectedCity');

    if (storedUnit) setUnit(storedUnit);
    if (storedCities) setSavedCities(JSON.parse(storedCities));

    if (lastCity) {
      const city = JSON.parse(lastCity);
      handleCitySelect(city);
    }
  }, []);

  const handleCitySelect = async (city) => {
    setSelectedCity(city);
    localStorage.setItem('selectedCity', JSON.stringify(city));

    setSavedCities((prevCities) => {
      const exists = prevCities.some((c) => c.id === city.id);
      const updated = exists ? prevCities : [...prevCities, city];
      localStorage.setItem('savedCities', JSON.stringify(updated));
      return updated;
    });

    setError(null);
    setLoading(true);

    try {
      const data = await getWeatherData(city.latitude, city.longitude);
      setWeatherData(data);
    } catch (err) {
      setError('Не вдалося завантажити погоду');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteCity = (cityId) => {
    const updated = savedCities.filter((c) => c.id !== cityId);
    setSavedCities(updated);
    localStorage.setItem('savedCities', JSON.stringify(updated));
  };

  const handleUnitChange = (newUnit) => {
    setUnit(newUnit);
    localStorage.setItem('tempUnit', newUnit);
  };

  return (
    <div className="app" style={{ textAlign: 'center', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Погодний дашборд</h1>

      <nav style={{ marginBottom: '20px' }}>
        <button 
          onClick={() => setActiveTab('weather')} 
          style={{ padding: '8px 15px', marginRight: '5px', background: activeTab === 'weather' ? '#007bff' : '#f0f0f0', color: activeTab === 'weather' ? '#fff' : '#000', border: '1px solid #ccc', cursor: 'pointer' }}
        >
          Головна
        </button>
        <button 
          onClick={() => setActiveTab('saved')} 
          style={{ padding: '8px 15px', marginRight: '5px', background: activeTab === 'saved' ? '#007bff' : '#f0f0f0', color: activeTab === 'saved' ? '#fff' : '#000', border: '1px solid #ccc', cursor: 'pointer' }}
        >
          Збережені міста ({savedCities.length})
        </button>
        <button 
          onClick={() => setActiveTab('settings')} 
          style={{ padding: '8px 15px', background: activeTab === 'settings' ? '#007bff' : '#f0f0f0', color: activeTab === 'settings' ? '#fff' : '#000', border: '1px solid #ccc', cursor: 'pointer' }}
        >
          Налаштування
        </button>
      </nav>

      {activeTab === 'weather' && (
        <WeatherPage 
          selectedCity={selectedCity} 
          onCitySelect={handleCitySelect} 
          weatherData={weatherData} 
          loading={loading} 
          error={error} 
          unit={unit} 
        />
      )}

      {activeTab === 'saved' && (
        <SavedCitiesPage 
          savedCities={savedCities} 
          onSelectCity={(city) => { handleCitySelect(city); setActiveTab('weather'); }} 
          onDeleteCity={handleDeleteCity} 
        />
      )}

      {activeTab === 'settings' && (
        <SettingsPage 
          unit={unit} 
          onUnitChange={handleUnitChange} 
        />
      )}
    </div>
  );
}

export default App;