import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { toggleUnit } from './store';
import { cities } from './data/weatherData';
import CityList from './components/CityList';
import WeatherDetails from './components/WeatherDetails';
import './App.css';

function App() {
  const dispatch = useDispatch();
  const unit = useSelector(state => state.unit.value);

  return (
    <div className="app-main-wrapper">
      <nav className="navbar">
        <Link to="/" className="logo">🌤️ WeatherReact</Link>
        <button className="unit-toggle" onClick={() => dispatch(toggleUnit())}>
          Jednostka: °{unit}
        </button>
      </nav>
      <Routes>
        <Route path="/" element={<CityList cities={cities} />} />
        <Route path="/city/:id" element={<WeatherDetails cities={cities} />} />
      </Routes>
    </div>
  );
}
export default App;