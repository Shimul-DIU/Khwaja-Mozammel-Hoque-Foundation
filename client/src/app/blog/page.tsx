import { Suspense } from "react";
import type { Metadata } from "next";
import BlogListing, { BlogContent } from "./BlogListing";

export const metadata: Metadata = {
  title: "Blog — KMRF",
  description:
    "News, stories and updates from the Khwaja Mozammel Hoque (R:) Foundation.",
};

export default function BlogPage() {
  return (
    <Suspense fallback={<BlogContent category={null} />}>
      <BlogListing />
    </Suspense>
  );
}