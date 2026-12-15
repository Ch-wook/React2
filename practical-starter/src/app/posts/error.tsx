"use client";

export default function PostsError({ retry }: { retry: () => void }) {
  return (
    <div role="alert">
      <p>글을 불러오지 못했습니다.</p>
      <button type="button" onClick={retry}>다시 시도</button>
    </div>
  );
}
