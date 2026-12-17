export default function Loading() {
  return (
    <div
      className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-12 space-y-8"
      aria-busy="true"
      aria-label="Memuat laporan analisis"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-4">
          <div className="h-12 w-3/4 rounded-md bg-muted animate-pulse" />
          <div className="h-5 w-full rounded-md bg-muted animate-pulse" />
          <div className="h-5 w-2/3 rounded-md bg-muted animate-pulse" />
        </div>
        <div className="lg:col-span-5 h-44 rounded-md bg-muted animate-pulse" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="h-72 rounded-md bg-muted animate-pulse" />
        <div className="h-72 rounded-md bg-muted animate-pulse" />
      </div>
    </div>
  );
}
