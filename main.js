const moviesGrid = document.getElementById('movies-grid');
const ANIME_API = 'https://api.jikan.moe/v4/top/anime';

async function getAnimeData() {
  try {
    const res = await fetch(ANIME_API);
    const data = await res.json();
    displayMedia(data.data.slice(0, 10));
  } catch (error) {
    console.error("Error fetching anime:", error);
  }
}

function displayMedia(items) {
  moviesGrid.innerHTML = '';

  items.forEach((item) => {
    const title = item.title;
    const posterPath = item.images.jpg.image_url;
    const voteAverage = item.score || 0;
    const releaseDate = item.year ? item.year.toString() : 'N/A';

    const cardEl = document.createElement('div');
    cardEl.classList.add('movie-card');

    cardEl.innerHTML = `
      <img src="${posterPath}" alt="${title}">
      <div class="movie-info">
        <h3>${title}</h3>
        <div class="movie-meta">
          <span class="rating"><i class="fa-solid fa-star"></i> ${Number(voteAverage).toFixed(1)}</span>
          <span class="release-date">${releaseDate}</span>
        </div>
      </div>
    `;
    moviesGrid.appendChild(cardEl);
  });
}

getAnimeData();