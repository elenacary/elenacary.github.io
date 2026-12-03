
// THE EVERYDAY EDIT
// Content, navigation, quizzes, search, filters and saved favorites.

const content = {
    move: [
        {
            id: "m1", category: "Pilates", title: "The 20-Minute Pilates Reset",
            description: "A quick full-body mat session for a little movement and a lot of energy.",
            image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800",
            url: "https://www.youtube.com/results?search_query=20+minute+full+body+pilates+workout",
            label: "FIND A WORKOUT"
        },
        {
            id: "m2", category: "Strength", title: "Full-Body Strength Day",
            description: "A balanced strength session with a focus on building consistency.",
            image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800",
            url: "https://www.youtube.com/results?search_query=full+body+strength+workout",
            label: "EXPLORE WORKOUTS"
        },
        {
            id: "m3", category: "Running", title: "Start with a 5K",
            description: "Find a beginner-friendly running plan and work your way up.",
            image: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=800",
            url: "https://www.nhs.uk/live-well/exercise/get-running-with-couch-to-5k/",
            label: "VIEW RUNNING PLAN"
        },
        {
            id: "m4", category: "Walking", title: "The Long Walk Club",
            description: "Get outside, put on a good playlist and make time for a walk.",
            image: "https://images.unsplash.com/photo-1472396961693-142e6e269027?w=800",
            url: "https://www.youtube.com/results?search_query=walking+workout",
            label: "FIND WALKING IDEAS"
        },
        {
            id: "m5", category: "Pilates", title: "A Little Core Work",
            description: "A focused core session for days when you want something short.",
            image: "https://images.unsplash.com/photo-1510894347719-fc2e7e1b7b8d?w=800",
            url: "https://www.youtube.com/results?search_query=15+minute+pilates+abs+workout",
            label: "TRY THE WORKOUT"
        },
        {
            id: "m6", category: "Strength", title: "Lower Body Day",
            description: "Build a lower-body routine with dumbbells and simple movements.",
            image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=800",
            url: "https://www.youtube.com/results?search_query=lower+body+dumbbell+workout",
            label: "FIND A ROUTINE"
        }
    ],

    daily: [
        {
            id: "d1", category: "Everyday", title: "The Elevated Everyday Outfit",
            description: "Relaxed denim, a great basic and a few accessories that pull it together.",
            image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800",
            url: "https://www.pinterest.com/search/pins/?q=elevated%20everyday%20outfits",
            label: "MORE OUTFIT IDEAS"
        },
        {
            id: "d2", category: "Date Night", title: "A Little Date Night Moment",
            description: "A fun going-out look with an interesting silhouette and accessories.",
            image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800",
            url: "https://www.pinterest.com/search/pins/?q=date%20night%20outfit%20inspiration",
            label: "SHOP THE LOOK"
        },
        {
            id: "d3", category: "Girls Night", title: "Girls' Night Out",
            description: "A statement top, your favorite jeans and somewhere fun to go.",
            image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=800",
            url: "https://www.pinterest.com/search/pins/?q=girls%20night%20out%20outfits",
            label: "GET INSPIRED"
        },
        {
            id: "d4", category: "Game Day", title: "Game Day, But Make It Cute",
            description: "A playful take on team colors, oversized layers and game-day style.",
            image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=800",
            url: "https://www.pinterest.com/search/pins/?q=college%20football%20game%20day%20outfits",
            label: "SEE GAME DAY IDEAS"
        },
        {
            id: "d5", category: "Everyday", title: "Weekend Uniform",
            description: "Easy layers, comfortable shoes and an outfit that still feels put together.",
            image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800",
            url: "https://www.pinterest.com/search/pins/?q=weekend%20casual%20outfits",
            label: "EXPLORE THE LOOK"
        },
        {
            id: "d6", category: "Date Night", title: "Dinner and Drinks",
            description: "A polished look for dinner reservations and a night out.",
            image: "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?w=800",
            url: "https://www.pinterest.com/search/pins/?q=chic%20dinner%20date%20outfit",
            label: "MORE STYLE IDEAS"
        }
    ],

    recipes: [
        {
            id: "r1", category: "Breakfast", title: "Berry Yogurt Bowl",
            description: "A colorful breakfast with Greek yogurt, berries, granola and honey.",
            image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=800",
            time: "10 minutes",
            ingredients: ["1 cup Greek yogurt", "½ cup fresh berries", "¼ cup granola", "1 tsp honey", "A little chia seed"],
            instructions: ["Spoon Greek yogurt into a bowl.", "Top with berries and granola.", "Drizzle with honey and sprinkle with chia seeds.", "Enjoy right away."],
            url: "https://www.eatingwell.com/recipes/"
        },
        {
            id: "r2", category: "Lunch", title: "Crispy Chickpea Salad",
            description: "A fresh, crunchy salad with chickpeas, cucumber, greens and a lemon dressing.",
            image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800",
            time: "20 minutes",
            ingredients: ["1 can chickpeas, drained", "2 cups mixed greens", "½ cucumber", "Cherry tomatoes", "Olive oil and lemon", "Feta cheese"],
            instructions: ["Pat chickpeas dry and season with salt and pepper.", "Roast or pan-crisp the chickpeas until golden.", "Add greens, cucumber, tomatoes and feta to a bowl.", "Dress with olive oil and lemon, then top with chickpeas."],
            url: "https://www.loveandlemons.com/salad-recipes/"
        },
        {
            id: "r3", category: "Dinner", title: "Lemon Garlic Chicken Bowls",
            description: "A weeknight bowl with chicken, rice, vegetables and a bright lemon dressing.",
            image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=800",
            time: "30 minutes",
            ingredients: ["2 chicken breasts", "1 cup cooked rice", "1 lemon", "2 garlic cloves", "Cucumber and tomatoes", "Olive oil", "Greek yogurt"],
            instructions: ["Season chicken with garlic, lemon, salt and pepper.", "Cook chicken in a skillet until fully cooked.", "Prepare rice and chop the vegetables.", "Build bowls with rice, vegetables and sliced chicken.", "Add a spoonful of Greek yogurt and extra lemon."],
            url: "https://www.budgetbytes.com/"
        },
        {
            id: "r4", category: "Snack", title: "Apple Peanut Butter Bites",
            description: "An easy sweet-and-salty snack with apple slices and peanut butter.",
            image: "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=800",
            time: "5 minutes",
            ingredients: ["1 apple", "2 tbsp peanut butter", "A sprinkle of cinnamon", "A few chocolate chips"],
            instructions: ["Slice the apple into rounds or wedges.", "Spread with peanut butter.", "Add cinnamon and chocolate chips.", "Serve immediately."],
            url: "https://www.eatingwell.com/recipes/"
        },
        {
            id: "r5", category: "Dessert", title: "Chocolate Strawberry Yogurt Bark",
            description: "A freezer-friendly treat with yogurt, strawberries and chocolate.",
            image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800",
            time: "15 minutes plus freezing",
            ingredients: ["1½ cups Greek yogurt", "1 tbsp honey", "Fresh strawberries", "¼ cup melted chocolate"],
            instructions: ["Mix yogurt and honey.", "Spread onto a lined baking sheet.", "Add sliced strawberries and drizzle with melted chocolate.", "Freeze until firm, then break into pieces."],
            url: "https://www.loveandlemons.com/"
        },
        {
            id: "r6", category: "Dinner", title: "Creamy Tomato Pasta",
            description: "A cozy pasta with tomatoes, garlic, parmesan and a little cream.",
            image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=800",
            time: "25 minutes",
            ingredients: ["8 oz pasta", "1 cup cherry tomatoes", "2 garlic cloves", "¼ cup cream", "Parmesan", "Olive oil and basil"],
            instructions: ["Cook pasta according to package directions.", "Warm olive oil and garlic in a skillet.", "Add tomatoes and cook until softened.", "Stir in cream and parmesan.", "Toss with pasta and a splash of pasta water. Finish with basil."],
            url: "https://www.budgetbytes.com/"
        }
    ],

    spaces: [
        {
            id: "s1", category: "Bedroom", title: "A Bedroom Worth Staying In",
            description: "Layered bedding, warm lighting and collected details make a room feel personal.",
            image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800",
            url: "https://www.pinterest.com/search/pins/?q=eclectic%20bedroom%20inspiration",
            label: "EXPLORE BEDROOMS"
        },
        {
            id: "s2", category: "Living Room", title: "Collected Living Rooms",
            description: "Mix art, vintage finds, interesting shapes and comfortable seating.",
            image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800",
            url: "https://www.pinterest.com/search/pins/?q=eclectic%20living%20room",
            label: "GET INSPIRED"
        },
        {
            id: "s3", category: "Kitchen", title: "The Heart of the Home",
            description: "A kitchen with character, warm details and room to gather.",
            image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800",
            url: "https://www.pinterest.com/search/pins/?q=colorful%20kitchen%20inspiration",
            label: "SEE KITCHEN IDEAS"
        },
        {
            id: "s4", category: "Decor", title: "Art Makes the Room",
            description: "Gallery walls, interesting frames and pieces that tell a story.",
            image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800",
            url: "https://www.pinterest.com/search/pins/?q=eclectic%20gallery%20wall",
            label: "FIND ART INSPIRATION"
        },
        {
            id: "s5", category: "Decor", title: "Little Details, Big Difference",
            description: "Books, lamps, flowers and objects that make a space feel finished.",
            image: "https://images.unsplash.com/photo-1600210491369-e753d80a41f3?w=800",
            url: "https://www.pinterest.com/search/pins/?q=coffee%20table%20styling",
            label: "STYLE YOUR SPACE"
        },
        {
            id: "s6", category: "Bedroom", title: "A Cozy Little Corner",
            description: "Create a spot for reading, relaxing or doing absolutely nothing.",
            image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800",
            url: "https://www.pinterest.com/search/pins/?q=cozy%20reading%20corner",
            label: "SEE MORE IDEAS"
        }
    ],

    holiday: [
        {
            id: "h1", category: "Hosting", title: "The Dinner Party Edit",
            description: "A pretty table, a simple menu and a reason to invite everyone over.",
            image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800",
            url: "https://www.pinterest.com/search/pins/?q=eclectic%20dinner%20party%20tablescape",
            label: "PLAN A DINNER PARTY"
        },
        {
            id: "h2", category: "Christmas", title: "A Colorful Christmas",
            description: "Festive decorations, unexpected colors and cozy holiday details.",
            image: "https://images.unsplash.com/photo-1512389142860-9c449e58a543?w=800",
            url: "https://www.pinterest.com/search/pins/?q=colorful%20christmas%20decor",
            label: "GET HOLIDAY INSPIRED"
        },
        {
            id: "h3", category: "Gifting", title: "The Gift Guide",
            description: "Thoughtful little finds for birthdays, holidays and just because.",
            image: "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=800",
            url: "https://www.pinterest.com/search/pins/?q=gift%20guide%20ideas",
            label: "BROWSE GIFT IDEAS"
        },
        {
            id: "h4", category: "Halloween", title: "A Little Halloween Fun",
            description: "Costume inspiration, party details and seasonal treats.",
            image: "https://images.unsplash.com/photo-1509557965875-b88c97052f0e?w=800",
            url: "https://www.pinterest.com/search/pins/?q=halloween%20party%20inspiration",
            label: "EXPLORE HALLOWEEN"
        },
        {
            id: "h5", category: "Thanksgiving", title: "Gather Around the Table",
            description: "A warm tablescape and a menu made for sharing.",
            image: "https://images.unsplash.com/photo-1515003197210-e0cd7184f8b5?w=800",
            url: "https://www.pinterest.com/search/pins/?q=thanksgiving%20tablescape",
            label: "PLAN YOUR TABLE"
        },
        {
            id: "h6", category: "Hosting", title: "The Girls' Night In",
            description: "Snacks, a movie, a playlist and a reason to stay in.",
            image: "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=800",
            url: "https://www.pinterest.com/search/pins/?q=girls%20night%20in%20ideas",
            label: "PLAN YOUR NIGHT"
        }
    ],

    drop: [
        {
            id: "p1", category: "Watch", title: "What's New on Netflix?",
            description: "Browse Netflix's current releases and find your next movie night pick.",
            image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800",
            url: "https://www.netflix.com/tudum",
            label: "EXPLORE WHAT'S NEW"
        },
        {
            id: "p2", category: "Watch", title: "The Movie Watchlist",
            description: "Explore upcoming releases, trailers and movies everyone is talking about.",
            image: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=800",
            url: "https://www.imdb.com/calendar/",
            label: "BROWSE MOVIES"
        },
        {
            id: "p3", category: "Follow", title: "Alix Earle",
            description: "Beauty, fashion, lifestyle and a peek into her latest social content.",
            image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800",
            url: "https://www.instagram.com/alix_earle/",
            label: "VIEW INSTAGRAM"
        },
        {
            id: "p4", category: "Follow", title: "Riley Saurage",
            description: "Find her latest lifestyle, fashion and everyday posts.",
            image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=800",
            url: "https://www.tiktok.com/search?q=Riley%20Saurage",
            label: "FIND HER POSTS"
        },
        {
            id: "p5", category: "Read", title: "A Little Vogue Reading",
            description: "Fashion, culture, beauty and the people shaping what's next.",
            image: "https://images.unsplash.com/photo-1531058020387-3be344556be6?w=800",
            url: "https://www.vogue.com/",
            label: "READ VOGUE"
        },
        {
            id: "p6", category: "Read", title: "The Design Edit",
            description: "Rooms, interiors, architecture and ideas for making a space your own.",
            image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800",
            url: "https://www.architecturaldigest.com/",
            label: "READ ARCHITECTURAL DIGEST"
        },
        {
            id: "p7", category: "Columbia", title: "Soda City Market",
            description: "A Columbia Saturday favorite for local vendors, food and shopping. Check its schedule before visiting.",
            image: "https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=800",
            url: "https://sodacitysc.com/",
            label: "VISIT SODA CITY"
        },
        {
            id: "p8", category: "Columbia", title: "Columbia Museum of Art",
            description: "Explore exhibitions, art and events in the heart of downtown Columbia.",
            image: "https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?w=800",
            url: "https://www.columbiamuseum.org/",
            label: "EXPLORE THE MUSEUM"
        },
        {
            id: "p9", category: "Columbia", title: "Riverbanks Zoo & Garden",
            description: "A fun day out with animals, gardens and seasonal experiences.",
            image: "https://images.unsplash.com/photo-1472396961693-142e6e269027?w=800",
            url: "https://www.riverbanks.org/",
            label: "PLAN A VISIT"
        },
        {
            id: "p10", category: "Explore", title: "Find Something to Do",
            description: "Discover concerts, shows, festivals and events around Columbia.",
            image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800",
            url: "https://www.visitcolumbiasc.com/events/",
            label: "FIND LOCAL EVENTS"
        },
        {
            id: "p11", category: "Read", title: "The Food Edit",
            description: "Recipes, restaurant inspiration and food ideas worth saving.",
            image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800",
            url: "https://www.bonappetit.com/",
            label: "READ BON APPÉTIT"
        },
        {
            id: "p12", category: "Explore", title: "A Weekend in Columbia",
            description: "Find restaurants, neighborhoods and ideas for exploring the city.",
            image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800",
            url: "https://www.experiencecolumbiasc.com/",
            label: "EXPLORE COLUMBIA"
        }
    ]
};

