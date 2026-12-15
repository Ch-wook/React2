import "server-only";
import { POSTS_URL, fetcher } from "@/lib/api";
import type { Post } from "@/types/post";

export function getPosts(): Promise<Post[]> {
  return fetcher<Post[]>(`${POSTS_URL}?_limit=5`);
}

export async function getPost(id: string): Promise<Post | null> {
  if (!/^[1-9]\d*$/.test(id)) return null;
  const response = await fetch(`${POSTS_URL}/${id}`, {
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`요청 실패: ${response.status}`);
  return response.json();
}
