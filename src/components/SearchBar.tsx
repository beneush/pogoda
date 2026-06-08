"use client";

import { useState, type FormEvent } from "react";

type SearchBarProps = {
  initialValue?: string;
  isLoading?: boolean;
  onSearch: (city: string) => void;
};

export function SearchBar({
  initialValue = "",
  isLoading = false,
  onSearch,
}: SearchBarProps) {
  const [value, setValue] = useState(initialValue);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const query = value.trim();
    if (query.length < 2) {
      setError("Wpisz co najmniej 2 znaki.");
      return;
    }

    setError(null);
    onSearch(query);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-white/60 bg-white/90 p-4 shadow-lg shadow-sky-100 backdrop-blur"
    >
      <div className="flex flex-col gap-3 sm:flex-row">
        <label className="sr-only" htmlFor="city">
          Miasto
        </label>
        <input
          id="city"
          name="city"
          type="text"
          value={value}
          onChange={(event) => {
            setValue(event.target.value);
            if (error && event.target.value.trim().length >= 2) {
              setError(null);
            }
          }}
          placeholder="Wpisz nazwę miasta"
          className="h-12 flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-4 text-base outline-none transition focus:border-sky-400 focus:bg-white"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "city-error" : undefined}
        />
        <button
          type="submit"
          disabled={isLoading}
          className="inline-flex h-12 items-center justify-center rounded-2xl bg-sky-600 px-6 font-semibold text-white transition hover:bg-sky-700 disabled:cursor-not-allowed disabled:bg-sky-300"
        >
          Szukaj
        </button>
      </div>
      {error && (
        <p id="city-error" className="mt-3 text-sm font-medium text-rose-600">
          {error}
        </p>
      )}
    </form>
  );
}
