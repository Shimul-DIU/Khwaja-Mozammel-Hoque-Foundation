"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import PostCard from "@/app/component/shared/PostCard";
import { categories, formatDate, posts } from "@/lib/posts";

export function BlogContent({ category }: { category: string | null }) {
  const sorted = [...posts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
  const filtered = category
    ? sorted.filter((post) => post.category === category)
    : sorted;
  const [featured, ...rest] = filtered;

  return (
    <main className="soft-page-gradient min-h-screen text-[#15251f]">
      <section className="mx-auto site-container px-6 pb-10 pt-20">
        <p className="mb-3 text-sm uppercase tracking-widest text-[#a27e38]">
          Blog
        </p>
        <h1 className="mb-4 text-4xl font-bold md:text-5xl">
          Stories of service and continuing charity
        </h1>
        <p className="max-w-2xl text-[#15251f]/60">
          News, programme updates and stories from the Khwaja Mozammel Hoque
          (R:) Foundation.
        </p>

        <div className="mt-8 flex flex-wrap gap-2">
          <Link
            href="/blog"
            className={`rounded-full border px-4 py-1.5 text-sm transition ${
              !category
                ? "border-[#0d3b2e] bg-[#0d3b2e] text-white"
                : "border-[#15251f]/20 text-[#15251f]/70 hover:border-[#a27e38]"
            }`}
          >
            All
          </Link>
          {categories.map((item) => (
            <Link
              key={item}
              href={`/blog?category=${encodeURIComponent(item)}`}
              className={`rounded-full border px-4 py-1.5 text-sm transition ${
                category === item
                  ? "border-[#0d3b2e] bg-[#0d3b2e] text-white"
                  : "border-[#15251f]/20 text-[#15251f]/70 hover:border-[#a27e38]"
              }`}
            >
              {item}
            </Link>
          ))}
        </div>
      </section>

      {filtered.length === 0 ? (
        <p className="mx-auto site-container px-6 pb-24 text-[#15251f]/50">
          No posts in this category yet.
        </p>
      ) : (
        <>
          <section className="mx-auto site-container px-6 pb-12">
            <Link
              href={`/blog/${featured.slug}`}
              className="group grid overflow-hidden rounded-3xl border border-[#15251f]/10 bg-[#f8f7f2] transition hover:border-[#d8b766]/50 hover:shadow-xl md:grid-cols-2"
            >
              <div className="aspect-[16/10] overflow-hidden md:aspect-auto">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={featured.image}
                  alt={featured.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col justify-center p-8 md:p-10">
                <span className="mb-4 w-fit rounded-full border border-[#a27e38]/40 px-3 py-1 text-xs text-[#a27e38]">
                  Featured · {featured.category}
                </span>
                <h2 className="mb-3 text-2xl font-bold leading-snug md:text-3xl">
                  {featured.title}
                </h2>
                <p className="mb-5 text-[#15251f]/60">{featured.excerpt}</p>
                <div className="flex items-center gap-3 text-sm text-[#15251f]/50">
                  <time>{formatDate(featured.date)}</time>
                  <span>•</span>
                  <span>{featured.readTime} min read</span>
                </div>
              </div>
            </Link>
          </section>

          {rest.length > 0 && (
            <section className="mx-auto site-container grid gap-6 px-6 pb-24 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </section>
          )}
        </>
      )}
    </main>
  );
}

export default function BlogListing() {
  const searchParams = useSearchParams();

  return <BlogContent category={searchParams.get("category")} />;
}
