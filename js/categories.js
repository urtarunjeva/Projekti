const filterButtons = document.querySelectorAll(".filter-btn");
const movies = document.querySelectorAll(".movie");

function filterMovies(category){
    movies.forEach(function (movie) {
        if (category === "all" || movie.dataset.category === category) {
            movie.classList.remove("hidden");
        } else {
            movie.classList.add("hidden");
        }
    });

    filterButtons.forEach(function(btn) {
        btn.classList.toggle("active", btn.dataset.filter === category);
    });
}

filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        filterMovies(button.dataset.filter);
    });
});

const hash = window.location.hash.replace("#", "");
if (hash !== "") {
    filterMovies(hash);
}