const allItems = Object.values(content).flat();
const homeItems = ["r3", "d2", "m1", "s2", "p7", "h1"];

const gridIds = {
    move: "moveGrid",
    daily: "dailyGrid",
    recipes: "recipesGrid",
    spaces: "spacesGrid",
    holiday: "holidayGrid",
    drop: "dropGrid"
};

let activeFilters = {
    move: "all",
    daily: "all",
    recipes: "all",
    spaces: "all",
    drop: "all"
};

let savedItems = JSON.parse(localStorage.getItem("everydayEditSaved") || "[]");

function getItem(id) {
    return allItems.find(item => item.id === id);
}

function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 1900);
}

function isSaved(id) {
    return savedItems.includes(id);
}

function toggleSave(id) {
    if (isSaved(id)) {
        savedItems = savedItems.filter(item => item !== id);
        showToast("Removed from your saved items");
    } else {
        savedItems.push(id);
        showToast("Added to your saved items ♡");
    }

    localStorage.setItem("everydayEditSaved", JSON.stringify(savedItems));
    renderSaved();

    document.querySelectorAll(`[data-save="${id}"]`).forEach(button => {
        button.classList.toggle("saved", isSaved(id));
        button.textContent = isSaved(id) ? "♥" : "♡";
        button.setAttribute("aria-label", isSaved(id) ? "Remove from saved" : "Save item");
    });
}

