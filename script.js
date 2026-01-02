const API_KEY = "44cabb3195cf4432ba668850df96c87a";
const newsContainer = document.getElementById("newsContainer");

// Load default news
window.onload = () => {
  getNews("technology");
};

// Fetch news by category
async function getNews(category) {
  newsContainer.innerHTML = "<h2>Loading...</h2>";

  try {
    const url = `https://newsapi.org/v2/top-headlines?country=in&category=${category}&apiKey=${API_KEY}`;
    const res = await fetch(url);
    const data = await res.json();

    displayNews(data.articles);
  } catch (error) {
    newsContainer.innerHTML = "<h2>Error loading news</h2>";
  }
}

// Search news
async function searchNews() {
  const query = document.getElementById("searchInput").value.trim();
  if (!query) return;

  newsContainer.innerHTML = "<h2>Searching...</h2>";

  try {
    const url = `https://newsapi.org/v2/everything?q=${query}&apiKey=${API_KEY}`;
    const res = await fetch(url);
    const data = await res.json();

    displayNews(data.articles);
  } catch (error) {
    newsContainer.innerHTML = "<h2>Error loading search results</h2>";
  }
}

// Display news cards
function displayNews(articles) {
  newsContainer.innerHTML = "";

  if (!articles || articles.length === 0) {
    newsContainer.innerHTML = "<h2>No news found</h2>";
    return;
  }

  articles.forEach(article => {
    const card = document.createElement("div");
    card.className = "news-card";

    card.innerHTML = `
      <img src="${article.urlToImage || 'https://via.placeholder.com/300'}" />
      <div class="news-content">
        <h3>${article.title}</h3>
        <p>${article.description || "No description available"}</p>
        <a href="${article.url}" target="_blank">Read More →</a>
      </div>
    `;

    newsContainer.appendChild(card);
  });
}
