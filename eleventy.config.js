import { HtmlBasePlugin } from "@11ty/eleventy";

const byDateDesc = (a, b) => b.date - a.date;

export default function (cfg) {
  cfg.addPlugin(HtmlBasePlugin);
  cfg.addFilter("ymd", (d) => new Date(d).toISOString().slice(0, 10));
  cfg.addFilter("where", (items, key, value) => (items || []).filter((i) => i.data[key] === value));
  cfg.addFilter("home", (lang) => (lang === "ko" ? "/" : `/${lang}/`));
  cfg.addCollection("posts", (api) => api.getFilteredByGlob("src/posts/**/*.md").sort(byDateDesc));
  cfg.addCollection("projects", (api) => api.getFilteredByGlob("src/projects/**/*.md").sort(byDateDesc));
  return {
    dir: { input: "src", output: "_site" },
    pathPrefix: process.env.PATH_PREFIX || "/",
  };
}
