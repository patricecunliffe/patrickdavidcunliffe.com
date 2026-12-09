/* ==========================================================================
   Latest writing
   To add an article, copy one { ... } block, paste it at the top of the
   list and change the title, description, link and image. Five per list
   looks best.

   For the image, use the article's cover picture: open the article, right-click
   the cover image, choose "Copy Image Address" and paste it in.
   ========================================================================== */

const articles = {
  medium: [
    {
      title: "How I Use Notion as Shared Memory for ChatGPT and Claude",
      description: "Four databases keep my context when I switch tools, including Grok Bot, so I’m not starting from scratch.",
      href: "https://medium.com/@patrickdavidcunliffe/how-i-use-notion-as-shared-memory-for-chatgpt-and-claude-20f1fd42c8b7",
      image: "https://cdn-images-1.medium.com/max/480/1*wYdxkfoymhGv0gf6zhNPKw@2x.jpeg",
    },
    {
      title: "I tracked my habits and screen time for a month. It didn’t change my life",
      description: "YouTube promised a transformation. I got a few honest insights, and a clear reason to write more often.",
      href: "https://medium.com/@patrickdavidcunliffe/i-tracked-my-habits-and-screen-time-for-a-month-it-didnt-change-my-life-d968092a2887",
      image: "https://cdn-images-1.medium.com/max/480/1*75PyuAv3j6VsAAX6BideZA.png",
    },
    {
      title: "How I use Apple Notes to replace my physical notebook",
      description: "My simple setup for handwritten tasks, meeting notes and reminders.",
      href: "https://medium.com/@patrickdavidcunliffe/how-i-use-apple-notes-to-replace-my-physical-notebook-db9717559dfb",
      image: "https://cdn-images-1.medium.com/max/480/0*-rze3y90J7bgN76B",
    },
    {
      title: "One complication makes me want to wear my Apple Watch again",
      description: "Weathergraph earns a place on a wrist I usually keep minimal.",
      href: "https://medium.com/@patrickdavidcunliffe/one-complication-makes-me-want-to-wear-my-apple-watch-again-e253af54b2f8",
      image: "https://cdn-images-1.medium.com/max/480/0*M_gMiAPolWi5SvES",
    },
    {
      title: "Three iPhone Duo shortcuts I use every day",
      description: "A distraction-free reading mode, a way back home and one fix for accidental pocket calls.",
      href: "https://medium.com/@patrickdavidcunliffe/three-iphone-duo-shortcuts-i-use-every-day-a74d0373ef10",
      image: "https://cdn-images-1.medium.com/max/480/0*1AFzMQgZgg0cBRQh",
    },
  ],

  substack: [
    {
      title: "How I Use Apple Notes as My Daily Journal",
      description: "A five-minute morning automation turned my worst habit into my best one.",
      href: "https://patrickdavidcunliffe.substack.com/p/how-i-use-apple-notes-as-my-daily",
      image: "https://substackcdn.com/image/fetch/w_480,h_360,c_fill,f_jpg,q_auto:good,g_auto/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fd93dea5f-79b2-489a-9349-2f6ad222cbc9_1400x788.png",
    },
    {
      title: "Two shortcuts that make my iPhone Duo a better reading device",
      description: "A distraction-free reading mode and an easy way back to my everyday setup.",
      href: "https://patrickdavidcunliffe.substack.com/p/two-shortcuts-that-make-my-iphone",
      image: "https://substackcdn.com/image/fetch/w_480,h_360,c_fill,f_jpg,q_auto:good,g_auto/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F5c1acc00-7049-4e41-bec3-ee243e062d9e_1400x788.png",
    },
    {
      title: "Stop Using Complicated Apple Watch Faces. Use Widgets Instead.",
      description: "The simpler setup keeps my watch useful without turning it into another distraction.",
      href: "https://patrickdavidcunliffe.substack.com/p/stop-using-complicated-apple-watch",
      image: "https://substackcdn.com/image/fetch/w_480,h_360,c_fill,f_jpg,q_auto:good,g_auto/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fb1e94e40-5bf5-4de6-84dd-faed66bdb561_1400x933.png",
    },
    {
      title: "I Replaced the Today View in Apple Reminders With Smart Lists",
      description: "A setup that tells you what to do first, not just what to do",
      href: "https://patrickdavidcunliffe.substack.com/p/i-replaced-the-today-view-in-apple",
      image: "https://substackcdn.com/image/fetch/w_480,h_360,c_fill,f_jpg,q_auto:good,g_auto/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Ff15d4eac-af5d-4ab0-8b49-39684ce837d0_1400x788.png",
    },
    {
      title: "The iPad Mini Has Completely Replaced My Kindle",
      description: "And I honestly didn’t see it coming",
      href: "https://patrickdavidcunliffe.substack.com/p/the-ipad-mini-has-completely-replaced",
      image: "https://substackcdn.com/image/fetch/w_480,h_360,c_fill,f_jpg,q_auto:good,g_auto/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F3bf31fc0-a054-4b8a-a183-ad6ed8668812_1400x2100.jpeg",
    },
  ],
};

/* ---------- You shouldn't need to change anything below here ---------- */

const grid = document.querySelector(".latest-article-grid");
const buttons = document.querySelectorAll(".writing-feed-controls button");

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function showFeed(key) {
  const cards = articles[key].map((article) => {
    const card = el("a", "latest-article-card");
    card.href = article.href;
    card.target = "_blank";
    card.rel = "noreferrer";

    const copy = el("div", "latest-article-copy");
    copy.append(el("h3", "", article.title), el("p", "", article.description));

    const image = el("img", "latest-article-image");
    image.src = article.image;
    image.alt = "";
    image.loading = "lazy";
    image.decoding = "async";

    card.append(copy, image);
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

showFeed("medium");