function makeCard(item) {
    const saved = isSaved(item.id);

    return `
        <article class="edit-card">
            <div class="card-image">
                <img src="${item.image}" alt="${item.title}" loading="lazy">
                <span class="card-category">${item.category}</span>
                <button class="save-button ${saved ? "saved" : ""}"
                    data-save="${item.id}"
                    aria-label="${saved ? "Remove from saved" : "Save item"}">
                    ${saved ? "♥" : "♡"}
                </button>
            </div>
            <div class="card-content">
                <span class="card-meta">${item.time || "THE EVERYDAY EDIT"}</span>
                <h3>${item.title}</h3>
                <p>${item.description}</p>
                ${
                    item.ingredients
                    ? `<button class="card-link" data-recipe="${item.id}">VIEW RECIPE ↗</button>`
                    : `<a class="card-link" href="${item.url}" target="_blank" rel="noopener noreferrer">${item.label || "EXPLORE ↗"} ↗</a>`
                }
            </div>
        </article>
    `;
}

function renderGrid(category, filter = "all") {
    const grid = document.getElementById(gridIds[category]);
    if (!grid) return;

    const items = content[category].filter(item =>
        filter === "all" || item.category === filter
    );

    grid.innerHTML = items.length
        ? items.map(makeCard).join("")
        : "<p>No items found in this category yet.</p>";
}

