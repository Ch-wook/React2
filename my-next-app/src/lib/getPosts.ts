import "server-only";
import type { Post } from "@/types/post";

export default function getPosts(): Promise<Post[]> {
  return fetch("https://jsonplaceholder.typicode.com/posts?_limit=10", {
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  }).then((response) => {
    if (!response.ok) throw new Error(`게시글 조회 실패: ${response.status}`);
    return response.json();
  });
}
