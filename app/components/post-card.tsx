import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";

import type { Author, Category, Post } from "@/app/data/mock";

const formatDate = (value: string) =>
  new Intl.DateTimeFormat("uz-UZ", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(value));

export function PostCard({
  post,
  author,
  category,
  index = 0,
}: {
  post: Post;
  author: Author;
  category: Category;
  index?: number;
}) {
  const chipBg = `${category.color}1A`;

  return (
    <article
      className="group stagger-item flex h-full flex-col overflow-hidden rounded-3xl border border-white/60 bg-white/75 shadow-[var(--shadow)] backdrop-blur transition hover:-translate-y-1"
      style={{ "--delay": `${index * 90}ms` } as CSSProperties}
    >
      <Link href={`/post/${post.id}`} className="block">
        <div className="relative h-48 w-full overflow-hidden">
          <Image
            src={post.cover}
            alt={post.title}
            fill
            className="object-cover transition duration-500 group-hover:scale-[1.04]"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
      </Link>
      <div className="flex flex-1 flex-col gap-4 p-6">
        <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--muted)]">
          <span
            className="rounded-full px-3 py-1 text-[11px]"
            style={{ backgroundColor: chipBg, color: category.color }}
          >
            {category.name}
          </span>
          <span>{formatDate(post.publishedAt)}</span>
        </div>
        <div className="space-y-3">
          <h3 className="font-display text-2xl leading-tight text-[color:var(--foreground)]">
            <Link href={`/post/${post.id}`} className="transition hover:text-[color:var(--brand)]">
              {post.title}
            </Link>
          </h3>
          <p className="text-sm leading-6 text-[color:var(--muted)]">{post.excerpt}</p>
        </div>
        <div className="mt-auto flex items-center justify-between text-sm text-[color:var(--muted)]">
          <span>{author.name}</span>
          <span>{post.readTime}</span>
        </div>
      </div>
    </article>
  );
}

export function PostCardSkeleton() {
  return (
    <div className="flex h-full animate-pulse flex-col overflow-hidden rounded-3xl border border-white/60 bg-white/60 shadow-[var(--shadow)]">
      <div className="h-48 w-full bg-gradient-to-r from-[#f8efe4] via-[#fdf7f0] to-[#f8efe4]" />
      <div className="flex flex-1 flex-col gap-4 p-6">
        <div className="flex items-center justify-between">
          <div className="h-6 w-28 rounded-full bg-amber-100/80" />
          <div className="h-4 w-20 rounded-full bg-stone-200/80" />
        </div>
        <div className="space-y-3">
          <div className="h-6 w-3/4 rounded-full bg-stone-200/80" />
          <div className="h-4 w-full rounded-full bg-stone-200/70" />
          <div className="h-4 w-5/6 rounded-full bg-stone-200/70" />
        </div>
        <div className="mt-auto flex items-center justify-between">
          <div className="h-4 w-28 rounded-full bg-stone-200/70" />
          <div className="h-4 w-16 rounded-full bg-stone-200/70" />
        </div>
      </div>
    </div>
  );
}

