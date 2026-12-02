import { useState } from 'react';
import './App.css';
import CurrentWeatherCard from './components/CurrentWeatherCard';
import FiveDayForecastCard from './components/FiveDayForecastCard';
import FiveHourForecastCard from './components/FiveHourForecastCard';

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <section id="center">
        <CurrentWeatherCard />
        <FiveDayForecastCard />
        <FiveHourForecastCard />
      </section>
    </>
  );
};

export default App;
