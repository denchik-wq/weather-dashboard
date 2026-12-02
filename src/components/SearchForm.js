import React, { useState } from 'react';
import { searchCities } from '../services/geocoding';

export default function SearchForm({ onCitySelect }) {
  const [query, setQuery] = useState('');
  const [cities, setCities] = useState([]);
  const handleChange = async (e) => {
    const value = e.target.value;
    setQuery(value);

    if (value.length < 2) {
      setCities([]);
      return;
    }
    const results = await searchCities(value);
    setCities(results);
  };

  const handleSelect = (city) => 
  {
    onCitySelect(city);
    setQuery(city.name);
    setCities([]); 
  };

  return (
    <div style={{ marginBottom: '20px' }}>
      <input
        type="text"
        value={query}
        onChange={handleChange}
        placeholder="Введіть назву міста..."
        style={{ padding: '8px', width: '250px' }}
      />

      {cities.length > 0 && (
        <ul style={{ listStyle: 'none', padding: 0, margin: '5px auto', width: '250px', border: '1px solid #ccc', background: '#fff' }}>
          {cities.map((city) => (
            <li
              key={city.id}
              onClick={() => handleSelect(city)}
              style={{ padding: '8px', cursor: 'pointer', borderBottom: '1px solid #eee' }}
            >
              {city.name} ({city.country})
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}