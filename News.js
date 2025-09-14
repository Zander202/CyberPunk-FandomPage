// ===== CYBERPUNK NEWS DATA =====
const cyberpunkNews = [
    {
        title: "Cyberpunk 2077: Phantom Liberty Expansion Breaks Sales Records",
        description: "CD Projekt RED's latest expansion has sold over 5 million copies in its first week. Keanu Reeves returns as Johnny Silverhand in this thrilling spy-thriller adventure.",
        url: "https://www.cyberpunk.net/phantom-liberty",
        source: { name: "Gaming Weekly" },
        publishedAt: new Date().toISOString(),
        urlToImage: "cyberpunk1.jpg"
    },
    {
        title: "Next-Gen Ray Tracing Technology Transforms Night City",
        description: "Real-time ray tracing brings stunning reflections and lighting effects throughout Night City, creating the most immersive cyberpunk experience yet.",
        url: "https://www.nvidia.com/cyberpunk-rtx",
        source: { name: "TechFuture" },
        publishedAt: new Date(Date.now() - 3600000).toISOString(),
        urlToImage: "cyberpunk2.jpg"
    },
    {
        title: "Cyberpunk 2077 Modding Community Creates Stunning Overhauls",
        description: "The passionate modding community continues to push boundaries with comprehensive graphics and gameplay upgrades that transform the Night City experience.",
        url: "https://www.nexusmods.com/cyberpunk2077",
        source: { name: "ModDB" },
        publishedAt: new Date(Date.now() - 7200000).toISOString(),
        urlToImage: "cyberpunk3.jpg"
    },
    {
        title: "CD Projekt RED Announces Future Cyberpunk Projects",
        description: "Studio confirms multiple new Cyberpunk games and universe expansions are currently in development using Unreal Engine 5.",
        url: "https://www.cdprojektred.com/future-projects",
        source: { name: "Game Developer" },
        publishedAt: new Date(Date.now() - 10800000).toISOString(),
        urlToImage: "cyberpunk4.jpg"
    },
    {
        title: "Night City Wire: Behind the Scenes of Game Development",
        description: "Exclusive interviews with developers reveal the intricate process behind creating Cyberpunk's immersive dystopian world and complex character narratives.",
        url: "https://www.cyberpunk.net/night-city-wire",
        source: { name: "Game Informer" },
        publishedAt: new Date(Date.now() - 14400000).toISOString(),
        urlToImage: "cyberpunk5.jpg"
    },
    {
        title: "Cyberpunk 2077 Soundtrack Wins International Music Awards",
        description: "The game's electronic soundtrack, featuring artists like Samurai and Kerry Eurodyne, wins multiple awards for excellence in gaming audio design.",
        url: "https://music.cyberpunk.net/awards",
        source: { name: "Music Gaming" },
        publishedAt: new Date(Date.now() - 18000000).toISOString(),
        urlToImage: "cyberpunk6.jpg"
    },
    {
        title: "Virtual Reality Support Coming to Cyberpunk 2077",
        description: "Industry rumors suggest CD Projekt RED is working on full VR support for Cyberpunk 2077, potentially revolutionizing open-world VR gaming.",
        url: "Images/cyberpunk6.jpg",
        source: { name: "VR Today" },
        publishedAt: new Date(Date.now() - 21600000).toISOString(),
        urlToImage: "cyberpunk7.jpg"
    },
    {
        title: "Cyberpunk 2077 Esports Tournament Announced",
        description: "A major competitive tournament featuring custom game modes and substantial prize pools has been officially announced for professional players.",
        url: "https://esports.cyberpunk.net/tournament",
        source: { name: "Esports Central" },
        publishedAt: new Date(Date.now() - 25200000).toISOString(),
        urlToImage: "cyberpunk8.jpg"
    },
    {
        title: "New DLC Content Expands Night City's Underground",
        description: "Fresh downloadable content explores the hidden underground networks beneath Night City, introducing new factions and storylines.",
        url: "https://www.cyberpunk.net/underground-dlc",
        source: { name: "IGN Gaming" },
        publishedAt: new Date(Date.now() - 28800000).toISOString(),
        urlToImage: "cyberpunk9.jpg"
    },
    {
        title: "Cyberpunk Anime Series Gets Second Season Renewal",
        description: "Following the success of Cyberpunk: Edgerunners, Netflix announces a second season exploring new characters in the Cyberpunk universe.",
        url: "https://www.netflix.com/cyberpunk-edgerunners-s2",
        source: { name: "Entertainment Weekly" },
        publishedAt: new Date(Date.now() - 32400000).toISOString(),
        urlToImage: "cyberpunk10.jpg"
    }
];

