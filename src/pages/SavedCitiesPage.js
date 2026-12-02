import React from 'react';

export default function SavedCitiesPage({ savedCities, onSelectCity, onDeleteCity }) {
  if (!savedCities || savedCities.length === 0) {
    return <p>Немає збережених міст. Знайдіть місто на головній сторінці.</p>;
  }

  return (
    <div style={{ maxWidth: '400px', margin: '0 auto' }}>
      <h2>Збережені міста</h2>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {savedCities.map((city) => (
          <li key={city.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px', borderBottom: '1px solid #ddd' }}>
            <span 
              onClick={() => onSelectCity(city)} 
              style={{ cursor: 'pointer', fontWeight: 'bold', color: '#007bff' }}
            >
              {city.name} ({city.country})
            </span>
            <button 
              onClick={() => onDeleteCity(city.id)}
              style={{ background: '#dc3545', color: '#fff', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer' }}
            >
              Видалити
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}