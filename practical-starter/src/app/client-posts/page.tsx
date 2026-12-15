"use client";

import Link from "next/link";
import useSWR from "swr";
import { POSTS_URL, fetcher } from "@/lib/api";
import type { Post } from "@/types/post";
import styles from "@/components/Posts.module.css";

export default function ClientPostsPage() {
  const { data, error, isLoading, mutate } = useSWR<Post[], Error>(
    `${POSTS_URL}?_limit=5`, fetcher<Post[]>, { shouldRetryOnError: false },
  );

  if (isLoading) return <p role="status">목록 불러오는 중...</p>;
  if (error) return (
    <div role="alert">
      <p>글을 불러오지 못했습니다.</p>
      <button type="button" onClick={() => void mutate()}>다시 시도</button>
    </div>
  );

  return (
    <>
      <h1>클라이언트에서 가져온 게시글</h1>
      {!data?.length ? <p>등록된 글이 없습니다.</p> : (
        <ul className={styles.list}>
          {data.map((post) => <li key={post.id}><Link href={`/posts/${post.id}`}>{post.title}</Link></li>)}
        </ul>
      )}
    </>
  );
}
