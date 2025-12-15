const apiKey = "aa399814";
const input = document.getElementById("search-input");
const box = document.getElementById("films");
const loadMoreBtn = document.getElementById("load-more");

let page = 1;
let currentSearch = "";


function searchMovies(reset = false) {
    const search = input.value.trim();

if (search === "") {
        box.innerHTML = "<p>Écris quelque chose pour chercher un film.</p>";
        loadMoreBtn.style.display = "none";
        return;
 }


 if (reset) {
        page = 1;
        box.innerHTML = "";
        currentSearch = search;
 }

fetch(`https://www.omdbapi.com/?apikey=${apiKey}&s=${currentSearch}&page=${page}`)
        .then(res => res.json())
        .then(data => {

 if (data.Response === "True") {
data.Search.forEach(movie => {
box.innerHTML += `
    <div class="film-card">
    <h3>${movie.Title}</h3>
    <p>${movie.Year}</p>
    <img src="${movie.Poster}">
    <br>
    <a href="../page_movie/movie.html?id=${movie.imdbID}" class="btn">
    En savoir plus
    </a>
     </div>
      `;
});

loadMoreBtn.style.display = "block";
 } else {
    if (page === 1) {
box.innerHTML = "<p>Aucun film trouvé.</p>";
    }
 loadMoreBtn.style.display = "none";
  }
        });
}


  let debounceTimeout;
input.addEventListener("input", () => {
    clearTimeout(debounceTimeout);
    debounceTimeout = setTimeout(() => {
        searchMovies(true);
    }, 300);
});


loadMoreBtn.addEventListener("click", () => {
    page++;
    searchMovies();
});
