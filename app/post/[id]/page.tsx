import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { authors, categories, comments, posts } from "@/app/data/mock";

const formatDateLong = (value: string) =>
  new Intl.DateTimeFormat("uz-UZ", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date(value));

export default async function PostDetail({
  params,
}: {
  params: { id: string } | Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = posts.find((item) => item.id === id);

  if (!post) {
    notFound();
  }

  const author = authors.find((item) => item.id === post.authorId);
  const category = categories.find((item) => item.id === post.categoryId);

  if (!author || !category) {
    notFound();
  }

  const postComments = comments.filter((comment) => comment.postId === post.id);
  const chipBg = `${category.color}1A`;

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute -top-32 right-0 h-72 w-72 rounded-full bg-[color:var(--brand)]/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 left-10 h-80 w-80 rounded-full bg-[color:var(--accent)]/15 blur-3xl" />

      <main className="mx-auto w-full max-w-4xl px-6 py-12">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-[color:var(--muted)] transition hover:text-[color:var(--foreground)]"
        >
          <span aria-hidden>&larr;</span>
          Bosh sahifaga
        </Link>

        <article className="fade-up mt-6 overflow-hidden rounded-3xl border border-white/70 bg-white/80 shadow-[var(--shadow)] backdrop-blur">
          <div className="relative h-64 w-full">
            <Image
              src={post.cover}
              alt={post.title}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 720px"
              priority
            />
          </div>
          <div className="px-8 py-10">
            <div className="flex flex-wrap items-center gap-3 text-sm text-[color:var(--muted)]">
              <span
                className="rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em]"
                style={{ backgroundColor: chipBg, color: category.color }}
              >
                {category.name}
              </span>
              <span>{formatDateLong(post.publishedAt)}</span>
              <span>•</span>
              <span>{post.readTime}</span>
            </div>
            <h1 className="mt-4 font-display text-4xl leading-tight text-[color:var(--foreground)] sm:text-5xl">
              {post.title}
            </h1>
            <p className="mt-4 text-lg text-[color:var(--muted)]">
              {post.excerpt}
            </p>

            <div className="mt-8 space-y-6 text-[color:var(--foreground)]">
              {post.content.map((paragraph, index) => (
                <p key={`${post.id}-p-${index}`}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/70 bg-white/70 px-3 py-1 text-xs font-medium text-[color:var(--muted)]"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </article>

        <section className="fade-up mt-10 rounded-3xl border border-white/70 bg-white/70 p-6 shadow-[var(--shadow)]">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[color:var(--brand)] text-sm font-semibold text-white">
              {author.initials}
            </div>
            <div>
              <p className="text-lg font-semibold text-[color:var(--foreground)]">
                {author.name}
              </p>
              <p className="text-sm text-[color:var(--muted)]">{author.role}</p>
            </div>
          </div>
          <p className="mt-4 text-sm text-[color:var(--muted)]">{author.bio}</p>
        </section>

        <section className="fade-up mt-10" style={{ animationDelay: "120ms" }}>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-display text-3xl text-[color:var(--foreground)]">
              Izohlar
            </h2>
            <span className="text-sm text-[color:var(--muted)]">
              {postComments.length} ta izoh
            </span>
          </div>

          {postComments.length === 0 ? (
            <div className="mt-6 rounded-3xl border border-dashed border-white/80 bg-white/70 p-8 text-center text-[color:var(--muted)]">
              Hozircha izohlar yo'q.
            </div>
          ) : (
            <div className="mt-6 grid gap-4">
              {postComments.map((comment) => (
                <div
                  key={comment.id}
                  className="rounded-3xl border border-white/70 bg-white/75 p-6 shadow-[var(--shadow)]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-[color:var(--muted)]">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[color:var(--accent)] text-xs font-semibold text-white">
                        {comment.name
                          .split(" ")
                          .map((part) => part[0])
                          .join("")}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[color:var(--foreground)]">
                          {comment.name}
                        </p>
                        <p className="text-xs text-[color:var(--muted)]">
                          {comment.role}
                        </p>
                      </div>
                    </div>
                    <span>{formatDateLong(comment.createdAt)}</span>
                  </div>
                  <p className="mt-4 text-sm text-[color:var(--foreground)]">
                    {comment.message}
                  </p>
                </div>
              ))}
            </div>
          )}

          <div className="mt-8 rounded-3xl border border-dashed border-white/80 bg-white/70 p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[color:var(--muted)]">
              Izoh qoldirish
            </p>
            <textarea
              rows={4}
              placeholder="Izoh yozish uchun avval tizimga kiring"
              className="mt-4 w-full resize-none rounded-2xl border border-white/80 bg-white/80 px-4 py-3 text-sm text-[color:var(--muted)]"
              disabled
            />
            <div className="mt-4 flex items-center justify-between gap-4">
              <p className="text-xs text-[color:var(--muted)]">
                Kirishdan so'ng izoh yuborish faollashadi.
              </p>
              <button
                type="button"
                disabled
                className="rounded-full bg-[color:var(--foreground)] px-5 py-2 text-sm font-semibold text-white opacity-50"
              >
                Izoh yuborish
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

