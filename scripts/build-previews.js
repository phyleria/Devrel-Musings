// Crawlers read the first HTML response without running React.
process.env.NODE_ENV = "production";
require("react-scripts/config/env");
const fs = require("fs");
const path = require("path");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const { Helmet } = require("react-helmet");
const { PageHead } = require("../src/PageHead");
const pages = require("../src/pages.json");

const build = path.resolve(process.env.BUILD_PATH || "build");
const template = fs.readFileSync(path.join(build, "index.html"), "utf8");

for (const [pathname, page] of Object.entries(pages)) {
  fs.accessSync(path.join(build, page.image));
  if (page.shareImage) fs.accessSync(path.join(build, page.shareImage));
  renderToStaticMarkup(React.createElement(PageHead, { pathname }));
  const { title, link, meta } = Helmet.renderStatic();
  const html = template.replace("</head>", () => `${title}${link}${meta}</head>`);
  for (const route of [pathname, ...(page.aliases || [])]) {
    const file = path.join(build, route === "/" ? "index.html" : route + ".html");
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, html);
  }
}
