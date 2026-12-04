// Fills the homepage from the data files. The page loads data/site.js,
// data/projects.js and data/posts.js before this file. To change the
// content, edit those files, not this one.

// Make an element with text. Text goes in as text, not as HTML.
function el(tag, text, attrs = {}) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  for (const [name, value] of Object.entries(attrs)) node.setAttribute(name, value);
  return node;
}
const external = { target: "_blank", rel: "noopener" };

// ─── Contact links and footer year ────────────────────────────────────────
document.getElementById("email-link").href = `mailto:${siteData.email}`;
document.getElementById("resume-link").href = siteData.resumeUrl;
document.getElementById("copyright-year").textContent = siteData.copyrightYear;

// ─── Now ─────────────────────────────────────────────────────────────────
const now = siteData.now;
const nowFields = [
  ["Location", now.location],
  ["Study", now.study],
  ["Role", now.role],
  ["Building", `${now.building} (${now.buildingNote})`],
  ["Reading", now.reading],
];
document
  .getElementById("now-list")
  .append(...nowFields.flatMap(([name, value]) => [el("dt", name), el("dd", value)]));

// ─── My Work ─────────────────────────────────────────────────────────────
document.getElementById("project-list").append(
  ...projectsData.map((p) => {
    const article = el("article");
    article.append(el("h3", p.title));
    if (p.status) article.append(el("p", p.status, { class: "muted" }));
    article.append(el("p", p.desc));

    const items = [];
    if (p.install) items.push(el("code", p.install));
    items.push(el("a", p.demoLabel || "Try the demo", { href: p.demoUrl, ...external }));
    items.push(el("a", "View the code", { href: p.codeUrl, ...external }));
    // Spaces between the items, so that the line can wrap on small screens.
    const links = el("p", "", { class: "links" });
    links.append(...items.flatMap((item) => [item, " "]));
    article.append(links);
    return article;
  }),
);

// ─── Writing (newest first) ──────────────────────────────────────────────
// Dates are read as UTC, so a post never shows a day early in western
// time zones.
const monthYear = (iso) =>
  new Date(iso).toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" });

document.getElementById("post-list").append(
  ...[...postsData]
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((post) => {
      const li = el("li");
      li.append(el("a", post.title, { href: post.url, ...external }), " ");
      li.append(el("time", monthYear(post.date), { datetime: post.date, class: "muted" }));
      return li;
    }),
);
