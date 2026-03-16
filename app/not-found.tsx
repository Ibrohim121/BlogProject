import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center px-6">
      <div className="w-full max-w-lg rounded-3xl border border-white/70 bg-white/80 p-10 text-center shadow-[var(--shadow)]">
        <h1 className="font-display text-4xl text-[color:var(--foreground)] sm:text-5xl">
          404 - Maqola topilmadi
        </h1>
        <p className="mt-3 text-sm text-[color:var(--muted)]">
          Siz qidirayotgan maqola mavjud emas yoki o'chirilgan bo'lishi mumkin.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex rounded-full bg-[color:var(--foreground)] px-5 py-2 text-sm font-semibold text-white"
        >
          Bosh sahifaga qaytish
        </Link>
      </div>
    </div>
  );
}

