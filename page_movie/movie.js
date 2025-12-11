const apiKey = "aa399814";
const box = document.getElementById("details-films");

// récupérer l'id dans l'URL
const params = new URLSearchParams(location.search);
const id = params.get("id");

// appeler l'API
fetch("https://www.omdbapi.com/?apikey=" + apiKey + "&i=" + id)
  .then(function(reponse) {
    return reponse.json();
  })
  .then(function(film) {

    // afficher les infos du film
    box.innerHTML =
      "<h2>" + film.Title + "</h2>" +
      "<img src='" + film.Poster + "'>" +
      "<p>Année : " + film.Year + "</p>" +
      "<p>Genre : " + film.Genre + "</p>" +
      "<p>Acteurs : " + film.Actors + "</p>" +
      "<p>Réalisateur : " + film.Director + "</p>" +
      "<p>Résumé : " + film.Plot + "</p>";
  });