// ===== UTILITY FUNCTIONS =====
function formatDate(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffHours = Math.floor(diffTime / (1000 * 60 * 60));

    if (diffHours < 1) return "Just now";
    if (diffHours < 24) return `${diffHours}h ago`;
    return date.toLocaleDateString();
}

function createNewsCard(article, index) {
    return `
        <article class="news-card fade-in" style="animation-delay: ${index * 0.1}s">
            <img src="${article.urlToImage}" alt="${article.title}" class="news-image" 
                 onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=300&fit=crop';">
            <div class="news-content">
                <a href="${article.url}" class="news-title" target="_blank">${article.title}</a>
                <div class="news-meta">
                    <span class="news-source">${article.source.name}</span>
                    <span class="news-date">${formatDate(article.publishedAt)}</span>
                </div>
                <p class="news-description">${article.description}</p>
                <a href="${article.url}" class="read-more" target="_blank">Read Full Article →</a>
            </div>
        </article>
    `;
}

function updateStats() {
    const articleCount = document.getElementById('article-count');
    const lastUpdated = document.getElementById('last-updated');
    
    if (articleCount) {
        articleCount.textContent = cyberpunkNews.length;
    }
    if (lastUpdated) {
        lastUpdated.textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
}

function loadNews() {
    console.log('Loading news...');
    
    const loading = document.getElementById('loading');
    const newsContainer = document.getElementById('news-container');
    const errorContainer = document.getElementById('error-container');

    if (!loading || !newsContainer) {
        console.error('Missing news container elements');
        return;
    }

    // Show loading
    loading.style.display = 'flex';
    newsContainer.innerHTML = '';
    if (errorContainer) {
        errorContainer.innerHTML = '';
    }

    // Simulate loading time
    setTimeout(() => {
        try {
            console.log('Rendering news articles...');
            
            // Shuffle and display articles
            const shuffledNews = [...cyberpunkNews]
                .sort(() => Math.random() - 0.5)
                .slice(0, 8); // Show 8 articles

            const newsHTML = shuffledNews.map((article, index) => createNewsCard(article, index)).join('');
            newsContainer.innerHTML = newsHTML;

            // Update stats
            updateStats();
            
            // Hide loading
            loading.style.display = 'none';
            
            console.log('News loaded successfully');

        } catch (error) {
            console.error('Error rendering news:', error);
            loading.style.display = 'none';
            
            if (errorContainer) {
                errorContainer.innerHTML = `
                    <div class="error-message">
                        <h3>⚠️ News Display Error</h3>
                        <p>Something went wrong while displaying the news. Please refresh the page.</p>
                        <button onclick="loadNews()" class="retry-btn">Try Again</button>
                    </div>
                `;
            }
        }
    }, 1200); // 1.2 second loading simulation
}

// ===== NAVBAR FUNCTIONALITY =====
function initializeNavbar() {
    let lastScrollTop = 0;
    const navbar = document.querySelector('.navbar');

    if (!navbar) return;

    window.addEventListener("scroll", function () {
        let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        if (scrollTop > lastScrollTop) {
            navbar.classList.add("navbar-hidden");
            navbar.classList.remove("navbar-visible");
        } else {
            navbar.classList.remove("navbar-hidden");
            navbar.classList.add("navbar-visible");
        }

        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    });
}

// ===== SEARCH FUNCTIONALITY =====
function initializeSearch() {
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn');
    
    if (searchInput && searchBtn) {
        const performSearch = () => {
            const query = searchInput.value.toLowerCase().trim();
            if (!query) {
                loadNews(); // Show all news if empty search
                return;
            }
            
            console.log('Searching for:', query);
            
            const filteredNews = cyberpunkNews.filter(article => 
                article.title.toLowerCase().includes(query) ||
                article.description.toLowerCase().includes(query) ||
                article.source.name.toLowerCase().includes(query)
            );
            
            const newsContainer = document.getElementById('news-container');
            if (newsContainer) {
                if (filteredNews.length === 0) {
                    newsContainer.innerHTML = `
                        <div class="no-results">
                            <h3>No articles found for "${query}"</h3>
                            <p>Try a different search term or browse all articles</p>
                            <button onclick="searchInput.value=''; loadNews();" class="clear-search-btn">Show All Articles</button>
                        </div>
                    `;
                } else {
                    const newsHTML = filteredNews.map((article, index) => createNewsCard(article, index)).join('');
                    newsContainer.innerHTML = newsHTML;
                }
            }
        };
        
        searchBtn.addEventListener('click', performSearch);
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }
}

// ===== MAIN INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, initializing news page...');
    
    // Initialize all functionality
    loadNews();
    initializeNavbar();
    initializeSearch();
    
    // Auto-refresh news every 10 minutes
    setInterval(loadNews, 600000);
    
    console.log('News page initialized successfully');
});