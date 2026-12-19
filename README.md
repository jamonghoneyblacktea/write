# 블로그

Eleventy로 만든 정적 블로그. `main`에 푸시하면 GitHub Pages로 자동 배포됩니다.

## 구조
- 카테고리는 두 개: `work`(일, 정식 글), `diary`(일기, 주간 회고)
- 언어는 세 개: `ko`(기본), `en`, `ja`. 번역본은 같은 파일 이름으로 언어 폴더에 둡니다.
- 프로젝트는 `src/projects/`에 두고, 글의 `project`에 프로젝트 파일 이름을 적으면 서로 연결됩니다.

## 글 올리기
`src/posts/ko/2026-12-19-글-주소.md`

    ---
    title: 글 제목
    category: diary        # work 또는 diary
    summary: 목록에 보이는 한 줄 요약 (선택)
    project: 프로젝트-주소  # 선택
    ---

    본문 (마크다운)

번역본은 `src/posts/en/2026-12-19-글-주소.md`처럼 같은 이름으로 만듭니다.

## 프로젝트 올리기
`src/projects/ko/2026-01-01-프로젝트-주소.md`

    ---
    title: 프로젝트 이름
    period: 2026.01 – 2026.12
    role: 맡은 역할
    summary: 한 줄 설명
    ---

    개요 (마크다운)

## 로컬에서 보기
    npm install
    npm start
