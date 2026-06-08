import type { WeatherData } from "@/services/weatherService";

type WeatherCardProps = {
  data: WeatherData;
};

function Stat({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl bg-slate-50 p-4">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="mt-2 text-2xl font-semibold text-slate-950">{value}</p>
    </div>
  );
}

export function WeatherCard({ data }: WeatherCardProps) {
  return (
    <article className="overflow-hidden rounded-[2rem] border border-white/70 bg-white/90 p-6 shadow-xl shadow-sky-100 backdrop-blur sm:p-8">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-sky-100 text-3xl">
            {data.icon}
          </div>
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.25em] text-sky-600">
              Aktualna pogoda
            </p>
            <h2 className="mt-1 text-2xl font-bold text-slate-950 sm:text-3xl">
              {data.city}, {data.country}
            </h2>
            <p className="mt-2 text-base text-slate-600">{data.description}</p>
          </div>
        </div>

        <div className="rounded-3xl bg-gradient-to-br from-sky-600 to-cyan-500 px-6 py-4 text-white">
          <p className="text-sm/6 uppercase tracking-[0.25em] text-sky-100">
            Temperatura
          </p>
          <p className="mt-2 text-4xl font-bold">{Math.round(data.temperature)}°C</p>
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Stat label="Wilgotność" value={`${Math.round(data.humidity)}%`} />
        <Stat label="Opis" value={data.description} />
      </div>
    </article>
  );
}
