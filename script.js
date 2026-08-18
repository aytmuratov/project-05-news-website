const articles = [
    {
        id: 1,
        title: "Global Climate Summit Reaches Historic Agreement on Carbon Emissions",
        summary: "World leaders have signed a landmark agreement committing to reduce carbon emissions by 50% before 2035, marking the most ambitious climate pact in history.",
        author: "Sarah Chen",
        date: "2026-08-18",
        category: "world",
        emoji: "🌍",
        gradient: "linear-gradient(135deg, #00b09b, #96c93d)",
        readTime: "6 min",
        featured: true
    },
    {
        id: 2,
        title: "Revolutionary AI Chip Achieves Quantum-Like Processing Speeds",
        summary: "A startup has unveiled a new neuromorphic processor that mimics quantum computing using classical hardware, achieving 10x performance over current GPUs.",
        author: "James Park",
        date: "2026-08-17",
        category: "tech",
        emoji: "🧠",
        gradient: "linear-gradient(135deg, #667eea, #764ba2)",
        readTime: "5 min",
        featured: false
    },
    {
        id: 3,
        title: "Olympic Committee Announces Three New Sports for 2028 Games",
        summary: "Breaking, esports, and climbing have been confirmed as the newest Olympic disciplines, aiming to attract younger global audiences.",
        author: "Maria Lopez",
        date: "2026-08-17",
        category: "sports",
        emoji: "🏅",
        gradient: "linear-gradient(135deg, #f093fb, #f5576c)",
        readTime: "4 min",
        featured: false
    },
    {
        id: 4,
        title: "Tesla Unveils Fully Autonomous Flying Vehicle Prototype",
        summary: "The electric automaker has revealed its first air mobility vehicle, capable of vertical takeoff and fully autonomous 200-mile range flights.",
        author: "Alex Rivera",
        date: "2026-08-16",
        category: "tech",
        emoji: "🚗",
        gradient: "linear-gradient(135deg, #4facfe, #00f2fe)",
        readTime: "5 min",
        featured: false
    },
    {
        id: 5,
        title: "Wall Street Surges as Federal Reserve Signals Rate Cut",
        summary: "Markets rallied to all-time highs after the Fed indicated a 0.5% rate reduction is likely at the next policy meeting, boosting investor confidence.",
        author: "Diana Brooks",
        date: "2026-08-16",
        category: "business",
        emoji: "📈",
        gradient: "linear-gradient(135deg, #a18cd1, #fbc2eb)",
        readTime: "4 min",
        featured: false
    },
    {
        id: 6,
        title: "Blockbuster 'Star Wars: Legacy' Breaks Opening Weekend Records",
        summary: "The latest installment in the Star Wars saga earned $480 million worldwide in its debut weekend, surpassing all previous franchise entries.",
        author: "Tom Harris",
        date: "2026-08-15",
        category: "entertainment",
        emoji: "🎬",
        gradient: "linear-gradient(135deg, #fbc2eb, #a6c1ee)",
        readTime: "3 min",
        featured: false
    },
    {
        id: 7,
        title: "United Nations Peacekeeping Mission Expands in Central Africa",
        summary: "The UN Security Council has approved a significant expansion of peacekeeping forces to address escalating humanitarian concerns in the region.",
        author: "Oscar Kamara",
        date: "2026-08-15",
        category: "world",
        emoji: "🕊️",
        gradient: "linear-gradient(135deg, #ffecd2, #fcb69f)",
        readTime: "7 min",
        featured: false
    },
    {
        id: 8,
        title: "SpaceX Successfully Tests Mars Colony Habitat Module",
        summary: "The private space company has completed its first orbital test of a pressurized habitat designed to house six astronauts on the Martian surface.",
        author: "Emily Zhao",
        date: "2026-08-14",
        category: "tech",
        emoji: "🚀",
        gradient: "linear-gradient(135deg, #0c0c1d, #434371)",
        readTime: "6 min",
        featured: false
    },
    {
        id: 9,
        title: "Premier League Season Opens with Record TV Viewership",
        summary: "The English Premier League season opener drew 8.2 million viewers in the US alone, marking a 40% increase from last year's debut match.",
        author: "Jake Wilson",
        date: "2026-08-14",
        category: "sports",
        emoji: "⚽",
        gradient: "linear-gradient(135deg, #11998e, #38ef7d)",
        readTime: "4 min",
        featured: false
    },
    {
        id: 10,
        title: "Global Supply Chain Crisis Eases as Shipping Routes Stabilize",
        summary: "Major improvements in port logistics and new trade agreements have reduced average shipping delays from 45 days to just 12 days.",
        author: "Priya Sharma",
        date: "2026-08-13",
        category: "business",
        emoji: "🚢",
        gradient: "linear-gradient(135deg, #ee9ca7, #ffdde1)",
        readTime: "5 min",
        featured: false
    },
    {
        id: 11,
        title: "Streaming Wars Heat Up with Major Platform Mergers",
        summary: "Two of the largest streaming services have announced a $30 billion merger, creating a super-platform with over 300 million subscribers worldwide.",
        author: "Nina Patel",
        date: "2026-08-13",
        category: "entertainment",
        emoji: "📺",
        gradient: "linear-gradient(135deg, #c471f5, #fa71cd)",
        readTime: "4 min",
        featured: false
    },
    {
        id: 12,
        title: "Mediterranean Migrant Rescue Operation Saves 200 People",
        summary: "A coalition of European naval vessels rescued over 200 migrants from distressed boats in the Mediterranean Sea overnight.",
        author: "Luca Rossi",
        date: "2026-08-12",
        category: "world",
        emoji: "🛟",
        gradient: "linear-gradient(135deg, #5ee7df, #b490ca)",
        readTime: "5 min",
        featured: false
    },
    {
        id: 13,
        title: "NVIDIA Releases Next-Gen GPU with 4x Performance Gains",
        summary: "The RTX 6090 features groundbreaking chiplet architecture, delivering unprecedented AI and graphics performance for both gamers and researchers.",
        author: "Chris Tanaka",
        date: "2026-08-12",
        category: "tech",
        emoji: "💻",
        gradient: "linear-gradient(135deg, #7f8c8d, #2c3e50)",
        readTime: "5 min",
        featured: false
    },
    {
        id: 14,
        title: "Tour de France Champion Announces Retirement After Record 7 Wins",
        summary: "The cycling legend confirmed their decision to retire from professional racing after dominating the sport for over a decade.",
        author: "Sophie Martin",
        date: "2026-08-11",
        category: "sports",
        emoji: "🚴",
        gradient: "linear-gradient(135deg, #f7971e, #ffd200)",
        readTime: "3 min",
        featured: false
    },
    {
        id: 15,
        title: "Cryptocurrency Market Cap Surpasses $5 Trillion Milestone",
        summary: "Bitcoin and Ethereum lead a historic bull run driven by institutional adoption and new regulatory clarity across major economies.",
        author: "Ryan Foster",
        date: "2026-08-11",
        category: "business",
        emoji: "💰",
        gradient: "linear-gradient(135deg, #f7971e, #ffd200)",
        readTime: "4 min",
        featured: false
    },
    {
        id: 16,
        title: "Grammy Awards to Introduce AI-Generated Music Category",
        summary: "The Recording Academy has announced a new award category specifically for AI-composition, sparking debate about creativity and authorship.",
        author: "Lisa Monroe",
        date: "2026-08-10",
        category: "entertainment",
        emoji: "🎵",
        gradient: "linear-gradient(135deg, #e44d26, #f16529)",
        readTime: "4 min",
        featured: false
    },
    {
        id: 17,
        title: "Record Heatwave Grips Southeast Asia for Third Consecutive Week",
        summary: "Temperatures have exceeded 45°C in multiple countries, prompting emergency measures and raising concerns about climate change impacts on vulnerable populations.",
        author: "Tan Wei Li",
        date: "2026-08-10",
        category: "world",
        emoji: "🌡️",
        gradient: "linear-gradient(135deg, #fc4a1a, #f7b733)",
        readTime: "6 min",
        featured: false
    },
    {
        id: 18,
        title: "Apple Announces Neural Interface Headset for 2027 Release",
        summary: "The tech giant revealed plans for a brain-computer interface wearable that can interpret neural signals for hands-free device control.",
        author: "David Kim",
        date: "2026-08-09",
        category: "tech",
        emoji: "🎧",
        gradient: "linear-gradient(135deg, #2193b0, #6dd5ed)",
        readTime: "5 min",
        featured: false
    }
];

