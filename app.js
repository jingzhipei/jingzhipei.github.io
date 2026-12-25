(() => {
  const postsElement = document.querySelector("#posts");
  const filtersElement = document.querySelector("#filters");
  const searchElement = document.querySelector("#search");
  const emptyElement = document.querySelector("#empty-state");
  const dialog = document.querySelector("#post-dialog");
  const categories = ["全部", ...new Set(window.blogPosts.map((post) => post.category))];
  let activeCategory = "全部";

  const formatDate = (value) => new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric"
  }).format(new Date(`${value}T00:00:00`));

  categories.forEach((category) => {
    const button = document.createElement("button");
    button.className = `filter-chip${category === activeCategory ? " selected" : ""}`;
    button.type = "button";
    button.textContent = category;
    button.setAttribute("aria-pressed", category === activeCategory);
    button.addEventListener("click", () => {
      activeCategory = category;
      filtersElement.querySelectorAll("button").forEach((chip) => {
        const selected = chip.textContent === activeCategory;
        chip.classList.toggle("selected", selected);
        chip.setAttribute("aria-pressed", selected);
      });
      renderPosts();
    });
    filtersElement.append(button);
  });

  function renderPosts() {
    const query = searchElement.value.trim().toLocaleLowerCase();
    const visiblePosts = window.blogPosts.filter((post) => {
      const matchesCategory = activeCategory === "全部" || post.category === activeCategory;
      const matchesQuery = `${post.title} ${post.excerpt} ${post.category}`.toLocaleLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });

    postsElement.replaceChildren();
    visiblePosts.forEach((post, index) => {
      const card = document.createElement("article");
      card.className = "post-card";
      card.style.setProperty("--card-order", index);

      const button = document.createElement("button");
      button.className = `post-art ${post.tone}`;
      button.type = "button";
      button.setAttribute("aria-label", `阅读：${post.title}`);
      button.innerHTML = '<span class="art-orbit" aria-hidden="true"></span><span class="art-number" aria-hidden="true">✳</span><span class="art-word" aria-hidden="true">little<br>moments</span>';
      button.addEventListener("click", () => openPost(post));

      const meta = document.createElement("div");
      meta.className = "post-meta";
      const category = document.createElement("span");
      category.className = "post-category";
      category.textContent = post.category;
      const date = document.createElement("time");
      date.dateTime = post.date;
      date.textContent = formatDate(post.date);
      meta.append(category, date);

      const title = document.createElement("h3");
      const titleButton = document.createElement("button");
      titleButton.className = "post-title";
      titleButton.type = "button";
      titleButton.textContent = post.title;
      titleButton.addEventListener("click", () => openPost(post));
      title.append(titleButton);

      const excerpt = document.createElement("p");
      excerpt.className = "post-excerpt";
      excerpt.textContent = post.excerpt;

      const footer = document.createElement("div");
      footer.className = "post-footer";
      const readTime = document.createElement("span");
      readTime.textContent = `阅读约 ${post.readTime}`;
      const arrow = document.createElement("span");
      arrow.className = "post-arrow";
      arrow.setAttribute("aria-hidden", "true");
      arrow.textContent = "↗";
      footer.append(readTime, arrow);

      card.append(button, meta, title, excerpt, footer);
      postsElement.append(card);
    });
    emptyElement.hidden = visiblePosts.length > 0;
  }

  function openPost(post) {
    document.querySelector("#dialog-meta").textContent =
      `${post.category}  ·  ${formatDate(post.date)}  ·  阅读约 ${post.readTime}`;
    document.querySelector("#dialog-title").textContent = post.title;
    const body = document.querySelector("#dialog-body");
    body.replaceChildren(...post.body.map((text) => {
      const paragraph = document.createElement("p");
      paragraph.textContent = text;
      return paragraph;
    }));
    dialog.showModal();
  }

  searchElement.addEventListener("input", renderPosts);
  document.querySelector(".theme-toggle").addEventListener("click", () => {
    const dark = document.documentElement.classList.toggle("dark");
    localStorage.setItem("shiguang-theme", dark ? "dark" : "light");
  });
  if (localStorage.getItem("shiguang-theme") === "dark") {
    document.documentElement.classList.add("dark");
  }
  document.addEventListener("keydown", (event) => {
    if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
      event.preventDefault();
      searchElement.focus();
    }
  });
  document.querySelector("#year").textContent = new Date().getFullYear();
  renderPosts();
})();
