// 문제에서 지정한 공개 API 주소로 바꾼다.
export const POSTS_URL = "https://jsonplaceholder.typicode.com/posts";

export async function fetcher<T>(url: string): Promise<T> {
  const response = await fetch(url, {
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`요청 실패: ${response.status}`);
  return response.json();
}
