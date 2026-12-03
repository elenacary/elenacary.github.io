
/* THE EVERYDAY EDIT
   Add your API keys below to activate live feeds.
*/

const API_KEYS = {
  tmdb: "PASTE_TMDB_READ_ACCESS_TOKEN_HERE",
  gnews: "PASTE_GNEWS_API_KEY_HERE",
  ticketmaster: "PASTE_TICKETMASTER_API_KEY_HERE"
};

const TMDB = "https://api.themoviedb.org/3";
const TMDB_IMAGE = "https://image.tmdb.org/t/p/w500";

let savedItems = JSON.parse(localStorage.getItem("everydayEditSaved") || "[]");
let liveItems = {watch: [], read: [], events: []};

const content = {
  move: [
    {title:"The 30-minute outdoor reset",tag:"run",category:"RUN",desc:"An easy interval session for a little fresh air and a clearer head.",image:"https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&w=900&q=85",link:"https://www.youtube.com/results?search_query=30+minute+outdoor+interval+run"},
    {title:"A full-body strength day",tag:"strength",category:"STRENGTH",desc:"A balanced strength session to build into your week.",image:"https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=900&q=85",link:"https://www.youtube.com/results?search_query=30+minute+full+body+strength+workout"},
    {title:"A quick at-home pilates flow",tag:"at-home",category:"AT HOME",desc:"A low-equipment movement break for any day.",image:"https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=900&q=85",link:"https://www.youtube.com/results?search_query=20+minute+at+home+pilates"},
    {title:"Find a class near you",tag:"classes",category:"CLASSES",desc:"Try something new: cycling, strength, yoga or a dance class.",image:"https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=900&q=85",link:"https://classpass.com/"}
  ],
  daily: [
    {title:"The dinner reservation edit",tag:"date-night",category:"DATE NIGHT",desc:"A look that feels pulled together without trying too hard.",image:"https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=85",link:"https://www.pinterest.com/search/pins/?q=date%20night%20outfit"},
    {title:"A girls' night in",tag:"girls-night",category:"GIRLS' NIGHT",desc:"A little hosting inspiration: snacks, a playlist and a cozy setup.",image:"https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=85",link:"https://www.pinterest.com/search/pins/?q=girls%20night%20in"},
    {title:"The slow Saturday uniform",tag:"weekend",category:"WEEKEND",desc:"Easy layers and comfortable pieces for a day out and about.",image:"https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=85",link:"https://www.pinterest.com/search/pins/?q=weekend%20casual%20outfit"},
    {title:"A cozy night at home",tag:"cozy",category:"COZY",desc:"Soft textures, a good movie and absolutely no rush.",image:"https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=900&q=85",link:"https://www.pinterest.com/search/pins/?q=cozy%20night%20in"}
  ],
  recipes: [
    {title:"A bright, crunchy lunch bowl",tag:"healthy",category:"FRESH & FEEL-GOOD",desc:"A flexible bowl with greens, grains, crunch and a really good dressing.",image:"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85",link:"https://www.google.com/search?q=healthy+grain+bowl+recipe"},
    {title:"Cozy tomato pasta",tag:"comfort",category:"COZY COMFORT",desc:"A comforting weeknight dinner that feels a little special.",image:"https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=85",link:"https://www.google.com/search?q=creamy+tomato+pasta+recipe"},
    {title:"Something sweet for the weekend",tag:"sweet",category:"SWEET THINGS",desc:"A fun baking project for when you want a little treat.",image:"https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=900&q=85",link:"https://www.google.com/search?q=easy+weekend+dessert+recipe"},
    {title:"The 20-minute dinner plan",tag:"quick",category:"QUICK & EASY",desc:"A simple dinner idea for the nights when you need dinner, fast.",image:"https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85",link:"https://www.google.com/search?q=20+minute+healthy+dinner+recipes"}
  ],
  spaces: [
    {title:"A collected living room",tag:"living",category:"LIVING ROOM",desc:"Mix art, vintage finds, warm wood and pieces that tell a story.",image:"https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=85",link:"https://www.pinterest.com/search/pins/?q=eclectic%20living%20room"},
    {title:"A bedroom with personality",tag:"bedroom",category:"BEDROOM",desc:"Layered bedding, interesting lamps and color that feels personal.",image:"https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=900&q=85",link:"https://www.pinterest.com/search/pins/?q=eclectic%20bedroom"},
    {title:"A kitchen worth lingering in",tag:"kitchen",category:"KITCHEN",desc:"Open shelves, useful objects and a little color.",image:"https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85",link:"https://www.pinterest.com/search/pins/?q=colorful%20kitchen"},
    {title:"The details make the room",tag:"details",category:"THE DETAILS",desc:"Art, lamps, flowers, ceramics and the finishing touches.",image:"https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=900&q=85",link:"https://www.pinterest.com/search/pins/?q=eclectic%20home%20decor"}
  ],
  holiday: [
    {title:"A colorful holiday table",tag:"HOSTING",category:"HOLIDAY HOSTING",desc:"Mix candles, flowers, vintage glassware and unexpected color.",image:"https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=900&q=85",link:"https://www.pinterest.com/search/pins/?q=colorful%20christmas%20table"},
    {title:"The festive outfit formula",tag:"STYLE",category:"HOLIDAY STYLE",desc:"A little sparkle, a great coat and shoes you can actually enjoy.",image:"https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=85",link:"https://www.pinterest.com/search/pins/?q=holiday%20party%20outfit"},
    {title:"A weekend of holiday baking",tag:"BAKING",category:"SEASONAL RECIPES",desc:"Make something sweet, put on a playlist and share the extras.",image:"https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=900&q=85",link:"https://www.google.com/search?q=holiday+cookie+recipes"}
  ]
};

