
/* =========================================================
   THE EVERYDAY EDIT — COMPLETE WEBSITE SCRIPT
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

  /* -------------------------------------------------------
     CONTENT FOR THE FOUR MAIN EDITS
  ------------------------------------------------------- */

  const content = {
    move: [
      {
        id: "m1", type: "Running",
        title: "The 30-Minute Outdoor Run",
        description: "An interval workout to get outside, move your body, and clear your head.",
        image: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=900",
        details: "Warm up for 5 minutes. Alternate 2 minutes running and 1 minute walking for 8 rounds. Cool down for 5 minutes."
      },
      {
        id: "m2", type: "Pilates",
        title: "A Little Pilates Reset",
        description: "A low-impact workout for a day when you want to slow down and still feel strong.",
        image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=900",
        details: "Try a 20–30 minute mat Pilates session focused on core strength, posture, and mobility."
      },
      {
        id: "m3", type: "Running",
        title: "The Treadmill Interval Edit",
        description: "A treadmill workout that makes the time fly by.",
        image: "https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=900",
        details: "Warm up for 5 minutes. Alternate 2 minutes at a comfortable pace with 1 minute faster for 20 minutes. Cool down."
      },
      {
        id: "m4", type: "Strength",
        title: "Strength Day",
        description: "A full-body strength session for building confidence and getting stronger.",
        image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=900",
        details: "Try squats, rows, lunges, push-ups, and dead bugs. Complete 3 sets of each exercise."
      },
      {
        id: "m5", type: "Outdoors",
        title: "The Long Walk",
        description: "Sometimes the best workout is getting outside and going for a walk.",
        image: "https://images.unsplash.com/photo-1472396961693-142e6e269027?w=900",
        details: "Put on a playlist or podcast and take a 30–45 minute walk somewhere you enjoy."
      },
      {
        id: "m6", type: "Recovery",
        title: "Sunday Stretch",
        description: "A slower reset to help you feel refreshed for the week ahead.",
        image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=900",
        details: "Spend 15 minutes stretching your hips, hamstrings, back, and shoulders."
      },
      {
        id: "m7", type: "Strength",
        title: "The At-Home Strength Circuit",
        description: "A simple workout for when you don't feel like making it to the gym.",
        image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=900",
        details: "Complete 3 rounds of squats, reverse lunges, push-ups, glute bridges, and planks."
      },
      {
        id: "m8", type: "Outdoors",
        title: "Take Your Workout Outside",
        description: "Fresh air, sunshine, and a change of scenery.",
        image: "https://images.unsplash.com/photo-1502904550040-7534597429ae?w=900",
        details: "Try a local trail, a neighborhood walk, or an outdoor bodyweight circuit."
      }
    ],

    daily: [
      {
        id: "d1", type: "Plans",
        title: "The Perfect Girls' Night",
        description: "A dinner reservation, getting ready together, and a night that turns into a story.",
        image: "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=900",
        details: "Make dinner reservations, create a shared playlist, and pick a fun outfit."
      },
      {
        id: "d2", type: "Style",
        title: "Date Night Outfit Ideas",
        description: "A little inspiration for getting dressed up without overthinking it.",
        image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=900",
        details: "Try a great pair of jeans, an interesting top, a statement shoe, and a little jewelry."
      },
      {
        id: "d3", type: "Routine",
        title: "A Slow Saturday Morning",
        description: "A good breakfast, a walk, and nowhere to rush.",
        image: "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=900",
        details: "Make breakfast, put on your favorite playlist, and take the morning at your own pace."
      },
      {
        id: "d4", type: "Plans",
        title: "The Cozy Night In",
        description: "Comfortable clothes, a good movie, something delicious, and a night at home.",
        image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=900",
        details: "Choose a movie, make a fun snack, light a candle, and get comfortable."
      },
      {
        id: "d5", type: "Style",
        title: "Winter Layers",
        description: "Outfit inspiration for colder days and all the holiday plans.",
        image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900",
        details: "Build an outfit around a great coat, knitwear, denim, and boots."
      },
      {
        id: "d6", type: "Plans",
        title: "A Little Weekend Adventure",
        description: "Find somewhere new, take the scenic route, and make a day of it.",
        image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=900",
        details: "Pick a new neighborhood, market, walking trail, or restaurant to explore."
      },
      {
        id: "d7", type: "Routine",
        title: "The Sunday Reset",
        description: "A few small things to make the week ahead feel a little more organized.",
        image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900",
        details: "Plan a few meals, tidy your space, choose outfits, and make a list of things you're looking forward to."
      },
      {
        id: "d8", type: "Style",
        title: "The Everyday Uniform",
        description: "Easy outfit combinations that always seem to work.",
        image: "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?w=900",
        details: "Start with denim, a great basic, a layer you love, and accessories that make it feel like you."
      }
    ],

    recipes: [
      {
        id: "r1", type: "Breakfast",
        title: "Pumpkin Cottage Cheese Muffins",
        description: "A cozy seasonal breakfast with pumpkin, warm spices, and a little extra protein.",
        image: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=900",
        details: "Blend cottage cheese, pumpkin puree, eggs, oats, maple syrup, baking powder, and pumpkin spice. Bake at 350°F until set."
      },
      {
        id: "r2", type: "Dinner",
        title: "The Perfect Fall Pasta",
        description: "A comforting seasonal dinner with a creamy sauce and plenty of flavor.",
        image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=900",
        details: "Try pasta with roasted butternut squash, garlic, parmesan, sage, and a splash of pasta water."
      },
      {
        id: "r3", type: "Treats",
        title: "The Viral Date Bark",
        description: "A sweet, chocolatey snack that feels like dessert.",
        image: "https://images.unsplash.com/photo-1511381939415-e44015466834?w=900",
        details: "Flatten pitted dates, spread with nut butter, add melted chocolate and flaky salt, then chill until firm."
      },
      {
        id: "r4", type: "Dinner",
        title: "A Cozy Soup Night",
        description: "A warm bowl of soup for a chilly night.",
        image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=900",
        details: "Make a simple soup with roasted vegetables, broth, herbs, and your favorite toppings."
      },
      {
        id: "r5", type: "Breakfast",
        title: "The Sunday Breakfast Plate",
        description: "A weekend breakfast worth slowing down for.",
        image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=900",
        details: "Build a plate with eggs, avocado toast, fruit, and something fun on the side."
      },
      {
        id: "r6", type: "Treats",
        title: "The Chocolate Skillet Cookie",
        description: "A warm, gooey dessert made for sharing.",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=900",
        details: "Make your favorite chocolate chip cookie dough, press it into a small oven-safe skillet, and bake until the edges are golden."
      },
      {
        id: "r7", type: "Dinner",
        title: "The Trader Joe's Dinner Edit",
        description: "A few grocery-store favorites turned into an easy dinner.",
        image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=900",
        details: "Combine your favorite prepared grains, a protein, vegetables, and a flavorful sauce for an easy weeknight meal."
      },
      {
        id: "r8", type: "Treats",
        title: "A Little Something Sweet",
        description: "An excuse to make something chocolatey this weekend.",
        image: "https://images.unsplash.com/photo-1481391319762-47dff72954d9?w=900",
        details: "Try brownies, a warm cookie, chocolate-covered fruit, or your favorite homemade dessert."
      }
    ],

    spaces: [
      {
        id: "s1", type: "Interiors",
        title: "Collected, Not Perfect",
        description: "Rooms with personality, layered textures, art, and pieces that tell a story.",
        image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900",
        details: "Mix vintage finds, artwork, natural materials, and pieces you genuinely love."
      },
      {
        id: "s2", type: "Living Spaces",
        title: "A Colorful Living Room",
        description: "Unexpected color, interesting patterns, and a space that feels lived in.",
        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900",
        details: "Try combining a colorful accent chair, patterned pillows, artwork, and warm lighting."
      },
      {
        id: "s3", type: "Bedrooms",
        title: "The Bedroom Edit",
        description: "Soft layers, good lighting, and the details that make a room feel special.",
        image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=900",
        details: "Layer bedding, add bedside lighting, and bring in a personal piece of art."
      },
      {
        id: "s4", type: "Decor",
        title: "Little Details, Big Difference",
        description: "Lamps, flowers, books, and all the finishing touches.",
        image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=900",
        details: "Refresh a corner with fresh flowers, a vintage lamp, books, and a favorite framed print."
      },
      {
        id: "s5", type: "Kitchens",
        title: "A Kitchen Worth Gathering In",
        description: "Warm wood, open shelves, and a kitchen that invites people to stay awhile.",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900",
        details: "Add warmth with wood accents, interesting ceramics, and a bowl of seasonal produce."
      },
      {
        id: "s6", type: "Decor",
        title: "The Art of the Gallery Wall",
        description: "A mix of prints, paintings, photographs, and things collected over time.",
        image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=900",
        details: "Mix frame sizes and artwork styles. Lay out the arrangement on the floor before hanging."
      },
      {
        id: "s7", type: "Interiors",
        title: "Vintage Finds Worth Keeping",
        description: "The charm of furniture and objects that have a little history.",
        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900",
        details: "Look for interesting shapes, natural materials, and pieces that add character."
      },
      {
        id: "s8", type: "Bedrooms",
        title: "A Room That Feels Like You",
        description: "Personal details, color, art, and a little bit of personality.",
        image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900",
        details: "Start with the pieces you already love, then layer in color, lighting, and texture."
      }
    ],

    holiday: [
      {
        id: "h1", type: "Decorating",
        title: "The Christmas Decorating Edit",
        description: "A little inspiration for making your space feel festive.",
        image: "https://images.unsplash.com/photo-1512389142860-9c449e58a543?w=900",
        details: "Try layering greenery, warm lights, velvet ribbon, and ornaments in unexpected colors."
      },
      {
        id: "h2", type: "Style",
        title: "Holiday Party Outfits",
        description: "Outfit inspiration for dinners, parties, and all the December plans.",
        image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=900",
        details: "Think statement coats, satin, interesting textures, and a great pair of shoes."
      },
      {
        id: "h3", type: "Gifting",
        title: "The Homemade Gift List",
        description: "Thoughtful little gifts that feel more personal.",
        image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=900",
        details: "Put together a baking box, a favorite book bundle, or a personalized holiday basket."
      },
      {
        id: "h4", type: "Recipes",
        title: "Christmas Baking Day",
        description: "An afternoon of cookies, festive treats, and holiday music.",
        image: "https://images.unsplash.com/photo-1481391319762-47dff72954d9?w=900",
        details: "Pick two cookie recipes, make a playlist, and package a few treats to share."
      },
      {
        id: "h5", type: "Hosting",
        title: "The Holiday Hosting Edit",
        description: "Simple details that make a holiday gathering feel special.",
        image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=900",
        details: "Set the table with candles, greenery, handwritten place cards, and a fun playlist."
      },
      {
        id: "h6", type: "Activities",
        title: "A Christmas Movie Night",
        description: "A cozy evening with all the holiday movie essentials.",
        image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=900",
        details: "Pick a holiday movie, make hot chocolate, and bring out the blankets."
      }
    ]
  };


  /* -------------------------------------------------------
     DAILY DROP — PRELOADED EDITORIAL PICKS

     These are curated starter recommendations, not a
     continuously updating news feed.
  ------------------------------------------------------- */

  const dailyDrop = [
    {
      id: "drop1",
      category: "watch",
      tag: "MOVIE NIGHT",
      date: "YOUR WATCHLIST",
      title: "The Holiday",
      description: "A cozy Christmas movie, a beautiful English cottage, and a reminder that a night in can be the best plan.",
      image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=900",
      linkText: "Find where to watch",
      url: "https://www.justwatch.com/us/search?q=The%20Holiday"
    },
    {
      id: "drop2",
      category: "watch",
      tag: "SERIES TO START",
      date: "YOUR WATCHLIST",
      title: "Emily in Paris",
      description: "Paris outfits, beautiful interiors, and an easy binge for when you want something fun.",
      image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=900",
      linkText: "Find the series",
      url: "https://www.netflix.com/title/81037371"
    },
    {
      id: "drop3",
      category: "watch",
      tag: "A CLASSIC",
      date: "MOVIE NIGHT",
      title: "Something's Gotta Give",
      description: "A dreamy Hamptons house, great outfits, and a movie that makes you want to redecorate.",
      image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900",
      linkText: "Find where to watch",
      url: "https://www.justwatch.com/us/search?q=Something%27s%20Gotta%20Give"
    },
    {
      id: "drop4",
      category: "read",
      tag: "FASHION",
      date: "THE STYLE FILE",
      title: "The December Outfit Edit",
      description: "Think great coats, party dresses, interesting accessories, and outfits that make getting dressed fun.",
      image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900",
      linkText: "Explore Vogue fashion",
      url: "https://www.vogue.com/fashion"
    },
    {
      id: "drop5",
      category: "read",
      tag: "INTERIORS",
      date: "THE SPACE EDIT",
      title: "Make Your Home Feel Collected",
      description: "Mix art, vintage pieces, color, and personal objects instead of trying to make every corner match.",
      image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900",
      linkText: "Explore Architectural Digest",
      url: "https://www.architecturaldigest.com/"
    },
    {
      id: "drop6",
      category: "read",
      tag: "FOOD",
      date: "THE RECIPE EDIT",
      title: "Your Cozy Season Recipe List",
      description: "Comforting dinners, festive baking, and seasonal recipes to save for the next chilly night.",
      image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=900",
      linkText: "Explore Bon Appétit",
      url: "https://www.bonappetit.com/recipes"
    },
    {
      id: "drop7",
      category: "read",
      tag: "WELLNESS",
      date: "THE WELLNESS EDIT",
      title: "Little Ways to Reset",
      description: "Ideas for making movement, sleep, food, and everyday routines feel a little more intentional.",
      image: "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=900",
      linkText: "Explore Well+Good",
      url: "https://www.wellandgood.com/"
    },
    {
      id: "drop8",
      category: "local",
      tag: "COLUMBIA, SC",
      date: "WEEKEND IDEA",
      title: "Saturday at Soda City Market",
      description: "Spend a Saturday morning downtown browsing local makers, food vendors, flowers, and all the little finds.",
      image: "https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=900",
      linkText: "Visit Soda City Market",
      url: "https://sodacitysc.com/"
    },
    {
      id: "drop9",
      category: "local",
      tag: "COLUMBIA, SC",
      date: "AN AFTERNOON OUT",
      title: "A Visit to the Columbia Museum of Art",
      description: "Make an afternoon of exploring the galleries, then find somewhere nearby for lunch or a drink.",
      image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=900",
      linkText: "Explore current exhibitions",
      url: "https://www.columbiamuseum.org/"
    },
    {
      id: "drop10",
      category: "local",
      tag: "COLUMBIA, SC",
      date: "HOLIDAY OUTING",
      title: "Holiday Lights at Riverbanks Zoo",
      description: "Make an evening of the seasonal lights and decorations. Check the zoo's calendar for dates and tickets.",
      image: "https://images.unsplash.com/photo-1512389142860-9c449e58a543?w=900",
      linkText: "Check Riverbanks events",
      url: "https://www.riverbanks.org/"
    },
    {
      id: "drop11",
      category: "week",
      tag: "COMING UP",
      date: "YOUR NEXT SATURDAY",
      title: "Make a Morning of Main Street",
      description: "Visit Soda City Market, explore downtown shops, and stop somewhere new for lunch.",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900",
      linkText: "Explore Columbia",
      url: "https://www.experiencecolumbiasc.com/"
    },
    {
      id: "drop12",
      category: "week",
      tag: "COMING UP",
      date: "A NIGHT OUT",
      title: "See What's Playing at the Koger Center",
      description: "Look for concerts, dance performances, theater, and other events to plan a night out.",
      image: "https://images.unsplash.com/photo-1503095396549-807759245b35?w=900",
      linkText: "See the event calendar",
      url: "https://www.kogercenterforthearts.com/"
    },
    {
      id: "drop13",
      category: "week",
      tag: "COMING UP",
      date: "A LITTLE ADVENTURE",
      title: "Explore the Columbia Canal",
      description: "Get outside for a walk along the river and enjoy a change of scenery.",
      image: "https://images.unsplash.com/photo-1472396961693-142e6e269027?w=900",
      linkText: "Explore Columbia parks",
      url: "https://www.columbiasc.gov/"
    }
  ];


  /* -------------------------------------------------------
     GENERAL HELPERS
  ------------------------------------------------------- */

  const savedStorageKey = "everydayEditSaved";

  const pageTitles = {
    home: "The Everyday Edit",
    move: "Move",
    daily: "The Daily Edit",
    recipes: "The Recipe Edit",
    spaces: "The Space Edit",
    holiday: "The Holiday Edit",
    "daily-drop": "The Daily Drop",
    saved: "Your Saved Edit"
  };

  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[character]);
  }

  function getSaved() {
    try {
      const stored = JSON.parse(localStorage.getItem(savedStorageKey) || "[]");
      return Array.isArray(stored) ? stored : [];
    } catch {
      return [];
    }
  }

  function setSaved(items) {
    localStorage.setItem(savedStorageKey, JSON.stringify(items));
    updateSavedCount();
  }

  function updateSavedCount() {
    const count = getSaved().length;
    const element = document.getElementById("savedCount");
    if (element) element.textContent = count;
  }

  function findItem(id) {
    for (const [group, items] of Object.entries(content)) {
      const item = items.find(entry => entry.id === id);
      if (item) return { ...item, group };
    }

    const dropItem = dailyDrop.find(item => item.id === id);
    if (dropItem) return { ...dropItem, group: "daily-drop" };

    return null;
  }


  /* -------------------------------------------------------
     CARD GENERATION
  ------------------------------------------------------- */

  function cardHTML(item) {
    const isSaved = getSaved().some(entry => entry.id === item.id);

    return `
      <article class="edit-card">
        <div class="edit-card-image">
          <img
            src="${escapeHTML(item.image)}"
            alt="${escapeHTML(item.title)}"
            loading="lazy"
            onerror="this.style.opacity='.15'"
          >
          <button
            class="edit-save ${isSaved ? "is-saved" : ""}"
            data-save="${escapeHTML(item.id)}"
            aria-label="${isSaved ? "Remove saved item" : "Save item"}"
            title="${isSaved ? "Remove saved item" : "Save item"}"
          >${isSaved ? "♥" : "♡"}</button>
        </div>
        <div class="edit-card-content">
          <span class="edit-card-type">${escapeHTML(item.type || "")}</span>
          <h3>${escapeHTML(item.title)}</h3>
          <p>${escapeHTML(item.description)}</p>
          <details class="edit-card-details">
            <summary>Explore this idea</summary>
            <p>${escapeHTML(item.details || item.description)}</p>
          </details>
        </div>
      </article>
    `;
  }

  function renderGrid(elementId, items) {
    const grid = document.getElementById(elementId);
    if (!grid) return;
    grid.innerHTML = items.map(cardHTML).join("");
  }

  function renderCollections() {
    renderGrid("moveGrid", content.move);
    renderGrid("dailyGrid", content.daily);
    renderGrid("recipesGrid", content.recipes);
    renderGrid("spacesGrid", content.spaces);
    renderGrid("holidayGrid", content.holiday);

    // A few cards also appear on the homepage.
    renderGrid("homeGrid", [
      content.daily[1],
      content.recipes[1],
      content.spaces[0]
    ]);
  }


  /* -------------------------------------------------------
     DAILY DROP
  ------------------------------------------------------- */

  function renderDrop(filter = "all") {
    const grid = document.getElementById("dropGrid");
    if (!grid) return;

    const filtered = dailyDrop.filter(item =>
      filter === "all" || item.category === filter
    );

    grid.innerHTML = filtered.map(item => `
      <article class="drop-card">
        <div class="drop-card-image">
          <img
            src="${escapeHTML(item.image)}"
            alt="${escapeHTML(item.title)}"
            loading="lazy"
            onerror="this.style.opacity='.15'"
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
          >${escapeHTML(item.linkText)} ↗</a>
        </div>
      </article>
    `).join("");

    const count = document.getElementById("dropCount");
    if (count) count.textContent = `${filtered.length} PICKS`;
  }

  function setupDropFilters() {
    document.querySelectorAll("[data-drop-filter]").forEach(button => {
      button.addEventListener("click", () => {
        const filter = button.dataset.dropFilter;

        document.querySelectorAll(".drop-filter").forEach(item => {
          item.classList.toggle("active", item.dataset.dropFilter === filter);
        });

        renderDrop(filter);

        document.getElementById("dropGrid")?.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      });
    });
  }


  /* -------------------------------------------------------
     SAVED ITEMS
  ------------------------------------------------------- */

  function toggleSave(id) {
    const saved = getSaved();
    const exists = saved.some(item => item.id === id);

    if (exists) {
      setSaved(saved.filter(item => item.id !== id));
    } else {
      const item = findItem(id);
      if (item) setSaved([...saved, item]);
    }

    renderCollections();
    renderSaved();
  }

  function renderSaved() {
    const grid = document.getElementById("savedGrid");
    const empty = document.getElementById("emptySaved");
    if (!grid) return;

    const saved = getSaved();

    grid.innerHTML = saved.map(cardHTML).join("");

    if (empty) {
      empty.style.display = saved.length === 0 ? "block" : "none";
    }
  }

  document.addEventListener("click", event => {
    const saveButton = event.target.closest("[data-save]");
    if (!saveButton) return;

    event.preventDefault();
    toggleSave(saveButton.dataset.save);
  });


  /* -------------------------------------------------------
     NAVIGATION
  ------------------------------------------------------- */

  function showPage(pageName) {
    const target = document.getElementById(pageName);
    if (!target || !target.classList.contains("page")) return;

    document.querySelectorAll(".page").forEach(page => {
      page.classList.remove("active");
    });

    target.classList.add("active");

    document.querySelectorAll(".main-nav [data-page]").forEach(button => {
      button.classList.toggle("active", button.dataset.page === pageName);
    });

    document.getElementById("mainNav")?.classList.remove("open");

    if (pageName === "saved") renderSaved();
    if (pageName === "daily-drop") renderDrop();

    window.scrollTo({ top: 0, behavior: "smooth" });

    history.replaceState(null, "", `#${pageName}`);
  }

  document.querySelectorAll("[data-page]").forEach(button => {
    button.addEventListener("click", event => {
      event.preventDefault();
      showPage(button.dataset.page);
    });
  });

  const menuToggle = document.getElementById("menuToggle");
  menuToggle?.addEventListener("click", () => {
    document.getElementById("mainNav")?.classList.toggle("open");
  });

  const initialPage = window.location.hash.replace("#", "");
  if (initialPage && document.getElementById(initialPage)) {
    showPage(initialPage);
  } else {
    showPage("home");
  }


  /* -------------------------------------------------------
     SEARCH
  ------------------------------------------------------- */

  const searchToggle = document.getElementById("searchToggle");
  const searchPanel = document.getElementById("searchPanel");
  const searchClose = document.getElementById("searchClose");
  const searchInput = document.getElementById("siteSearch");
  const searchResults = document.getElementById("searchResults");

  searchToggle?.addEventListener("click", () => {
    searchPanel.classList.toggle("open");

    if (searchPanel.classList.contains("open")) {
      searchInput.focus();
    } else {
      searchResults.innerHTML = "";
    }
  });

  searchClose?.addEventListener("click", () => {
    searchPanel.classList.remove("open");
    searchInput.value = "";
    searchResults.innerHTML = "";
  });

  function searchAll(query) {
    const allItems = Object.entries(content).flatMap(([group, items]) =>
      items.map(item => ({ ...item, group }))
    );

    return allItems.filter(item => {
      const searchable = [
        item.title,
        item.type,
        item.description,
        item.details
      ].join(" ").toLowerCase();

      return searchable.includes(query);
    });
  }

  function renderSearchResults() {
    const query = searchInput.value.trim().toLowerCase();

    if (!query) {
      searchResults.innerHTML = "";
      return;
    }

    const results = searchAll(query);

    if (!results.length) {
      searchResults.innerHTML = `
        <p class="no-results">Nothing found just yet. Try another search.</p>
      `;
      return;
    }

    searchResults.innerHTML = results.map(item => `
      <div class="search-result">
        <img src="${escapeHTML(item.image)}" alt="">
        <div>
          <h3>${escapeHTML(item.title)}</h3>
          <p>${escapeHTML(item.description)}</p>
          <button data-search-page="${escapeHTML(item.group)}">
            Explore this edit →
          </button>
        </div>
      </div>
    `).join("");
  }

  searchInput?.addEventListener("input", renderSearchResults);

  searchResults?.addEventListener("click", event => {
    const button = event.target.closest("[data-search-page]");
    if (!button) return;

    showPage(button.dataset.searchPage);
    searchPanel.classList.remove("open");
    searchInput.value = "";
    searchResults.innerHTML = "";
  });


  /* -------------------------------------------------------
     CATEGORY FILTERS
  ------------------------------------------------------- */

  document.querySelectorAll("[data-filter-group]").forEach(filterBar => {
    const group = filterBar.dataset.filterGroup;
    const gridIds = {
      move: "moveGrid",
      daily: "dailyGrid",
      recipes: "recipesGrid",
      spaces: "spacesGrid",
      holiday: "holidayGrid"
    };

    const gridId = gridIds[group];
    if (!gridId) return;

    filterBar.querySelectorAll("[data-collection-filter]").forEach(button => {
      button.addEventListener("click", () => {
        filterBar.querySelectorAll(".filter-button").forEach(item => {
          item.classList.remove("active");
        });

        button.classList.add("active");

        const filter = button.dataset.collectionFilter;

        const items = filter === "all"
          ? content[group]
          : content[group].filter(item => item.type === filter);

        renderGrid(gridId, items);
      });
    });
  });


  /* -------------------------------------------------------
     INITIALIZE EVERYTHING
  ------------------------------------------------------- */

  renderCollections();
  renderDrop();
  renderSaved();
  updateSavedCount();
  setupDropFilters();

});