function renderHome() {
    const grid = document.getElementById("homeGrid");
    grid.innerHTML = homeItems.map(id => makeCard(getItem(id))).join("");
}

function renderSaved() {
    const grid = document.getElementById("savedGrid");
    const empty = document.getElementById("emptySaved");
    const items = savedItems.map(getItem).filter(Boolean);

    document.getElementById("savedCount").textContent = `(${items.length})`;
    grid.innerHTML = items.map(makeCard).join("");
    empty.style.display = items.length ? "none" : "block";
}

function renderAll() {
    Object.keys(gridIds).forEach(category => {
        renderGrid(category, activeFilters[category]);
    });
    renderHome();
    renderSaved();
}

function navigate(page) {
    document.querySelectorAll(".page").forEach(section => {
        section.classList.remove("active");
    });

    const target = document.getElementById(page);
    if (target) target.classList.add("active");

    document.querySelectorAll(".main-nav button").forEach(button => {
        button.classList.toggle("active-nav", button.dataset.page === page);
    });

    document.getElementById("mainNav").classList.remove("open");
    window.scrollTo({ top: 0, behavior: "smooth" });
}

// NAVIGATION
document.addEventListener("click", event => {
    const pageButton = event.target.closest("[data-page]");
    if (pageButton) {
        navigate(pageButton.dataset.page);
    }

    const saveButton = event.target.closest("[data-save]");
    if (saveButton) {
        toggleSave(saveButton.dataset.save);
    }

    const recipeButton = event.target.closest("[data-recipe]");
    if (recipeButton) {
        openRecipe(recipeButton.dataset.recipe);
    }

    const quizButton = event.target.closest("[data-quiz]");
    if (quizButton) {
        openQuiz(quizButton.dataset.quiz);
    }

    const filterButton = event.target.closest(".filter-button");
    if (filterButton) {
        const group = filterButton.closest("[data-filter-group]");
        if (!group) return;

        const category = group.dataset.filterGroup;
        activeFilters[category] = filterButton.dataset.filter;

        group.querySelectorAll(".filter-button").forEach(button => {
            button.classList.remove("selected");
        });

        filterButton.classList.add("selected");
        renderGrid(category, activeFilters[category]);
    }
});

