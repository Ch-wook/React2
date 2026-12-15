import Image from "next/image";
import { Nanum_Pen_Script } from "next/font/google";
import nextLogo from "../../../public/next.svg";
import styles from "./page.module.css";

const pen = Nanum_Pen_Script({ weight: "400", subsets: ["latin"] });

export default function StylingPage() {
  return (
    <section className="stack">
      <h1>스타일과 이미지, 글꼴</h1>
      <p className="text-lg font-semibold">이 문장에는 Tailwind 클래스를 적용했습니다.</p>
      <div className={styles.card}>
        <h2>CSS Module</h2>
        <p>이 상자의 여백과 테두리는 page.module.css에 작성했습니다.</p>
        <p className={`${pen.className} ${styles.handwriting}`}>Next.js 글꼴 적용 연습</p>
      </div>
      <div className={styles.images}>
        <figure>
          <Image src={nextLogo} alt="정적 import로 불러온 Next.js 로고" className={styles.logo} />
          <figcaption>정적 import: 파일에서 크기 읽기</figcaption>
        </figure>
        <figure>
          <Image src="/next.svg" alt="public 경로로 불러온 Next.js 로고" width={394} height={80} className={styles.logo} />
          <figcaption>public 경로: width와 height 지정</figcaption>
        </figure>
      </div>
      <p className="muted">로고는 SVG입니다. 사진 파일의 크기·포맷 최적화와 blur 예제는 14주차 노트에 정리했습니다.</p>
    </section>
  );
}
