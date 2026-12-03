
/* THE DAILY DROP — PRELOADED EDITORIAL CONTENT */

(() => {
  const dropItems = [
    {
      category: "watch",
      tag: "NEW ON NETFLIX",
      date: "DECEMBER 3",
      title: "Pride and Prejudice",
      description: "Jane Austen's beloved story gets a new six-part screen adaptation. A perfect excuse for a cozy night in.",
      image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=900",
      source: "See what's streaming",
      url: "https://www.boston.com/culture/streaming/2026/12/01/new-movies-tv-streaming-december-2026/"
    },
    {
      category: "watch",
      tag: "NEW ON HULU",
      date: "DECEMBER 3",
      title: "The Dog Stars",
      description: "A new movie arriving on Hulu today. Put it on your watchlist for your next movie night.",
      image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=900",
      source: "See streaming details",
      url: "https://www.tomsguide.com/entertainment/streaming/missed-it-in-theaters-heres-every-movie-finally-arriving-on-streaming-in-december-2026"
    },
    {
      category: "watch",
      tag: "COMING DECEMBER 4",
      date: "DECEMBER 4",
      title: "Selling Sunset · Season 10",
      description: "The real estate drama returns to Netflix. Add it to your weekend binge list.",
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900",
      source: "See December streaming guide",
      url: "https://www.tvinsider.com/1304375/"
    },
    {
      category: "read",
      tag: "THE SPACE EDIT",
      date: "DECEMBER 1",
      title: "Holiday decorating, but make it personal",
      description: "Velvet bows, warm neutrals, and unexpected color. Designers share the holiday decorating trends to try this year.",
      image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=900",
      source: "Read the story",
      url: "https://www.marthastewart.com/holiday-decorating-trends-2026-12277858"
    },
    {
      category: "read",
      tag: "THE STYLE FILE",
      date: "DECEMBER 2",
      title: "The fashion launches to know about",
      description: "New collaborations, winter accessories, and holiday-season pieces making the fashion rounds this month.",
      image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900",
      source: "Read the fashion edit",
      url: "https://www.elle.com/fashion/a74578401/best-fashion-launches-december-2026/"
    },
    {
      category: "local",
      tag: "COLUMBIA · DECEMBER 4",
      date: "FRIDAY",
      title: "Brew Lights at Riverbanks Zoo",
      description: "Make a night of the holiday lights at Riverbanks Zoo. A festive outing to put on the calendar.",
      image: "https://images.unsplash.com/photo-1512389142860-9c449e58a543?w=900",
      source: "See Columbia event listings",
      url: "https://www.sodacitizen.com/home/what-to-do-in-columbia-sc-december-2026"
    },
    {
      category: "local",
      tag: "COLUMBIA · DECEMBER 5",
      date: "SATURDAY",
      title: "Carolina Carillon Holiday Parade",
      description: "A Columbia holiday tradition. Head downtown for the 74th annual parade and make a morning of it.",
      image: "https://images.unsplash.com/photo-1543589077-47d81606c1bf?w=900",
      source: "See parade and event details",
      url: "https://www.sodacitizen.com/home/what-to-do-in-columbia-sc-december-2026"
    },
    {
      category: "local",
      tag: "COLUMBIA · DECEMBER 5",
      date: "SATURDAY",
      title: "Holiday shopping at the artisan market",
      description: "Browse local makers and find something a little different at the Meeting Street Artisan Market Holiday Edition in West Columbia.",
      image: "https://images.unsplash.com/photo-1512909006721-3d6018887383?w=900",
      source: "See this weekend's events",
      url: "https://www.sodacitizen.com/home/what-to-do-in-columbia-sc-december-2026"
    },
    {
      category: "week",
      tag: "COMING UP · DECEMBER 4",
      date: "FRIDAY",
      title: "John Mulaney at Township Auditorium",
      description: "A comedy night in Columbia. A fun option if you're making Friday night plans.",
      image: "https://images.unsplash.com/photo-1503095396549-807759245b35?w=900",
      source: "See local event details",
      url: "https://www.sodacitizen.com/home/what-to-do-in-columbia-sc-december-2026"
    },
    {
      category: "week",
      tag: "COMING UP · DECEMBER 5",
      date: "SATURDAY",
      title: "Pentatonix at Colonial Life Arena",
      description: "A holiday concert in Columbia. Add it to your list of things to do this weekend.",
      image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=900",
      source: "See local event details",
      url: "https://www.sodacitizen.com/home/what-to-do-in-columbia-sc-december-2026"
    },
    {
      category: "week",
      tag: "COMING UP · DECEMBER 4–6",
      date: "THIS WEEKEND",
      title: "Columbia Classical Ballet's Nutcracker",
      description: "A classic holiday outing at the Koger Center. A lovely way to get into the Christmas spirit.",
      image: "https://images.unsplash.com/photo-1503095396549-807759245b35?w=900",
      source: "See local event details",
      url: "https://www.sodacitizen.com/home/what-to-do-in-columbia-sc-december-2026"
    }
  ];

  const grid = document.getElementById("drop-grid");
  if (!grid) return;

  const count = document.getElementById("drop-count");
  const buttons = document.querySelectorAll(".drop-filter");

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[character]);
  }

  function renderDrop(filter = "all") {
    const visibleItems = dropItems.filter(item => {
      if (filter === "all") return true;
      if (filter === "week") return item.category === "week";
      return item.category === filter;
    });

    grid.innerHTML = visibleItems.map(item => `
      <article class="drop-card">
        <div class="drop-card-image">
          <img
            src="${escapeHTML(item.image)}"
            alt="${escapeHTML(item.title)}"
            loading="lazy"
            onerror="this.style.display='none'"
          >
          <span class="drop-card-tag">${escapeHTML(item.tag)}</span>
        </div>
        <div class="drop-card-content">
          <div class="drop-card-meta">${escapeHTML(item.date)}</div>
          <h3>${escapeHTML(item.title)}</h3>
          <p>${escapeHTML(item.description)}</p>
          <a
            class="drop-card-link"
            href="${escapeHTML(item.url)}"
            target="_blank"
            rel="noopener noreferrer"
          >${escapeHTML(item.source)} ↗</a>
        </div>
      </article>
    `).join("");

    if (count) {
      count.textContent = `${visibleItems.length} PICKS`;
    }
  }

  buttons.forEach(button => {
    button.addEventListener("click", () => {
      buttons.forEach(item => item.classList.remove("active"));
      button.classList.add("active");
      renderDrop(button.dataset.filter);
    });
  });

  renderDrop();

  const dateElement = document.getElementById("drop-date");
  if (dateElement) {
    dateElement.textContent = "THURSDAY, DECEMBER 3, 2026";
  }
})();
