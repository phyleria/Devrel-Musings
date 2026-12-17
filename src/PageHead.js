// Shared by React Router and the Node production build.
const React = require("react");
const { Helmet } = require("react-helmet");
const pages = require("./pages.json");

const routes = new Map();
for (const [path, page] of Object.entries(pages)) {
  for (const route of [path, ...(page.aliases || [])]) {
    routes.set(route.toLowerCase(), path);
  }
}

function PageHead({ pathname }) {
  const path = routes.get(pathname.replace(/\/$/, "").toLowerCase()) || "/";
  const page = pages[path];
  const origin = process.env.REACT_APP_SITE_URL || "https://phylis-atieno.vercel.app";
  const url = new URL(path, origin).href;
  const image = new URL(page.image, origin).href;
  const title = path === "/" ? page.title : page.title + " | Phylis Atieno";

  return React.createElement(Helmet, {
    title,
    link: [{ rel: "canonical", href: url }],
    meta: [
      ...(page.article ? [] : [
        { name: "description", content: page.description },
        { property: "og:description", content: page.description },
        { name: "twitter:description", content: page.description },
      ]),
      { name: "author", content: "Phylis Atieno" },
      { property: "og:site_name", content: "Phylis Atieno" },
      { property: "og:type", content: page.article ? "article" : "website" },
      { property: "og:url", content: url },
      { property: "og:title", content: title },
      { property: "og:image", content: image },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:image", content: image },
    ],
  });
}

module.exports = { PageHead };