document.getElementById("menuToggle").addEventListener("click", () => {
    document.getElementById("mainNav").classList.toggle("open");
});

// SEARCH
const searchPanel = document.getElementById("searchPanel");

document.getElementById("searchToggle").addEventListener("click", () => {
    searchPanel.classList.toggle("open");
    document.getElementById("siteSearch").focus();
});

document.getElementById("searchClose").addEventListener("click", () => {
    searchPanel.classList.remove("open");
});

document.getElementById("siteSearch").addEventListener("input", event => {
    const term = event.target.value.toLowerCase().trim();
    const results = document.getElementById("searchResults");

    if (!term) {
        results.innerHTML = "";
        return;
    }

    const matches = allItems.filter(item =>
        `${item.title} ${item.description} ${item.category}`.toLowerCase().includes(term)
    );

    results.innerHTML = matches.length
        ? matches.slice(0, 10).map(item =>
            `<a class="search-result" href="${item.url || "#"}" ${
                item.url ? 'target="_blank" rel="noopener noreferrer"' : ""
            }><strong>${item.title}</strong> — ${item.category}</a>`
        ).join("")
        : "<p>No results found. Try another search.</p>";
});

// RECIPE DETAILS
function openRecipe(id) {
    const recipe = getItem(id);
    if (!recipe) return;

    document.getElementById("recipeDetails").innerHTML = `
        <p class="eyebrow">${recipe.category} / ${recipe.time}</p>
        <h2>${recipe.title}</h2>
        <img src="${recipe.image}" alt="${recipe.title}" style="width:100%;max-height:270px;object-fit:cover;">
        <p>${recipe.description}</p>
        <h3>What you'll need</h3>
        <ul>${recipe.ingredients.map(item => `<li>${item}</li>`).join("")}</ul>
        <h3>Let's make it</h3>
        <ol>${recipe.instructions.map(item => `<li>${item}</li>`).join("")}</ol>
        <button class="dark-button" data-save="${recipe.id}">
            ${isSaved(recipe.id) ? "♥ SAVED" : "♡ SAVE THIS RECIPE"}
        </button>
        <p><a class="card-link" href="${recipe.url}" target="_blank" rel="noopener noreferrer">EXPLORE MORE RECIPES ↗</a></p>
    `;

    document.getElementById("recipeModal").classList.add("open");
}

