"use client";

import { use } from "react";
import type { Post } from "@/types/post";

export default function Posts({ posts }: { posts: Promise<Post[]> }) {
  const allPosts = use(posts);

  if (!allPosts.length) return <p>등록된 글이 없습니다.</p>;

  return (
    <ol className="post-list">
      {allPosts.map((post) => <li key={post.id}>{post.title}</li>)}
    </ol>
  );
}
