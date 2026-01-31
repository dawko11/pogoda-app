import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

const CityTile = ({ city }) => {
  const unit = useSelector(state => state.unit.value);
  const temp = unit === 'F' ? Math.round((city.current.temp * 9/5) + 32) : city.current.temp;

  return (
    <Link to={`/city/${city.id}`} className="city-tile" style={{ textDecoration: 'none', color: 'inherit' }}>
      <div>
        <h3>{city.name}</h3>
        <p>{city.current.condition}</p>
      </div>
      <div style={{ fontSize: '1.8rem' }}>{temp}°{unit} {city.current.icon}</div>
    </Link>
  );
};
export default CityTile;