document.getElementById("recipeClose").addEventListener("click", () => {
    document.getElementById("recipeModal").classList.remove("open");
});

// QUIZZES
const quizzes = {
    mood: {
        title: "What's the mood today?",
        questions: [
            { q: "How much energy are we working with?", a: ["Full of energy", "A little tired", "Somewhere in between"] },
            { q: "What sounds the most fun?", a: ["Trying something new", "Staying cozy", "Getting out of the house"] },
            { q: "Pick your ideal little treat.", a: ["A fun outfit", "Something delicious", "A new experience"] }
        ],
        results: [
            ["move", "Your active era", "Try a new workout, go for a walk or find a movement class. A little activity might be just what the day needs."],
            ["cozy", "Your cozy era", "Make a favorite recipe, put on a movie and enjoy a slower day."],
            ["explore", "Your out-and-about era", "Find somewhere new to visit, make plans with a friend or explore something happening nearby."]
        ]
    },
    workout: {
        title: "Find your workout mood",
        questions: [
            { q: "What kind of movement sounds best?", a: ["Slow and controlled", "Strong and challenging", "Outside and moving"] },
            { q: "How much time do you have?", a: ["15–20 minutes", "30–45 minutes", "An hour or more"] },
            { q: "What are you looking for?", a: ["A little reset", "A strength session", "Fresh air and a change of scenery"] }
        ],
        results: [
            ["Pilates", "Your next move: Pilates", "Try a short Pilates flow or mat workout. Search for a session that fits the time you have."],
            ["Strength", "Your next move: Strength", "Try a full-body or focused strength workout with a routine that matches your experience."],
            ["Running", "Your next move: Get outside", "Try a walk, jog or outdoor movement session. Pick a comfortable pace and enjoy being outside."]
        ]
    },
    outfit: {
        title: "What should I wear?",
        questions: [
            { q: "What's the plan?", a: ["Casual everyday plans", "Dinner or date night", "A night out with friends", "Game day"] },
            { q: "Choose your starting point.", a: ["My favorite jeans", "A statement piece", "Something comfortable", "Team colors"] },
            { q: "Pick the finishing touch.", a: ["Simple jewelry", "A fun bag", "A great pair of shoes", "A jacket or layer"] }
        ],
        results: [
            ["Everyday", "Your look: Everyday elevated", "Start with denim, a great basic and a few accessories. Browse the Everyday filter for inspiration."],
            ["Date Night", "Your look: Dinner plans", "Choose a fun silhouette, a statement detail and shoes that make the outfit feel special."],
            ["Girls Night", "Your look: Going out", "Try a statement top, a fun accessory and an outfit that feels like you."],
            ["Game Day", "Your look: Game day style", "Build around your team colors and add a comfortable layer."]
        ]
    },
    fridge: {
        title: "What's in your fridge?",
        questions: [
            { q: "What do you have as a base?", a: ["Rice or grains", "Pasta", "Bread or tortillas", "Just vegetables"] },
            { q: "Choose a protein.", a: ["Chicken", "Eggs", "Beans or chickpeas", "Greek yogurt or cheese"] },
            { q: "What sounds good?", a: ["A fresh bowl", "Something warm and cozy", "A quick snack or light meal"] }
        ],
        results: [
            ["Bowl night", "Make a colorful bowl", "Combine your grains with your protein, chopped vegetables and a simple dressing."],
            ["Pasta night", "Make a quick pasta", "Use pasta as your base, add vegetables and protein, and finish with olive oil or a simple sauce."],
            ["Something fresh", "Make a fridge-clean-out plate", "Use your vegetables, bread or tortillas and protein to make a snack plate, wrap or salad."]
        ]
    },
    space: {
        title: "Find your interior style",
        questions: [
            { q: "Pick a room that catches your eye.", a: ["Colorful and collected", "Light and airy", "Warm and cozy", "Clean and modern"] },
            { q: "What detail matters most?", a: ["Artwork and objects", "Natural light", "Textures and layers", "Interesting furniture"] },
            { q: "Choose a weekend project.", a: ["Create a gallery wall", "Bring in fresh flowers", "Style a cozy corner", "Rearrange the furniture"] }
        ],
        results: [
            ["Eclectic", "Your style: Collected eclectic", "Mix art, patterns, vintage finds and personal pieces. Your space should tell a story."],
            ["Airy", "Your style: Light and natural", "Think natural textures, bright rooms, plants and a few colorful accents."],
            ["Cozy", "Your style: Warm and layered", "Layer fabrics, add warm lighting and create spaces that invite you to slow down."],
            ["Modern", "Your style: Modern with character", "Try interesting shapes, thoughtful furniture and a mix of statement pieces."]
        ]
    }
};

