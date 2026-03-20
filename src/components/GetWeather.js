import { useState, useEffect } from "react";

function useWeather(city) {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!city) return;

    const apiKey = "11bbb2fa7d76703e4f321b5d0f3c1873";
    let ignore = false;

    const fetchWeather = async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );

        const data = await res.json();

        if (!ignore) {
          if (Number(data.cod) === 200) {
            setWeather(data);
          } else {
            setWeather(null);
            setError(`City "${city}" does not exist`);
          }
        }
      } catch {
        if (!ignore) {
          setWeather(null);
          setError("Network error");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    fetchWeather();

    return () => {
      ignore = true;
    };

  }, [city]);

  return { weather, loading, error };
}

export default useWeather;