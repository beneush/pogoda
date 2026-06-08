export function Loader() {
  return (
    <div className="flex min-h-[160px] items-center justify-center rounded-[2rem] border border-white/70 bg-white/80 shadow-sm">
      <div className="flex flex-col items-center gap-3 text-slate-600">
        <div
          aria-hidden="true"
          className="h-12 w-12 animate-spin rounded-full border-4 border-sky-200 border-t-sky-600"
        />
        <p className="text-sm font-medium">Ładowanie pogody...</p>
      </div>
    </div>
  );
}
