import { Suspense } from "react";
import Posts from "@/components/Posts";
import { getPosts } from "@/lib/posts";

export default function PostsPage() {
  const posts = getPosts();

  return (
    <>
      <h1>게시글 목록</h1>
      <Suspense fallback={<p role="status">목록 불러오는 중...</p>}>
        <Posts posts={posts} />
      </Suspense>
    </>
  );
}
