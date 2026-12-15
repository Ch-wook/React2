import Photos from "@/components/Photos";

export default function PhotosPage() {
  return (
    <section className="stack">
      <h1>SWR로 가져온 사진 제목</h1>
      <p>브라우저에서 사진 제목 10개를 조회합니다. 로딩·오류·빈 목록을 나눠 처리합니다.</p>
      <Photos />
    </section>
  );
}
