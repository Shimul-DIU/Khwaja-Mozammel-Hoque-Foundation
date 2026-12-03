import Link from "next/link";
import { Post, formatDate } from "@/lib/posts";

export default function PostCard({ post }: { post: Post }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-[#15251f]/10 bg-[#f8f7f2] transition hover:-translate-y-1 hover:border-[#d8b766]/50 hover:shadow-xl">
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
          <div className="mb-3 flex items-center gap-3 text-xs text-[#a27e38]">
            <span className="rounded-full border border-[#a27e38]/40 px-3 py-1">
              {post.category}
            </span>
            <span className="text-[#15251f]/50">{post.readTime} min read</span>
          </div>
          <h3 className="mb-2 text-lg font-semibold leading-snug text-[#15251f]">
            {post.title}
          </h3>
          <p className="mb-4 line-clamp-3 text-sm text-[#15251f]/60">{post.excerpt}</p>
          <time className="text-xs text-[#15251f]/50">{formatDate(post.date)}</time>
        </div>
      </Link>
    </article>
  );
}