const langOf = (data) => data.page.inputPath.split("/")[3];

export default {
  layout: "project.njk",
  eleventyComputed: {
    lang: langOf,
    permalink: (data) => `${langOf(data) === "ko" ? "" : "/" + langOf(data)}/projects/${data.page.fileSlug}/`,
  },
};
