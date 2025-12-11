const apiKey = "aa399814";
const filmsContainer = document.getElementById("films");
const loadMoreBtn = document.getElementById("load-more");

let page = 1;

async function getMovies() {
  const response = await fetch(
  `https://www.omdbapi.com/?apikey=${apiKey}&s=love&page=${page}`
  );
 const data = await response.json();

if (data.Response === "True") {
 data.Search.forEach(movie => {
      filmsContainer.innerHTML += `
<div>
 <h3>${movie.Title}</h3>
 <p>Année : ${movie.Year}</p>
<img src="${movie.Poster}" loading="lazy">
 <br>
 <a href="../page_movie/movie.html?id=${movie.imdbID}" class="bouton-ensavoirplus">
 En savoir plus
</a>

</div>
`;
 });
} else {
    filmsContainer.innerHTML += "<p>Plus de films trouvés.</p>";
    loadMoreBtn.disabled = true;
}
}

getMovies();

loadMoreBtn.addEventListener("click", () => {
  page++;
  getMovies();
});
