import { Suspense } from "react";
import Posts from "@/components/Posts";
import getPosts from "@/lib/getPosts";

export default function PostsPage() {
  // 서버에서 조회를 시작하고, 기다리지 않은 Promise를 전달한다.
  const posts = getPosts();

  return (
    <section className="stack">
      <h1>서버에서 가져온 게시글</h1>
      <p>JSONPlaceholder의 글 10개입니다. 목록이 준비되는 동안 로딩 문구가 표시됩니다.</p>
      <Suspense fallback={<p role="status">글 불러오는 중...</p>}>
        <Posts posts={posts} />
      </Suspense>
    </section>
  );
}