let currentCategory = "all";

function getBreakingNews() {
    return articles.slice(0, 6).map(a => a.title);
}

function formatDate(dateStr) {
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

function renderTicker() {
    const ticker = document.getElementById("tickerContent");
    const headlines = getBreakingNews();
    ticker.innerHTML = headlines.map(h => `<span>⚡ ${h}</span>`).join("") + headlines.map(h => `<span>⚡ ${h}</span>`).join("");
}

function renderHero() {
    const hero = document.getElementById("heroSection");
    const featured = articles.filter(a => a.featured).slice(0, 3);
    const main = featured[0] || articles[0];
    const side = featured.slice(1, 3);

    hero.innerHTML = `
        <div class="hero-main" onclick="openArticle(${main.id})">
            <div class="hero-image" style="background:${main.gradient}">${main.emoji}</div>
            <div class="hero-content">
                <span class="category-badge">${main.category}</span>
                <h2>${main.title}</h2>
                <p>${main.summary}</p>
                <div class="hero-meta">
                    <span class="article-author">${main.author}</span>
                    <span>${formatDate(main.date)}</span>
                    <span>${main.readTime} read</span>
                </div>
            </div>
        </div>
        <div class="hero-sidebar">
            ${side.length ? side.map(a => `
                <div class="hero-sidebar-card" onclick="openArticle(${a.id})">
                    <div class="sidebar-image" style="background:${a.gradient}">${a.emoji}</div>
                    <span class="category-badge">${a.category}</span>
                    <h3>${a.title}</h3>
                    <div class="meta">${a.author} &middot; ${a.readTime} read</div>
                </div>
            `).join("") : `
                <div class="hero-sidebar-card" onclick="openArticle(${articles[1].id})">
                    <div class="sidebar-image" style="background:${articles[1].gradient}">${articles[1].emoji}</div>
                    <span class="category-badge">${articles[1].category}</span>
                    <h3>${articles[1].title}</h3>
                    <div class="meta">${articles[1].author} &middot; ${articles[1].readTime} read</div>
                </div>
                <div class="hero-sidebar-card" onclick="openArticle(${articles[2].id})">
                    <div class="sidebar-image" style="background:${articles[2].gradient}">${articles[2].emoji}</div>
                    <span class="category-badge">${articles[2].category}</span>
                    <h3>${articles[2].title}</h3>
                    <div class="meta">${articles[2].author} &middot; ${articles[2].readTime} read</div>
                </div>
            `}
        </div>
    `;
}

function renderArticles(filter = "", category = "all") {
    const grid = document.getElementById("articlesGrid");
    let filtered = articles.filter(a => !a.featured);

    if (category !== "all") {
        filtered = articles.filter(a => a.category === category);
    }

    if (filter) {
        const q = filter.toLowerCase();
        filtered = filtered.filter(a =>
            a.title.toLowerCase().includes(q) ||
            a.summary.toLowerCase().includes(q) ||
            a.author.toLowerCase().includes(q) ||
            a.category.toLowerCase().includes(q)
        );
    }

    if (filtered.length === 0) {
        grid.innerHTML = `<div class="no-results">No articles found. Try a different search or category.</div>`;
        return;
    }

    grid.innerHTML = filtered.map(a => `
        <div class="article-card" onclick="openArticle(${a.id})">
            <div class="article-image" style="background:${a.gradient}">${a.emoji}</div>
            <div class="article-body">
                <span class="category-badge">${a.category}</span>
                <h3>${a.title}</h3>
                <p>${a.summary}</p>
                <div class="article-meta">
                    <span class="article-author">${a.author}</span>
                    <span>${formatDate(a.date)} &middot; ${a.readTime}</span>
                </div>
            </div>
        </div>
    `).join("");
}

function openArticle(id) {
    const a = articles.find(x => x.id === id);
    if (!a) return;
    alert(`📰 ${a.title}\n\nBy ${a.author} | ${formatDate(a.date)} | ${a.readTime} read\n\n${a.summary}`);
}

function initTabs() {
    const tabs = document.getElementById("categoryTabs");
    tabs.addEventListener("click", (e) => {
        if (!e.target.classList.contains("tab")) return;
        tabs.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
        e.target.classList.add("active");
        currentCategory = e.target.dataset.category;
        const query = document.getElementById("searchInput").value;
        renderArticles(query, currentCategory);
    });
}

function initSearch() {
    const input = document.getElementById("searchInput");
    const btn = document.getElementById("searchBtn");

    const doSearch = () => {
        renderArticles(input.value, currentCategory);
    };

    btn.addEventListener("click", doSearch);
    input.addEventListener("keyup", (e) => {
        if (e.key === "Enter") doSearch();
    });
    input.addEventListener("input", doSearch);
}

document.addEventListener("DOMContentLoaded", () => {
    renderTicker();
    renderHero();
    renderArticles();
    initTabs();
    initSearch();
});
