export default function Loading() {
  return (
    <div className="min-h-screen px-6 py-12">
      <div className="mx-auto w-full max-w-4xl animate-pulse">
        <div className="h-4 w-28 rounded-full bg-white/70" />
        <div className="mt-6 h-64 w-full rounded-3xl bg-white/70" />
        <div className="mt-8 h-10 w-3/4 rounded-full bg-white/70" />
        <div className="mt-4 h-6 w-2/3 rounded-full bg-white/70" />
        <div className="mt-8 space-y-3">
          <div className="h-4 w-full rounded-full bg-white/70" />
          <div className="h-4 w-full rounded-full bg-white/70" />
          <div className="h-4 w-5/6 rounded-full bg-white/70" />
        </div>
        <div className="mt-10 h-24 w-full rounded-3xl bg-white/70" />
      </div>
    </div>
  );
}

