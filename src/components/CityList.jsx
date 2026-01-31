import React, { useState, useMemo } from 'react';
import CityTile from './CityTile';

const CityList = ({ cities }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCities = useMemo(() => {
    return cities.filter(city => city.name.toLowerCase().includes(searchTerm.toLowerCase()));
  }, [cities, searchTerm]);

  return (
    <div className="city-list-container">
      <input 
        type="text" 
        placeholder="Szukaj miasta..." 
        className="search-input"
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <div className="list">
        {filteredCities.map(city => <CityTile key={city.id} city={city} />)}
      </div>
    </div>
  );
};
export default CityList;