const markdownIt = require("markdown-it");
const yaml = require("js-yaml");

module.exports = function (eleventyConfig) {
  eleventyConfig.addDataExtension("yml,yaml", (contents) => yaml.load(contents));
  const md = markdownIt({ html: true, breaks: false, linkify: false });

  eleventyConfig.addFilter("markdown", (value) => md.render(value || ""));
  eleventyConfig.addFilter("markdownInline", (value) => md.renderInline(value || ""));
  eleventyConfig.addFilter("refs", (html) =>
    String(html || "").replace(/\(([^)]*\d[^)]*)\)/g, '<span class="refs">($1)</span>')
  );
  eleventyConfig.addFilter("tel", (value) => {
    const digits = String(value || "").replace(/\D/g, "");
    if (digits.length === 10) return "+1" + digits;
    if (!digits) return "";
    return digits.startsWith("+") ? digits : "+" + digits;
  });
  eleventyConfig.addFilter("js", (value) => JSON.stringify(value == null ? "" : value));
  eleventyConfig.addFilter("groupChurches", (list) => {
    const groups = [];
    let number = 0;
    for (const church of list || []) {
      number += 1;
      const region = church.region || "";
      const item = { ...church, number };
      const last = groups[groups.length - 1];
      if (!last || last.region !== region) groups.push({ region, start: number, items: [item] });
      else last.items.push(item);
    }
    return groups;
  });
  eleventyConfig.addFilter("menuWithPages", (menu, extraPages) => {
    const items = Array.isArray(menu) ? menu.map((item) => ({ ...item })) : [];
    const seen = new Set(items.map((item) => item.url));
    const extras = (extraPages || [])
      .filter((page) => page.data && page.data.showInMenu !== false)
      .slice()
      .sort((a, b) => (a.data.menuOrder || 50) - (b.data.menuOrder || 50));
    for (const page of extras) {
      if (!page.url || seen.has(page.url)) continue;
      items.push({
        label: page.data.menuLabel || page.data.title || "Page",
        url: page.url,
        highlight: false
      });
      seen.add(page.url);
    }
    return items;
  });

  eleventyConfig.addPassthroughCopy({ "src/css": "css" });
  eleventyConfig.addPassthroughCopy({ "src/js": "js" });
  eleventyConfig.addPassthroughCopy({ "src/images": "images" });
  eleventyConfig.addPassthroughCopy({ "src/favicon.svg": "favicon.svg" });
  eleventyConfig.addPassthroughCopy({ "src/robots.txt": "robots.txt" });

  return {
    dir: {
      input: "src",
      includes: "_includes",
      data: "_data",
      output: "_site"
    },
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk",
    templateFormats: ["njk", "md", "html"]
  };
};
