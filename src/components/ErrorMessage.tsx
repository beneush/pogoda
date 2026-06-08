type ErrorMessageProps = {
  message: string;
};

export function ErrorMessage({ message }: ErrorMessageProps) {
  return (
    <div
      role="alert"
      className="rounded-3xl border border-rose-200 bg-rose-50 px-5 py-4 text-rose-700 shadow-sm"
    >
      <p className="font-semibold">Błąd</p>
      <p className="mt-1 text-sm leading-6">{message}</p>
    </div>
  );
}
