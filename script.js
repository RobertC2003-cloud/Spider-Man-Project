const API_KEY = "9a627e6e";

const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("search-input");
const moviesContainer = document.getElementById("movies");
const loader = document.getElementById("loader");

const ratingSlider = document.getElementById("rating");
const ratingValue = document.getElementById("rating-value");

let currentMovies = [];


searchBtn.addEventListener("click", searchMovies);

searchInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        searchMovies();
    }
});


async function searchMovies() {

    const searchTerm = searchInput.value.trim();

    if (!searchTerm) return;

    loader.classList.remove("hidden");
    moviesContainer.innerHTML = "";

    const response = await fetch(
        `https://www.omdbapi.com/?apikey=${API_KEY}&s=${searchTerm}`
    );

    const data = await response.json();

    loader.classList.add("hidden");


    if (data.Response === "False") {
        moviesContainer.innerHTML = "<h2>No movies found.</h2>";
        return;
    }


    currentMovies = await getMovieRatings(data.Search);

    displayMovies(currentMovies);
}



async function getMovieRatings(movies) {

    const moviesWithRatings = await Promise.all(

        movies.map(async (movie) => {

            const response = await fetch(
                `https://www.omdbapi.com/?apikey=${API_KEY}&i=${movie.imdbID}`
            );

            const details = await response.json();


            return {
                ...movie,
                rating: details.imdbRating
            };

        })

    );


    return moviesWithRatings;
}



function displayMovies(movies) {

    moviesContainer.innerHTML = "";


    movies.forEach(movie => {

        moviesContainer.innerHTML += `

            <div class="movie-card">

                <img
                src="${
                    movie.Poster !== "N/A"
                    ? movie.Poster
                    : "https://via.placeholder.com/300x450"
                }"
                alt="${movie.Title}">


                <div class="movie-card-info">

                    <h3>${movie.Title}</h3>

                    <p>${movie.Year}</p>

                    <p>${movie.Type}</p>

                    <p>⭐ Rating: ${movie.rating}</p>

                </div>

            </div>

        `;
    });
}



ratingSlider.addEventListener("input", () => {

    ratingValue.textContent = ratingSlider.value;


    const filteredMovies = currentMovies.filter(movie => {

        return Number(movie.rating) >= Number(ratingSlider.value);

    });


    displayMovies(filteredMovies);

});



// Mobile Navbar Menu

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const contactBtn = document.querySelector(".contact-btn");


if (menuToggle) {

    menuToggle.addEventListener("click", () => {

        navLinks.classList.toggle("active");
        contactBtn.classList.toggle("active");

    });

}