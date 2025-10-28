import React from "react";
import "./MovieCard.css";

function MovieCard({ movie }) {
  const poster = movie.Poster && movie.Poster !== "N/A"
    ? movie.Poster
    : "https://placehold.co/600x400.png";

  return (
    <div className="movie-card">
      <img src={poster} alt={movie.Title} />
      <h3>{movie.Title || "Untitled"}</h3>
      <p>{movie.Genre || "Unknown Genre"}</p>
    </div>
  );
}

export default MovieCard;
