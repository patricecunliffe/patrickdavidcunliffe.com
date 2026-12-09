/* ==========================================================================
   Latest writing
   The articles come from articles.json, which updates itself every day
   from your Medium and Substack feeds. You don't need to edit anything here.
   ========================================================================== */

const grid = document.querySelector(".latest-article-grid");
const buttons = document.querySelectorAll(".writing-feed-controls button");

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

let articles = { medium: [], substack: [] };

function showFeed(key) {
  const cards = (articles[key] || []).map((article) => {
    const card = el("a", "latest-article-card");
    card.href = article.href;
    card.target = "_blank";
    card.rel = "noreferrer";

    const copy = el("div", "latest-article-copy");
    copy.append(el("h3", "", article.title), el("p", "", article.description));

    card.append(copy);
    if (article.image) {
      const image = el("img", "latest-article-image");
      image.src = article.image;
      image.alt = "";
      image.loading = "lazy";
      image.decoding = "async";
      card.append(image);
    }
    return card;
  });

  grid.replaceChildren(...cards);

  // Replay the little fade-in each time the feed changes
  grid.classList.remove("feed-swap");
  void grid.offsetWidth;
  grid.classList.add("feed-swap");

  buttons.forEach((button) => {
    const active = button.dataset.feed === key;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

buttons.forEach((button) => {
  button.addEventListener("click", () => showFeed(button.dataset.feed));
});

fetch("articles.json", { cache: "no-cache" })
  .then((response) => response.json())
  .then((data) => {
    articles = data;
    showFeed("medium");
  })
  .catch(() => showFeed("medium"));
