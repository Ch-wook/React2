"use client";

import useSWR from "swr";
import fetcher from "@/lib/fetcher";

type Photo = { id: number; title: string };

export default function Photos() {
  const { data, error, isLoading, isValidating, mutate } = useSWR<Photo[], Error>(
    "https://jsonplaceholder.typicode.com/photos?_limit=10",
    fetcher<Photo[]>,
    { shouldRetryOnError: false },
  );

  if (isLoading) return <p role="status">사진 제목 불러오는 중...</p>;

  return (
    <div className="stack">
      {error && <p role="alert">사진 제목을 불러오지 못했습니다. 다시 시도해 주세요.</p>}
      {!error && !data?.length && <p>등록된 사진이 없습니다.</p>}
      {data && data.length > 0 && (
        <ol className="post-list">
          {data.map((photo) => <li key={photo.id}>{photo.title}</li>)}
        </ol>
      )}
      <button
        type="button"
        className="primary-button"
        onClick={() => void mutate()}
        disabled={isValidating}
      >
        {isValidating ? "불러오는 중..." : "다시 불러오기"}
      </button>
    </div>
  );
}
