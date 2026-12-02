const searchForm = document.getElementById("search-form");
const queryInput = document.getElementById("query-input");
const resultsGrid = document.getElementById("results-grid");
const statusText = document.getElementById("status");
const genreButtons = document.querySelectorAll(".genre-btn");
const surpriseBtn = document.getElementById("surprise-btn");

const featuredQueries = [
  "fantasy",
  "science fiction",
  "self help",
  "biography",
  "mystery",
  "history",
  "programming",
  "romance",
];

function setStatus(message) {
  statusText.textContent = message;
}

function truncate(text, maxLength = 140) {
  if (!text) return "No description available yet.";
  return text.length > maxLength ? `${text.slice(0, maxLength)}...` : text;
}

function renderBooks(books) {
  if (!books.length) {
    resultsGrid.innerHTML =
      '<div class="loading">No books matched that search. Try a different keyword.</div>';
    return;
  } 

  resultsGrid.innerHTML = books
    .map((book) => {
      const volumeInfo = book.volumeInfo || {};
      const thumbnail =
        volumeInfo.imageLinks?.thumbnail ||
        "https://via.placeholder.com/180x260?text=No+Cover";
      const title = volumeInfo.title || "Untitled";
      const authors = volumeInfo.authors?.join(", ") || "Unknown author";
      const description = truncate(volumeInfo.description);
      const publishedYear =
        volumeInfo.publishedDate?.slice(0, 4) || "Unknown year";
      const categories = volumeInfo.categories?.[0] || "General";

      return `
        <article class="book-card">
          <img src="${thumbnail}" alt="Cover for ${title}" />
          <div class="book-content">
            <h3 class="book-title">${title}</h3>
            <p class="book-author">${authors}</p>
            <p class="book-desc">${description}</p>
            <p class="book-meta">${categories} • ${publishedYear}</p>
          </div>
        </article>
      `;
    })
    .join("");
}

async function searchBooks(query) {
  const searchTerm = query.trim() || "bestsellers";
  setStatus(`Searching for “${searchTerm}”...`);
  resultsGrid.innerHTML =
    '<div class="loading">Loading fresh recommendations...</div>';

  try {
    const response = await fetch(
      `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(searchTerm)}&maxResults=12&printType=books`,
    );

    if (!response.ok) {
      throw new Error("The book service is unavailable right now.");
    }

    const data = await response.json();
    const books = data.items || [];

    renderBooks(books);
    setStatus(`Showing ${books.length} books for “${searchTerm}”.`);
  } catch (error) {
    resultsGrid.innerHTML =
      '<div class="loading">Unable to load books right now. Please try again later.</div>';
    setStatus(error.message);
  }
}

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  searchBooks(queryInput.value);
});

genreButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const query = button.dataset.query && button.textContent;
    queryInput.value = query;
    searchBooks(query);
  });
});

surpriseBtn.addEventListener("click", () => {
  const randomQuery =
    featuredQueries[Math.floor(Math.random() * featuredQueries.length)];
  queryInput.value = randomQuery;
  searchBooks(randomQuery);
});

document.addEventListener("DOMContentLoaded", () => {
  searchBooks("bestsellers");
});
