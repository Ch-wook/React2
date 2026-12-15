export default async function fetcher<T>(url: string): Promise<T> {
  const response = await fetch(url, { signal: AbortSignal.timeout(8000) });
  if (!response.ok) throw new Error(`요청 실패: ${response.status}`);
  return response.json();
}
