/* ==========================================================================
   SKILL TREE — INTERACTIVE JAVASCRIPT
   Handles: Mobile navigation, Light/Dark theme toggle, Live search & filters,
            Dynamic guide reader, LocalStorage bookmarks, FAQ accordion,
            Form validation, Newsletter signup, and Toast notifications.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initMobileNav();
  initNewsletter();
  initFeaturedGames();
  initGamesLibrary();
  initGuideReader();
  initAccordion();
  initSubmitForm();
});

/* ---------- Toast Notification Helper ---------- */
function showToast(message) {
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.className = "toast";
    toast.setAttribute("role", "status");
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 3200);
}

/* ---------- Light / Dark Theme Toggle (Red/White/Black) ---------- */
function initThemeToggle() {
  const btn = document.getElementById("themeToggle");
  const saved = localStorage.getItem("skilltree_theme") || "light";
  document.documentElement.setAttribute("data-theme", saved);

  if (btn) {
    btn.textContent = saved === "dark" ? "Light Mode" : "Dark Mode";
    btn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("skilltree_theme", next);
      btn.textContent = next === "dark" ? "Light Mode" : "Dark Mode";
      showToast(`Switched to ${next === "dark" ? "Dark" : "Light"} theme`);
    });
  }
}

/* ---------- Mobile Navigation Menu ---------- */
function initMobileNav() {
  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("navLinks");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
}

/* ---------- Build a Reusable Game Card ---------- */
function createGameCard(game) {
  const bookmarks = getBookmarks();
  const isSaved = bookmarks.includes(game.id);
  const diffClass = game.difficulty === "Hard" ? "badge-red" : "badge-gold";

  return `
    <article class="game-card">
      <a href="guide.html?game=${encodeURIComponent(game.id)}">
        <img src="${game.image}" alt="${game.title} guide banner" loading="lazy">
      </a>
      <div class="game-card-body">
        <div class="game-meta">
          <span class="badge ${diffClass}">${game.genre}</span>
          <span class="difficulty">${game.difficulty}</span>
        </div>
        <h3>${game.title}</h3>
        <p>${game.summary}</p>
        <div class="game-card-footer">
          <span style="font-size:0.82rem; color: var(--ink-muted);">${isSaved ? "★ Bookmarked" : game.platform}</span>
          <a class="card-link" href="guide.html?game=${encodeURIComponent(game.id)}">Read Guide →</a>
        </div>
      </div>
    </article>
  `;
}

/* ---------- Bookmark Helpers (localStorage) ---------- */
function getBookmarks() {
  try {
    return JSON.parse(localStorage.getItem("skilltree_bookmarks") || "[]");
  } catch {
    return [];
  }
}

function toggleBookmark(gameId) {
  const list = getBookmarks();
  const idx = list.indexOf(gameId);
  let added = false;
  if (idx === -1) {
    list.push(gameId);
    added = true;
  } else {
    list.splice(idx, 1);
  }
  localStorage.setItem("skilltree_bookmarks", JSON.stringify(list));
  return added;
}

/* ---------- Home Page Featured Grid & Hero Search ---------- */
function initFeaturedGames() {
  const container = document.getElementById("featuredGrid");
  if (container && typeof GAMES_DATA !== "undefined") {
    container.innerHTML = GAMES_DATA.slice(0, 3).map(createGameCard).join("");
  }

  const heroForm = document.getElementById("heroSearchForm");
  if (heroForm) {
    heroForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = document.getElementById("heroSearchInput");
      const query = (input.value || "").trim();
      window.location.href = query
        ? `games.html?q=${encodeURIComponent(query)}`
        : "games.html";
    });
  }
}

