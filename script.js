/* ==========================================================================
   Latest writing
   The articles come from articles.json, which updates itself from your
   Medium feed every few hours. You don't need to edit anything here.
   ========================================================================== */

const grid = document.querySelector(".latest-article-grid");

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function showArticles(articles) {
  const cards = articles.map((article) => {
    const card = el("a", "latest-article-card");
    card.href = article.href;
    card.target = "_blank";
    card.rel = "noreferrer";
    card.dataset.goatcounterClick = "article-" + article.href.split("/").pop();
    card.dataset.goatcounterTitle = "Article: " + article.title;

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

  // Let the visitor stats count taps on these cards too
  if (window.goatcounter && window.goatcounter.bind_events) window.goatcounter.bind_events();
}

fetch("articles.json", { cache: "no-cache" })
  .then((response) => response.json())
  .then((data) => showArticles(data.medium || []))
  .catch(() => {});
