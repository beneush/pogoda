export type WeatherData = {
  city: string;
  country: string;
  description: string;
  humidity: number;
  icon: string;
  temperature: number;
};

type GeocodingResult = {
  country: string;
  latitude: number;
  longitude: number;
  name: string;
};

type GeocodingResponse = {
  results?: GeocodingResult[];
};

type ForecastResponse = {
  current?: {
    relative_humidity_2m: number;
    temperature_2m: number;
    weather_code: number;
  };
};

const WEATHER_CODES: Record<
  number,
  {
    description: string;
    icon: string;
  }
> = {
  0: { description: "Bezchmurnie", icon: "☀️" },
  1: { description: "Przeważnie bezchmurnie", icon: "🌤️" },
  2: { description: "Częściowe zachmurzenie", icon: "⛅" },
  3: { description: "Pochmurnie", icon: "☁️" },
  45: { description: "Mgła", icon: "🌫️" },
  48: { description: "Szadź i mgła", icon: "🌫️" },
  51: { description: "Lekka mżawka", icon: "🌦️" },
  53: { description: "Umiarkowana mżawka", icon: "🌦️" },
  55: { description: "Gęsta mżawka", icon: "🌧️" },
  61: { description: "Słaby deszcz", icon: "🌧️" },
  63: { description: "Umiarkowany deszcz", icon: "🌧️" },
  65: { description: "Silny deszcz", icon: "🌧️" },
  71: { description: "Słaby śnieg", icon: "🌨️" },
  73: { description: "Umiarkowany śnieg", icon: "🌨️" },
  75: { description: "Silny śnieg", icon: "❄️" },
  77: { description: "Ziarna śniegu", icon: "❄️" },
  80: { description: "Przelotny deszcz", icon: "🌦️" },
  81: { description: "Umiarkowane przelotne opady", icon: "🌧️" },
  82: { description: "Silne przelotne opady", icon: "⛈️" },
  85: { description: "Przelotny śnieg", icon: "🌨️" },
  86: { description: "Silne przelotne opady śniegu", icon: "❄️" },
  95: { description: "Burza", icon: "⛈️" },
  96: { description: "Burza z gradem", icon: "⛈️" },
  99: { description: "Silna burza z gradem", icon: "⛈️" },
};

function weatherByCode(code: number) {
  return WEATHER_CODES[code] ?? {
    description: "Nieznane warunki",
    icon: "🌡️",
  };
}

function connectionError() {
  return new Error("Nie udało się połączyć z API pogodowym.");
}

export async function getWeatherByCity(city: string, signal?: AbortSignal) {
  const query = city.trim();

  if (!query) {
    throw new Error("Wpisz nazwę miasta.");
  }

  const geocodingUrl = new URL("https://geocoding-api.open-meteo.com/v1/search");
  geocodingUrl.searchParams.set("name", query);
  geocodingUrl.searchParams.set("count", "1");
  geocodingUrl.searchParams.set("language", "pl");
  geocodingUrl.searchParams.set("format", "json");

  const geocodingResponse = await fetch(geocodingUrl, { signal });
  if (!geocodingResponse.ok) {
    throw connectionError();
  }

  const geocodingData = (await geocodingResponse.json()) as GeocodingResponse;
  const result = geocodingData.results?.[0];

  if (!result) {
    throw new Error(`Nie znaleziono miasta: ${query}.`);
  }

  const weatherUrl = new URL("https://api.open-meteo.com/v1/forecast");
  weatherUrl.searchParams.set("latitude", String(result.latitude));
  weatherUrl.searchParams.set("longitude", String(result.longitude));
  weatherUrl.searchParams.set("current", "temperature_2m,relative_humidity_2m,weather_code");
  weatherUrl.searchParams.set("timezone", "auto");

  const weatherResponse = await fetch(weatherUrl, { signal });
  if (!weatherResponse.ok) {
    throw connectionError();
  }

  const weatherData = (await weatherResponse.json()) as ForecastResponse;
  const current = weatherData.current;

  if (!current) {
    throw connectionError();
  }

  const { description, icon } = weatherByCode(current.weather_code);

  return {
    city: result.name,
    country: result.country,
    description,
    humidity: current.relative_humidity_2m,
    icon,
    temperature: current.temperature_2m,
  };
}
