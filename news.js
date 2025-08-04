const API_KEY = "1d3a0eefa97b499d8fbc4ee93eeb40b7";
const url = "https://newsapi.org/v2/everything?q=";

// Fetch default news when the page loads
window.addEventListener("load", () => fetchNews("India"));

function reload() {
    window.location.reload();
}

async function fetchNews(query) {
    const res = await fetch(`${url}${query}&apiKey=${API_KEY}`);
    const data = await res.json();
    bindData(data.articles);
}

function bindData(articles) {
    const cardsContainer = document.getElementById("cards-container");
    const newsCardTemplate = document.getElementById("template-news-card");

    // Clear old cards
    cardsContainer.innerHTML = "";

    articles.forEach((article) => {
        if (!article.urlToImage) return; // Skip articles without an image

        const cardClone = newsCardTemplate.content.cloneNode(true);
        fillDataInCard(cardClone, article);
        cardsContainer.appendChild(cardClone);
    });
}

function fillDataInCard(cardClone, article) {
    const newsImg = cardClone.querySelector("#news-img");
    const newsTitle = cardClone.querySelector("#news-title");
    const newsSource = cardClone.querySelector("#news-source");
    const newsDesc = cardClone.querySelector("#news-desc");

    newsImg.src = article.urlToImage;
    newsTitle.innerHTML = article.title;
    newsDesc.innerHTML = article.description;

    const date = new Date(article.publishedAt).toLocaleString("en-US", {
        timeZone: "Asia/Jakarta",
    });

    newsSource.innerHTML = `${article.source.name} · ${date}`;

    // Add click event to open article in a new tab
    cardClone.firstElementChild.addEventListener("click", () => {
        window.open(article.url, "_blank");
    });
}

let curSelectedNav = null;

function onNavItemClick(id) {
    fetchNews(id);
    const navItem = document.getElementById(id);

    // Remove active class from previous nav
    curSelectedNav?.classList.remove("active");

    // Add active class to current nav
    curSelectedNav = navItem;
    curSelectedNav.classList.add("active");
}

// Add click listeners to all nav items
document.querySelectorAll(".nav-item").forEach(item => {
    item.addEventListener("click", () => onNavItemClick(item.id));
});

const searchButton = document.getElementById("search-button");
const searchText = document.getElementById("search-text");

// Handle search button click
searchButton.addEventListener("click", () => {
    const query = searchText.value.trim();
    if (!query) return; // Don’t search if input is empty
    fetchNews(query);

    // Remove active state from nav
    curSelectedNav?.classList.remove("active");
    curSelectedNav = null;
});
