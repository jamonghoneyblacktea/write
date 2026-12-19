const langOf = (data) => data.page.inputPath.split("/")[3];

export default {
  layout: "post.njk",
  eleventyComputed: {
    lang: langOf,
    permalink: (data) => `${langOf(data) === "ko" ? "" : "/" + langOf(data)}/posts/${data.page.fileSlug}/`,
  },
};
