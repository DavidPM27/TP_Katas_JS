const movies = [
  { name: "Titan A.E.", durationInMinutes: 130 },
  { name: "Nightmare before Christmas", durationInMinutes: 225 },
  { name: "Inception", durationInMinutes: 165 },
  { name: "The Lord of the Rings", durationInMinutes: 967 },
  { name: "Star Wars: A New Hope", durationInMinutes: 214 },
  { name: "Terminator", durationInMinutes: 140 },
];

let smallMovies = [];
let mediumMovies = [];
let longMovies = [];

movies.forEach((movie) => {
  if (movie.durationInMinutes < 100) {
    smallMovies.push(movie.name);
  } else if (movie.durationInMinutes >= 100 && movie.durationInMinutes <= 200) {
    mediumMovies.push(movie.name);
  } else {
    longMovies.push(movie.name);
  }
});

console.log("Películas cortas: " + smallMovies.join(", "));
console.log("Películas medianas: " + mediumMovies.join(", "));
console.log("Películas largas: " + longMovies.join(", "));