/* ---------- Games Library Page (Live Search + Genre Filter) ---------- */
function initGamesLibrary() {
  const grid = document.getElementById("gamesGrid");
  if (!grid || typeof GAMES_DATA === "undefined") return;

  const searchInput = document.getElementById("librarySearch");
  const pills = document.querySelectorAll(".filter-pills .pill");
  const countLabel = document.getElementById("resultCount");
  let activeGenre = "All";

  // Pre-fill query from URL if redirected from Home search
  const params = new URLSearchParams(window.location.search);
  const initialQuery = params.get("q") || "";
  if (searchInput && initialQuery) {
    searchInput.value = initialQuery;
  }

  function render() {
    const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
    const bookmarks = getBookmarks();

    const filtered = GAMES_DATA.filter((g) => {
      const matchesGenre =
        activeGenre === "All" ||
        (activeGenre === "Bookmarked" ? bookmarks.includes(g.id) : g.genre === activeGenre);
      const matchesQuery =
        !query ||
        g.title.toLowerCase().includes(query) ||
        g.genre.toLowerCase().includes(query) ||
        g.summary.toLowerCase().includes(query);
      return matchesGenre && matchesQuery;
    });

    if (countLabel) {
      countLabel.textContent = `Showing ${filtered.length} guide${filtered.length === 1 ? "" : "s"}`;
    }

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="feature-card" style="grid-column: 1 / -1; text-align:center;">
          <h3>No matching guides found</h3>
          <p>Try a different keyword or request this game on the Submit Guide page.</p>
        </div>
      `;
    } else {
      grid.innerHTML = filtered.map(createGameCard).join("");
    }
  }

  pills.forEach((pill) => {
    pill.addEventListener("click", () => {
      pills.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      activeGenre = pill.dataset.genre;
      render();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", render);
  }

  render();
}

/* ---------- Dynamic Guide Reader Page ---------- */
function initGuideReader() {
  const titleEl = document.getElementById("guideTitle");
  if (!titleEl || typeof GAMES_DATA === "undefined") return;

  const params = new URLSearchParams(window.location.search);
  const gameId = params.get("game") || "tekken8";
  const game = GAMES_DATA.find((g) => g.id === gameId) || GAMES_DATA[0];

  // Populate main header & metadata
  document.title = `${game.title} Guide — Skill Tree`;
  titleEl.textContent = game.title;
  document.getElementById("guideGenre").textContent = game.genre;
  document.getElementById("guideDifficulty").textContent = `Difficulty: ${game.difficulty}`;
  document.getElementById("guideBanner").src = game.image;
  document.getElementById("guideBanner").alt = `${game.title} banner`;
  document.getElementById("guideOverview").textContent = game.overview;

  // Quick Facts Sidebar
  const factsEl = document.getElementById("quickFacts");
  if (factsEl) {
    factsEl.innerHTML = Object.entries(game.quickFacts)
      .map(([key, val]) => `<div><span>${key.replace(/([A-Z])/g, " $1")}</span><strong>${val}</strong></div>`)
      .join("");
  }

  // Other Guides Switcher in Sidebar
  const otherList = document.getElementById("otherGuidesList");
  if (otherList) {
    otherList.innerHTML = GAMES_DATA.map((g) => `
      <li><a href="guide.html?game=${encodeURIComponent(g.id)}" class="${g.id === game.id ? "active" : ""}">${g.title}</a></li>
    `).join("");
  }

  // Controls Table
  const controlsBody = document.getElementById("controlsTableBody");
  if (controlsBody) {
    controlsBody.innerHTML = game.controls
      .map((row) => `<tr><td><strong>${row.action}</strong></td><td><code>${row.input}</code></td></tr>`)
      .join("");
  }

  // Pro Tips List
  const tipsList = document.getElementById("proTipsList");
  if (tipsList) {
    tipsList.innerHTML = game.tips.map((tip) => `<li>${tip}</li>`).join("");
  }

  // Bookmark button
  const bmBtn = document.getElementById("bookmarkBtn");
  if (bmBtn) {
    const updateLabel = () => {
      const saved = getBookmarks().includes(game.id);
      bmBtn.textContent = saved ? "★ Bookmarked" : "☆ Bookmark Guide";
    };
    updateLabel();
    bmBtn.addEventListener("click", () => {
      const added = toggleBookmark(game.id);
      updateLabel();
      showToast(added ? `${game.title} added to bookmarks!` : `${game.title} removed from bookmarks.`);
    });
  }

  // Interactive Tabs
  const tabBtns = document.querySelectorAll(".tab-btn");
  const tabPanels = document.querySelectorAll(".tab-panel");
  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabBtns.forEach((b) => b.classList.remove("active"));
      tabPanels.forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      const target = document.getElementById(btn.dataset.tab);
      if (target) target.classList.add("active");
    });
  });
}

/* ---------- Newsletter Signup (Home Page) ---------- */
function initNewsletter() {
  const form = document.getElementById("newsletterForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const emailInput = document.getElementById("newsletterEmail");
    const email = (emailInput.value || "").trim();
    if (!email || !email.includes("@") || !email.includes(".")) {
      showToast("Please enter a valid email address.");
      return;
    }
    form.reset();
    showToast("Subscribed! Weekly Skill Tree tips are on the way.");
  });
}

/* ---------- FAQ Accordion (About Page) ---------- */
function initAccordion() {
  const items = document.querySelectorAll(".accordion-item");
  items.forEach((item) => {
    const btn = item.querySelector(".accordion-trigger");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const isOpen = item.classList.toggle("open");
      const icon = btn.querySelector("span");
      if (icon) icon.textContent = isOpen ? "−" : "+";
    });
  });
}

/* ---------- Submit Guide / Request Form with Validation ---------- */
function initSubmitForm() {
  const form = document.getElementById("guideSubmitForm");
  if (!form) return;

  const recentBox = document.getElementById("recentSubmissions");

  function renderSubmissions() {
    if (!recentBox) return;
    const saved = JSON.parse(localStorage.getItem("skilltree_submissions") || "[]");
    if (saved.length === 0) {
      recentBox.innerHTML = `<p style="color:var(--ink-muted); font-size:0.9rem;">No drafts submitted in this browser yet.</p>`;
      return;
    }
    recentBox.innerHTML = saved
      .map(
        (s) => `
      <div class="tip-box" style="margin-bottom:0.75rem;">
        <strong>${s.gameTitle}</strong> <span class="badge badge-cyan">${s.genre}</span>
        <p style="font-size:0.86rem; color:var(--ink-muted); margin-top:0.25rem;">By ${s.author} — ${s.guideTitle}</p>
      </div>`
      )
      .join("");
  }

  renderSubmissions();

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;

    const fields = [
      { id: "authorName", err: "errAuthor", msg: "Please enter your name (at least 2 characters).", test: (v) => v.length >= 2 },
      { id: "authorEmail", err: "errEmail", msg: "Please enter a valid email address.", test: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) },
      { id: "gameTitle", err: "errGame", msg: "Please enter the game name.", test: (v) => v.length >= 2 },
      { id: "guideHeadline", err: "errHeadline", msg: "Add a short title for your guide.", test: (v) => v.length >= 5 },
      { id: "guideBody", err: "errBody", msg: "Please write at least 25 characters of guide tips.", test: (v) => v.length >= 25 }
    ];

    fields.forEach((f) => {
      const val = document.getElementById(f.id).value.trim();
      const errEl = document.getElementById(f.err);
      if (!f.test(val)) {
        errEl.textContent = f.msg;
        valid = false;
      } else {
        errEl.textContent = "";
      }
    });

    if (!valid) {
      showToast("Please fix the highlighted fields first.");
      return;
    }

    const entry = {
      author: document.getElementById("authorName").value.trim(),
      gameTitle: document.getElementById("gameTitle").value.trim(),
      genre: document.getElementById("gameGenre").value,
      guideTitle: document.getElementById("guideHeadline").value.trim()
    };

    const existing = JSON.parse(localStorage.getItem("skilltree_submissions") || "[]");
    existing.unshift(entry);
    localStorage.setItem("skilltree_submissions", JSON.stringify(existing.slice(0, 5)));

    form.reset();
    renderSubmissions();
    showToast(`Draft saved! Thanks for submitting a ${entry.gameTitle} guide.`);
  });
}