// PAGE NAVIGATION
function showPage(pageId) {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.toggle("active", page.id === pageId);
  });

  document.getElementById("mainNav").classList.remove("open");
  window.scrollTo({top:0,behavior:"smooth"});

  if (pageId === "saved") renderSaved();
  if (pageId === "daily-drop") loadDailyDrop();
}

document.addEventListener("click", event => {
  const pageButton = event.target.closest("[data-page]");
  if (pageButton) {
    event.preventDefault();
    showPage(pageButton.dataset.page);
  }
});

// DISPLAY COLLECTION CARDS
function cardHTML(item, group) {
  const key = item.id || item.title;
  const saved = savedItems.some(entry => entry.key === key);

  return `
    <article class="content-card">
      <button class="save-button ${saved ? "saved" : ""}"
        data-save-key="${key}" data-save-group="${group}">${saved ? "♥" : "♡"}</button>
      <img src="${item.image}" alt="${item.title}" loading="lazy">
      <div class="content-card-body">
        <p class="eyebrow">${item.category}</p>
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
        <a class="card-link" href="${item.link}" target="_blank" rel="noopener">EXPLORE ↗</a>
      </div>
    </article>`;
}

function renderCollection(group, filter="all") {
  const grid = document.getElementById(group + "Grid");
  if (!grid) return;

  const filtered = content[group].filter(item =>
    filter === "all" || item.tag === filter
  );

  grid.innerHTML = filtered.map(item => cardHTML(item,group)).join("");
}

function renderAllCollections() {
  ["move","daily","recipes","spaces","holiday"].forEach(group => {
    renderCollection(group);
  });
}

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    const group = button.dataset.group;

    document.querySelectorAll(`.filter[data-group="${group}"]`)
      .forEach(item => item.classList.remove("active"));

    button.classList.add("active");
    renderCollection(group,button.dataset.filter);
  });
});

// SAVED ITEMS
function saveItem(item,group) {
  const key = item.id || item.title;
  const index = savedItems.findIndex(entry => entry.key === key);

  if (index >= 0) {
    savedItems.splice(index,1);
  } else {
    savedItems.push({key,group,item});
  }

  localStorage.setItem("everydayEditSaved",JSON.stringify(savedItems));
  updateSavedCount();
  renderAllCollections();
  renderSaved();
}

document.addEventListener("click", event => {
  const button = event.target.closest("[data-save-key]");
  if (!button) return;

  const group = button.dataset.saveGroup;
  const key = button.dataset.saveKey;
  let item;

  if (group === "live") {
    item = [...liveItems.watch,...liveItems.read,...liveItems.events]
      .find(entry => String(entry.id || entry.title) === key);
  } else {
    item = (content[group] || []).find(entry =>
      String(entry.id || entry.title) === key
    );
  }

  if (item) saveItem(item,group);
});

function updateSavedCount() {
  document.getElementById("savedCount").textContent = savedItems.length;
}

function renderSaved() {
  const grid = document.getElementById("savedGrid");
  const empty = document.getElementById("emptySaved");

  grid.innerHTML = savedItems.map(entry =>
    cardHTML(entry.item,entry.group)
  ).join("");

  empty.style.display = savedItems.length ? "none" : "block";
}

// DAILY DROP HELPERS
function hasKey(name) {
  return API_KEYS[name] &&
    !API_KEYS[name].startsWith("PASTE_") &&
    API_KEYS[name].length > 8;
}

async function fetchJSON(url,options={}) {
  const response = await fetch(url,options);
  if (!response.ok) throw new Error("API request failed: " + response.status);
  return response.json();
}

function dateText(value) {
  if (!value) return "Date to be announced";
  return new Date(value).toLocaleDateString("en-US",{
    month:"short",day:"numeric"
  });
}