let currentQuiz = null;
let quizAnswers = [];

function openQuiz(name) {
    currentQuiz = quizzes[name];
    if (!currentQuiz) return;

    quizAnswers = [];
    document.getElementById("quizTitle").textContent = currentQuiz.title;
    document.getElementById("quizEyebrow").textContent = "THE EVERYDAY EDIT QUIZ";
    document.getElementById("quizModal").classList.add("open");
    renderQuiz();
}

function renderQuiz() {
    const body = document.getElementById("quizBody");

    body.innerHTML = currentQuiz.questions.map((question, index) => `
        <div class="quiz-question">
            <h3>${index + 1}. ${question.q}</h3>
            ${question.a.map((answer, answerIndex) => `
                <button class="quiz-option ${quizAnswers[index] === answerIndex ? "chosen" : ""}"
                    data-question="${index}" data-answer="${answerIndex}">
                    ${answer}
                </button>
            `).join("")}
        </div>
    `).join("") + `
        <button class="dark-button" id="quizSubmit">
            SHOW MY RESULT ↗
        </button>
        <p id="quizMessage" class="small-note" style="padding:12px 0 0"></p>
    `;

    body.querySelectorAll("[data-question]").forEach(button => {
        button.addEventListener("click", () => {
            const questionIndex = Number(button.dataset.question);
            quizAnswers[questionIndex] = Number(button.dataset.answer);
            renderQuiz();
        });
    });

    document.getElementById("quizSubmit").addEventListener("click", showQuizResult);
}

