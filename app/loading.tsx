import { PostCardSkeleton } from "@/app/components/post-card";

export default function Loading() {
  return (
    <div className="min-h-screen px-6 py-16">
      <div className="mx-auto w-full max-w-6xl animate-pulse">
        <div className="h-6 w-32 rounded-full bg-white/70" />
        <div className="mt-6 h-10 w-2/3 rounded-full bg-white/70" />
        <div className="mt-4 h-6 w-1/2 rounded-full bg-white/70" />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <PostCardSkeleton key={`skeleton-${index}`} />
          ))}
        </div>
      </div>
    </div>
  );
}

