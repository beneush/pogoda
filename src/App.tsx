"use client";

import { useWeather } from "@/hooks/useWeather";
import { ErrorMessage } from "@/components/ErrorMessage";
import { Loader } from "@/components/Loader";
import { SearchBar } from "@/components/SearchBar";
import { WeatherCard } from "@/components/WeatherCard";

const DEFAULT_CITY = "Warszawa";

export default function App() {
  const { weatherData, loading, error, searchCity } = useWeather(DEFAULT_CITY);

  return (
    <main className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-cyan-50 px-4 py-8 text-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
        <header className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-sky-600">
            Weather Dashboard
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            Sprawdź pogodę w wybranym mieście
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
            Wpisz nazwę miasta, kliknij Szukaj albo wciśnij Enter, aby pobrać
            aktualne dane pogodowe.
          </p>
        </header>

        <SearchBar initialValue={DEFAULT_CITY} onSearch={searchCity} isLoading={loading} />

        <section aria-live="polite" className="min-h-[160px]">
          {loading && <Loader />}
          {!loading && error && <ErrorMessage message={error} />}
          {!loading && weatherData && <WeatherCard data={weatherData} />}
        </section>
      </div>
    </main>
  );
}
