module.exports = {
  layout: "layouts/page.njk",
  tags: ["extraPages"],
  showInMenu: true,
  menuOrder: 50,
  eleventyComputed: {
    permalink: (data) => {
      const raw = (data.slug || (data.page && data.page.fileSlug) || "page").toString().trim().toLowerCase();
      const slug = raw.replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "page";
      return `/${slug}.html`;
    }
  }
};