function showQuizResult() {
    if (quizAnswers.length !== currentQuiz.questions.length ||
        quizAnswers.some(answer => answer === undefined)) {
        document.getElementById("quizMessage").textContent =
            "Answer each question to see your result!";
        return;
    }

    const counts = {};
    quizAnswers.forEach(answer => {
        counts[answer] = (counts[answer] || 0) + 1;
    });

    const winningAnswer = Number(
        Object.keys(counts).sort((a, b) => counts[b] - counts[a])[0]
    );

    const result = currentQuiz.results[winningAnswer] ||
        currentQuiz.results[winningAnswer % currentQuiz.results.length];

    document.getElementById("quizBody").innerHTML = `
        <div class="quiz-result">
            <p class="eyebrow">YOUR EVERYDAY EDIT RESULT</p>
            <h2>${result[1]}</h2>
            <p>${result[2]}</p>
            <p>Use this as a little starting point for your next idea.</p>
        </div>
        <button class="dark-button" id="quizAgain" style="margin-top:20px">
            TAKE IT AGAIN
        </button>
        <button class="outline-button" id="quizDone" style="margin:10px">
            DONE
        </button>
    `;

    document.getElementById("quizAgain").addEventListener("click", () => {
        quizAnswers = [];
        renderQuiz();
    });

    document.getElementById("quizDone").addEventListener("click", () => {
        document.getElementById("quizModal").classList.remove("open");
    });
}

document.getElementById("quizClose").addEventListener("click", () => {
    document.getElementById("quizModal").classList.remove("open");
});

document.getElementById("quizModal").addEventListener("click", event => {
    if (event.target.id === "quizModal") {
        event.currentTarget.classList.remove("open");
    }
});

document.getElementById("recipeModal").addEventListener("click", event => {
    if (event.target.id === "recipeModal") {
        event.currentTarget.classList.remove("open");
    }
});

// INITIALIZE WEBSITE
renderAll();