function addDays(date,days) {
  const result = new Date(date);
  result.setDate(result.getDate()+days);
  return result;
}

// WATCH: TMDB TRENDING MOVIES AND SHOWS
async function loadWatch() {
  const grid = document.getElementById("watchGrid");

  if (!hasKey("tmdb")) {
    grid.innerHTML = '<p class="loading-note">Add your TMDB Read Access Token in script.js to load trending movies and shows.</p>';
    return;
  }

  try {
    const options = {
      headers: {
        accept:"application/json",
        Authorization:"Bearer " + API_KEYS.tmdb
      }
    };

    const [movies,shows] = await Promise.all([
      fetchJSON(TMDB + "/trending/movie/week?language=en-US",options),
      fetchJSON(TMDB + "/trending/tv/week?language=en-US",options)
    ]);

    const movieItems = movies.results.slice(0,4).map(item => ({
      id:"movie-" + item.id,
      title:item.title,
      category:"MOVIE",
      desc:item.overview || "A trending movie to add to your list.",
      image:item.poster_path ? TMDB_IMAGE + item.poster_path : "",
      link:"https://www.themoviedb.org/movie/" + item.id,
      date:item.release_date,
      meta:item.release_date ? "Release " + dateText(item.release_date) : "Trending now"
    }));

    const showItems = shows.results.slice(0,4).map(item => ({
      id:"show-" + item.id,
      title:item.name,
      category:"SERIES",
      desc:item.overview || "A trending series to add to your list.",
      image:item.poster_path ? TMDB_IMAGE + item.poster_path : "",
      link:"https://www.themoviedb.org/tv/" + item.id,
      date:item.first_air_date,
      meta:item.first_air_date ? "Premiere " + dateText(item.first_air_date) : "Trending now"
    }));

    liveItems.watch = [...movieItems,...showItems];
    renderDropCards("watchGrid",liveItems.watch);

  } catch(error) {
    grid.innerHTML = '<p class="loading-note">Could not load movies and shows. Check your TMDB key.</p>';
    console.error(error);
  }
}

// READ: RECENT ARTICLES FROM GNEWS
async function loadRead() {
  const grid = document.getElementById("readGrid");

  if (!hasKey("gnews")) {
    grid.innerHTML = '<p class="loading-note">Add your GNews API key in script.js to load recent articles.</p>';
    return;
  }

  try {
    const query = encodeURIComponent(
      'wellness OR fashion OR beauty OR food OR travel OR interiors OR culture OR "women health"'
    );

    const url = "https://gnews.io/api/v4/search?q=" + query +
      "&lang=en&country=us&max=10&sortby=publishedAt&apikey=" +
      encodeURIComponent(API_KEYS.gnews);

    const data = await fetchJSON(url);

    liveItems.read = (data.articles || []).map((article,index) => ({
      id:"article-" + index + "-" + article.url,
      title:article.title,
      category:article.source?.name || "ARTICLE",
      desc:article.description || "A recent story worth reading.",
      image:article.image || "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=900&q=85",
      link:article.url,
      date:article.publishedAt,
      meta:(article.source?.name || "Source") + " · " + dateText(article.publishedAt)
    }));

    renderDropCards("readGrid",liveItems.read);

  } catch(error) {
    grid.innerHTML = '<p class="loading-note">Could not load articles. Check your GNews key.</p>';
    console.error(error);
  }
}

// GO DO: TICKETMASTER EVENTS
async function loadEvents() {
  const grid = document.getElementById("eventGrid");

  if (!hasKey("ticketmaster")) {
    grid.innerHTML = '<p class="loading-note">Add your Ticketmaster API key in script.js to load local events.</p>';
    return;
  }

  const city = document.getElementById("eventCity").value.trim() || "Columbia";
  const state = document.getElementById("eventState").value.trim().toUpperCase() || "SC";

  try {
    const params = new URLSearchParams({
      apikey:API_KEYS.ticketmaster,
      city,
      stateCode:state,
      countryCode:"US",
      sort:"date,asc",
      size:"12"
    });

    const data = await fetchJSON(
      "https://app.ticketmaster.com/discovery/v2/events.json?" + params
    );

    const events = data._embedded?.events || [];

    liveItems.events = events.map(event => {
      const venue = event._embedded?.venues?.[0];
      const date = event.dates?.start?.dateTime || event.dates?.start?.localDate;

      return {
        id:"event-" + event.id,
        title:event.name,
        category:event.classifications?.[0]?.segment?.name || "LOCAL EVENT",
        desc:event.info || "An upcoming local event.",
        image:event.images?.[0]?.url || "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=85",
        link:event.url,
        date,
        meta:dateText(date) + (venue?.name ? " · " + venue.name : "")
      };
    });

    renderDropCards("eventGrid",liveItems.events);
    updateWeekGrid();

  } catch(error) {
    grid.innerHTML = '<p class="loading-note">Could not load local events. Check your Ticketmaster key.</p>';
    console.error(error);
  }
}

