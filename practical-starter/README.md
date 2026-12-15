# Next.js 실기 기본 틀

12~14주차의 데이터 조회·Suspense·SWR·스타일 수업을 보고 준비한 연습용 틀이다. 실제 문제는 아직 없으므로, 제출 전 문제에서 지정한 경로와 데이터 형태에 맞춰 바꾼다.

## 실행

이 폴더만 따로 복사해서 실행할 수 있다. Node.js 20.9 이상이 필요하다.

```powershell
cd practical-starter
npm.cmd ci
npm.cmd run dev
```

브라우저에서 `http://localhost:3000`으로 접속한다. 폴더 안에서 터미널을 열었다면 `cd`는 생략한다.

```powershell
npm.cmd run lint
npm.cmd run build
npm.cmd run start
```

Next.js 16.5.1, React 19.2.8, TypeScript, SWR 2.5.1을 사용한다. 데이터는 JSONPlaceholder의 샘플 게시글이라 조회할 때 인터넷이 필요하다.

## 들어 있는 화면

| 경로 | 연습 내용 |
| --- | --- |
| `/` | 공통 메뉴, Link, useState 카운터 |
| `/posts` | 서버 fetch → Promise 전달 → use와 Suspense로 목록 표시 |
| `/posts/1` | 동적 라우팅, await params, 서버에서 상세 조회 |
| `/client-posts` | SWR의 로딩·오류·빈 결과 처리 |

글이 없으면 not-found 화면, 조회가 실패하면 error 화면을 표시한다. 목록의 CSS Module과 전체 화면의 globals.css를 나눴다.

## 문제를 받으면 바꿀 곳

| 요구사항 | 수정할 파일 |
| --- | --- |
| API 주소 | `src/lib/api.ts`의 `POSTS_URL` |
| id·제목·내용 등의 데이터 필드 | `src/types/post.ts`, 목록과 상세 화면 |
| 목록 조회 개수·쿼리, 상세 조회 방식 | `src/lib/posts.ts`, `src/app/client-posts/page.tsx` |
| 페이지 주소 | `src/app` 아래 폴더 이름, 메뉴와 목록의 Link |
| 공통 제목·메뉴 | `src/app/layout.tsx` |
| 클릭 이벤트·상태 | `src/components/Counter.tsx` |
| 목록 UI | `src/components/Posts.tsx` |
| 글 상세 UI | `src/app/posts/[id]/page.tsx` |
| CSS | `src/app/globals.css`, `src/components/Posts.module.css` |

현재 상세 id는 JSONPlaceholder에 맞춰 양의 정수 문자열만 받는다. 문제가 slug나 다른 id 형식을 쓰면 `getPost()`의 검사도 바꾼다.

서버 조회 문제는 `/posts`를, SWR 문제는 `/client-posts`를 출발점으로 쓰면 된다. 필요한 쪽만 남기고 폴더와 Link를 함께 정리한다. DB·로그인·등록/수정/삭제는 아직 넣지 않았다.

`api.ts`는 클라이언트에서도 사용하므로 비밀 API 키를 넣으면 안 된다. 인증 정보가 필요한 조회는 `server-only`가 있는 `posts.ts` 쪽에서 처리한다.
