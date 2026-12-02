export async function searchCities(cityName) 
{
  if (!cityName || cityName.trim().length < 2) 
  {
    return [];
  }

  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=5&language=uk&format=json`;

  const response = await fetch(url);
  if (!response.ok) 
  {
    throw new Error('Помилка при пошуку міст');
  }

  const data = await response.json();
  return data.results || [];
}