import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import PostCard from "@/app/component/shared/PostCard";
import { formatDate, posts } from "@/lib/posts";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: `${post.title} — KMRF`,
    description: post.excerpt,
    openGraph: { title: post.title, description: post.excerpt, images: [post.image] },
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  const related = posts
    .filter((p) => p.slug !== post.slug && p.category === post.category)
    .slice(0, 3);

  return (
    <main className="soft-page-gradient min-h-screen text-[#15251f]">
      <article className="mx-auto max-w-3xl px-6 pb-16 pt-20">
        <Link href="/blog" className="text-sm text-[#a27e38] hover:underline">
          ← Back to blog
        </Link>

        <div className="mt-8 flex items-center gap-3 text-xs text-[#15251f]/50">
          <span className="rounded-full border border-[#a27e38]/40 px-3 py-1 text-[#a27e38]">
            {post.category}
          </span>
          <time>{formatDate(post.date)}</time>
          <span>•</span>
          <span>{post.readTime} min read</span>
        </div>

        <h1 className="mb-8 mt-4 text-3xl font-bold leading-tight md:text-5xl">
          {post.title}
        </h1>

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={post.image}
          alt={post.title}
          className="mb-10 w-full rounded-2xl object-cover"
        />

        <div className="space-y-6 text-lg leading-relaxed text-[#15251f]/80">
          {post.content.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      </article>

      {related.length > 0 && (
        <section className="mx-auto site-container px-6 pb-24">
          <h2 className="mb-6 text-xl font-semibold">More in {post.category}</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}