// DISPLAY LIVE CARDS
function renderDropCards(gridId,items) {
  const grid = document.getElementById(gridId);

  if (!items.length) {
    grid.innerHTML = '<p class="loading-note">No results found right now. Try refreshing later.</p>';
    return;
  }

  grid.innerHTML = items.map(item => {
    const saved = savedItems.some(entry => entry.key === item.id);

    return `
      <article class="drop-card">
        <button class="save-button ${saved ? "saved" : ""}"
          data-save-key="${item.id}" data-save-group="live">
          ${saved ? "♥" : "♡"}
        </button>
        <img src="${item.image}" alt="${item.title}" loading="lazy">
        <div class="drop-card-body">
          <p class="eyebrow">${item.category}</p>
          <h3>${item.title}</h3>
          <p>${item.desc}</p>
          <p class="meta">${item.meta || ""}</p>
          <a href="${item.link}" target="_blank" rel="noopener">EXPLORE ↗</a>
        </div>
      </article>`;
  }).join("");
}

// THE WEEK AHEAD
function updateWeekGrid() {
  const grid = document.getElementById("weekGrid");
  const now = new Date();
  const end = addDays(now,7);

  const upcoming = [...liveItems.events,...liveItems.watch]
    .filter(item => item.date && new Date(item.date) >= now && new Date(item.date) <= end)
    .sort((a,b) => new Date(a.date)-new Date(b.date));

  if (!upcoming.length) {
    grid.innerHTML = '<p class="loading-note">No dated events or releases found in the next seven days yet. Check back after refreshing.</p>';
    return;
  }

  grid.innerHTML = upcoming.map(item => `
    <article class="week-item">
      <div class="week-date">${dateText(item.date)}</div>
      <div><h3>${item.title}</h3><p>${item.category} · ${item.meta || ""}</p></div>
    </article>
  `).join("");
}

// LOAD THE DAILY DROP
async function loadDailyDrop() {
  const now = new Date();

  document.getElementById("todayDate").textContent =
    now.toLocaleDateString("en-US",{
      weekday:"long",month:"long",day:"numeric"
    }).toUpperCase();

  document.getElementById("lastUpdated").textContent =
    "Updated " + now.toLocaleTimeString("en-US",{
      hour:"numeric",minute:"2-digit"
    });

  await Promise.all([loadWatch(),loadRead(),loadEvents()]);
  updateWeekGrid();
}

document.getElementById("refreshDrop").addEventListener("click",async () => {
  const button = document.getElementById("refreshDrop");
  button.textContent = "UPDATING...";
  button.disabled = true;

  await loadDailyDrop();

  button.textContent = "↻ REFRESH THE EDIT";
  button.disabled = false;
});

document.getElementById("updateLocation").addEventListener("click",loadEvents);

// DAILY DROP FILTER TABS
document.querySelectorAll("[data-drop-tab]").forEach(button => {
  button.addEventListener("click",() => {
    const tab = button.dataset.dropTab;
    const sections = {
      watch:"watchSection",
      read:"readSection",
      do:"doSection",
      week:"weekSection"
    };

    document.querySelectorAll("[data-drop-tab]").forEach(item => {
      item.classList.toggle("active",item === button);
    });

    Object.values(sections).forEach(id => {
      document.getElementById(id).style.display =
        tab === "all" || sections[tab] === id ? "" : "none";
    });
  });
});

// SEARCH
document.getElementById("searchOpen").addEventListener("click",() => {
  document.getElementById("searchPanel").classList.toggle("open");
});

document.getElementById("searchClose").addEventListener("click",() => {
  document.getElementById("searchPanel").classList.remove("open");
});

document.getElementById("siteSearch").addEventListener("input",event => {
  const query = event.target.value.toLowerCase().trim();
  const results = [];

  Object.entries(content).forEach(([group,items]) => {
    items.forEach(item => {
      if ((item.title + " " + item.desc).toLowerCase().includes(query) && query) {
        results.push({group,item});
      }
    });
  });

  document.getElementById("searchResults").innerHTML =
    results.slice(0,8).map(result =>
      `<button data-page="${result.group}">${result.item.title} — ${result.group}</button>`
    ).join("") || (query ? "<p>No matches found.</p>" : "");
});

// MOBILE MENU
document.getElementById("menuToggle").addEventListener("click",() => {
  document.getElementById("mainNav").classList.toggle("open");
});

// INITIALIZE
document.getElementById("year").textContent = new Date().getFullYear();

renderAllCollections();
updateSavedCount();
