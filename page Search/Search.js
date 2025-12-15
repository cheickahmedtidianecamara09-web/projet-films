const apiKey = "aa399814";
const input = document.getElementById("search-input");
const box = document.getElementById("films");


function searchMovies() {
    const search = input.value.trim();

    if (search === "") {
        box.innerHTML = "<p>Écris quelque chose pour chercher un film.</p>";
        return;
    }

    fetch(`https://www.omdbapi.com/?apikey=${apiKey}&s=${search}`)
        .then(res => res.json())
        .then(data => {

    box.innerHTML = ""; 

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

     } else {
     box.innerHTML = "<p>Aucun film trouvé.</p>";
            }
        });
}

let debounceTimeout;


input.addEventListener("input", () => {
    clearTimeout(debounceTimeout);  
    debounceTimeout = setTimeout(searchMovies, 300); 
});


