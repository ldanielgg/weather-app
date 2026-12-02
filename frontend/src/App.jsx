import { useState, useEffect } from 'react';
import './App.css';
import CurrentWeatherCard from './components/CurrentWeatherCard';
import FiveDayForecastCard from './components/FiveDayForecastCard';
import FiveHourForecastCard from './components/FiveHourForecastCard';
import CurrentWeatherCardSkeleton from './components/CurrentWeatherCardSkeleton';

function App() {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [forecastData, setForecastData] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const res = await fetch("http://localhost:3000/api/forecast");
        if (!res.ok) {
          throw new Error("Network response failed");
        };

        const data = await res.json();
        setForecastData(data);
        console.log(data);
      } catch (error) {
        console.error("Frontend fetch failed:", error);
        setError("Could not load data");
      } finally {
        setTimeout(() => {
          setLoading(false);
        }, 100);
      }
    };
    loadData();
  }, []);

  return (
    <>
      <section id="center">
        {loading ? (
          <>
            <CurrentWeatherCardSkeleton />
          </>
        ) : (
          <>
            <CurrentWeatherCard forecast={forecastData}/>
            <FiveDayForecastCard forecast={forecastData}/>
            <FiveHourForecastCard forecast={forecastData}/>
          </>
        )}
      </section>
    </>
  );
};

export default App;
