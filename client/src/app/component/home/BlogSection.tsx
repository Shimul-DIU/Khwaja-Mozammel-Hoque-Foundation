import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PostCard from "@/app/component/shared/PostCard";
import { posts } from "@/lib/posts";

const latestPosts = [...posts]
  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  .slice(0, 3);

export default function HomeBlogSection() {
  return (
    <section className="soft-page-gradient py-16 md:py-20">
      <div className="mx-auto site-container px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-[#a27e38]">
              Blog &amp; News
            </p>
            <h2 className="text-3xl font-bold text-[#15251f] sm:text-4xl">
              আমাদের সর্বশেষ সংবাদ
            </h2>
          </div>
          <Link
            href="/blog"
            className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#0d3b2e] transition hover:gap-3"
          >
            সকল ব্লগ দেখুন
            <ArrowRight size={17} />
          </Link>
        </div>

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {latestPosts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
