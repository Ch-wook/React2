"use client";

import { use } from "react";
import Link from "next/link";
import type { Post } from "@/types/post";
import styles from "./Posts.module.css";

export default function Posts({ posts }: { posts: Promise<Post[]> }) {
  const allPosts = use(posts);
  if (!allPosts.length) return <p>등록된 글이 없습니다.</p>;

  return (
    <ul className={styles.list}>
      {allPosts.map((post) => (
        <li key={post.id}><Link href={`/posts/${post.id}`}>{post.title}</Link></li>
      ))}
    </ul>
  );
}
