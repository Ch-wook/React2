"use client";

export default function PostsError({ retry }: { retry: () => void }) {
  return (
    <section className="stack" role="alert">
      <h1>글을 불러오지 못했습니다.</h1>
      <p>네트워크 연결을 확인한 뒤 다시 시도해 주세요.</p>
      <button type="button" className="primary-button" onClick={retry}>다시 불러오기</button>
    </section>
  );
}
