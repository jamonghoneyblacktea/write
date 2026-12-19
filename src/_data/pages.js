import site from "./site.json" with { type: "json" };

// 언어 × 카테고리 조합 (카테고리 목록 페이지 생성용)
export default {
  categories: site.langs.flatMap((lang) => site.categories.map((category) => ({ lang, category }))),
};
