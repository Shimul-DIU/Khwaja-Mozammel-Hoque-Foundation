import Link from "next/link";
import { Post, formatDate } from "@/lib/posts";

export default function PostCard({ post }: { post: Post }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition hover:-translate-y-1 hover:border-[#C9A24B]/50">
      <Link href={`/blog/${post.slug}`} className="block">
        <div className="aspect-[16/10] overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={post.image}
            alt={post.title}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </div>
        <div className="p-5">
          <div className="mb-3 flex items-center gap-3 text-xs text-[#C9A24B]">
            <span className="rounded-full border border-[#C9A24B]/40 px-3 py-1">
              {post.category}
            </span>
            <span className="text-white/50">{post.readTime} min read</span>
          </div>
          <h3 className="mb-2 text-lg font-semibold leading-snug text-[#F3EDE4]">
            {post.title}
          </h3>
          <p className="mb-4 line-clamp-3 text-sm text-white/60">{post.excerpt}</p>
          <time className="text-xs text-white/40">{formatDate(post.date)}</time>
        </div>
      </Link>
    </article>
  );
}