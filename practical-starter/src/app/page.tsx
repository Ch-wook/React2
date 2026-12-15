import Link from "next/link";
import Counter from "@/components/Counter";

export default function Home() {
  return (
    <>
      <h1>Next.js 실기 연습</h1>
      <p>게시글 목록에서 제목을 누르면 상세 내용을 볼 수 있습니다.</p>
      <p><Link href="/posts">게시글 목록 보기</Link></p>
      <Counter />
    </>
  );
}
