import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

const WeatherDetails = ({ cities }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const unit = useSelector(state => state.unit.value);
  
  // Znajdujemy indeks aktualnego miasta w tablicy
  const currentIndex = cities.findIndex(c => c.id === parseInt(id));
  const city = cities[currentIndex];

  // Obliczamy ID sąsiadów (obsługujemy zapętlenie listy)
  const prevCityId = cities[currentIndex > 0 ? currentIndex - 1 : cities.length - 1].id;
  const nextCityId = cities[currentIndex < cities.length - 1 ? currentIndex + 1 : 0].id;

  const formatTemp = (t) => unit === 'F' ? Math.round((t * 9/5) + 32) + '°F' : t + '°C';

  if (!city) return <h2>Nie znaleziono miasta</h2>;

  return (
    <div className="weather-details">
      <div className="details-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <button className="back-btn" onClick={() => navigate('/')} style={{ margin: 0 }}>⬅ Lista</button>
        
        <div className="swipe-nav">
          <Link to={`/city/${prevCityId}`} className="nav-arrow">◀</Link>
          <span className="city-page-indicator">{currentIndex + 1} / {cities.length}</span>
          <Link to={`/city/${nextCityId}`} className="nav-arrow">▶</Link>
        </div>
      </div>

      <section className="current-weather">
        <h2>{city.name}</h2>
        <div style={{ fontSize: '4rem' }}>{city.current.icon}</div>
        <div style={{ fontSize: '3rem', fontWeight: 'bold' }}>{formatTemp(city.current.temp)}</div>
        <p>{city.current.condition}</p>
      </section>

      <div className="details-grid">
        <div>💨 Wiatr: {city.current.wind.speed} km/h ({city.current.wind.direction})</div>
        <div>☁️ Zachmurzenie: {city.current.cloudiness}%</div>
        <div>💧 Opady: {city.current.precipitation.prob}% ({city.current.precipitation.type})</div>
        <div>📏 Ilość: {city.current.precipitation.amount} mm/m²</div>
      </div>

      <h3>Prognoza 5-dniowa</h3>
      <div className="forecast-container">
        {city.forecast.map((f, i) => (
          <div key={i} className="forecast-item">
            <div>{f.day}</div>
            <div style={{fontSize: '1.5rem'}}>{f.icon}</div>
            <div>{formatTemp(f.temp)}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WeatherDetails;