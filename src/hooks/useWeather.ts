"use client";

import { useEffect, useState } from "react";

import { getWeatherByCity, type WeatherData } from "@/services/weatherService";

export function useWeather(initialCity = "Warszawa") {
  const [city, setCity] = useState(initialCity);
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    const loadWeather = async () => {
      setLoading(true);
      setError(null);

      try {
        const data = await getWeatherByCity(city, controller.signal);
        if (active) {
          setWeatherData(data);
        }
      } catch (err) {
        if (!active || (err instanceof DOMException && err.name === "AbortError")) {
          return;
        }

        setWeatherData(null);
        setError(
          err instanceof Error
            ? err.message
            : "Nie udało się pobrać danych pogodowych."
        );
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadWeather();

    return () => {
      active = false;
      controller.abort();
    };
  }, [city]);

  return {
    city,
    error,
    loading,
    searchCity: (nextCity: string) => {
      setCity(nextCity);
    },
    weatherData,
  };
}
