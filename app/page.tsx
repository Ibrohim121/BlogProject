"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

import { authors, categories, posts } from "@/app/data/mock";
import { PostCard, PostCardSkeleton } from "@/app/components/post-card";

const authorById = new Map(authors.map((author) => [author.id, author]));
const categoryById = new Map(
  categories.map((category) => [category.id, category])
);
const categoryOptions = [{ id: "all", name: "Barchasi" }, ...categories];
const sortedPosts = [...posts].sort(
  (a, b) =>
    new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
);

export default function Home() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timeout = setTimeout(() => setIsLoading(false), 700);
    return () => clearTimeout(timeout);
  }, []);

  const filteredPosts = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    return sortedPosts.filter((post) => {
      const matchesCategory =
        activeCategory === "all" || post.categoryId === activeCategory;
      const matchesQuery =
        normalized.length === 0 ||
        post.title.toLowerCase().includes(normalized) ||
        post.excerpt.toLowerCase().includes(normalized) ||
        post.tags.some((tag) => tag.toLowerCase().includes(normalized));

      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, query]);

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute -top-32 right-0 h-72 w-72 rounded-full bg-[color:var(--brand)]/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 left-10 h-80 w-80 rounded-full bg-[color:var(--accent)]/15 blur-3xl" />
      <div className="pointer-events-none absolute left-1/2 top-40 h-64 w-64 -translate-x-1/2 rounded-full bg-amber-200/20 blur-[120px]" />

      <header className="relative">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 pb-12 pt-16">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="rounded-full border border-white/70 bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-[color:var(--muted)]">
              Atlas Blog
            </span>
            <div className="flex items-center gap-6 text-sm text-[color:var(--muted)]">
              <span>{posts.length} ta post</span>
              <span>{authors.length} ta muallif</span>
              <span>{categories.length} ta kategoriya</span>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="space-y-6 fade-up">
              <h1 className="font-display text-4xl leading-tight text-[color:var(--foreground)] sm:text-5xl">
                Oxirgi hikoyalar, yangi g'oyalar va ilhom beruvchi
                tajribalar.
              </h1>
              <p className="max-w-xl text-lg text-[color:var(--muted)]">
                Bizning blog platformamizda texnologiya, sayohat va shahar
                madaniyati haqidagi postlarni tez toping, o'qing va baham
                ko'ring.
              </p>
              <div className="flex flex-wrap gap-3 text-sm text-[color:var(--muted)]">
                {categoryOptions.slice(1).map((category) => (
                  <span
                    key={category.id}
                    className="rounded-full border border-white/70 bg-white/60 px-4 py-2"
                  >
                    {category.name}
                  </span>
                ))}
              </div>
            </div>

            <div
              className="fade-up flex flex-col gap-4 rounded-3xl border border-white/70 bg-white/70 p-6 shadow-[var(--shadow)] backdrop-blur"
              style={{ animationDelay: "120ms" }}
            >
              <div>
                <label
                  htmlFor="post-search"
                  className="text-xs font-semibold uppercase tracking-[0.3em] text-[color:var(--muted)]"
                >
                  Qidiruv
                </label>
                <input
                  id="post-search"
                  type="search"
                  placeholder="Post sarlavhasi yoki tag"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  className="mt-3 w-full rounded-2xl border border-transparent bg-white/80 px-4 py-3 text-sm text-[color:var(--foreground)] shadow-inner outline-none transition focus:border-[color:var(--brand)]"
                />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[color:var(--muted)]">
                  Kategoriya bo'yicha
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {categoryOptions.map((category) => {
                    const isActive = category.id === activeCategory;
                    return (
                      <button
                        key={category.id}
                        type="button"
                        onClick={() => setActiveCategory(category.id)}
                        className={`rounded-full px-4 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--brand)] ${
                          isActive
                            ? "bg-[color:var(--foreground)] text-white"
                            : "bg-white/70 text-[color:var(--muted)] hover:bg-white"
                        }`}
                        aria-pressed={isActive}
                      >
                        {category.name}
                      </button>
                    );
                  })}
                </div>
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-[color:var(--surface)] px-4 py-3 text-sm text-[color:var(--muted)]">
                <span>Natijalar</span>
                <span className="font-semibold text-[color:var(--foreground)]">
                  {filteredPosts.length} ta post
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="relative pb-20">
        <div className="mx-auto w-full max-w-6xl px-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-display text-3xl text-[color:var(--foreground)]">
              Oxirgi postlar
            </h2>
            <Link
              href="/"
              className="rounded-full border border-white/70 bg-white/70 px-4 py-2 text-sm text-[color:var(--muted)] shadow-sm transition hover:text-[color:var(--foreground)]"
            >
              Barcha postlar
            </Link>
          </div>

          {isLoading ? (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <PostCardSkeleton key={`loading-${index}`} />
              ))}
            </div>
          ) : filteredPosts.length === 0 ? (
            <div className="mt-12 rounded-3xl border border-dashed border-white/80 bg-white/70 p-10 text-center text-[color:var(--muted)]">
              <p className="text-lg font-semibold text-[color:var(--foreground)]">
                Hech narsa topilmadi
              </p>
              <p className="mt-2">
                Qidiruv so'zini o'zgartiring yoki boshqa kategoriyani tanlang.
              </p>
            </div>
          ) : (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredPosts.map((post, index) => {
                const author = authorById.get(post.authorId);
                const category = categoryById.get(post.categoryId);

                if (!author || !category) return null;

                return (
                  <PostCard
                    key={post.id}
                    post={post}
                    author={author}
                    category={category}
                    index={index}
                  />
                );
              })}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

