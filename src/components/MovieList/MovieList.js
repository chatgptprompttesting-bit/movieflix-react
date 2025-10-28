import React from "react";
import { useNavigate } from "react-router-dom";
import "./MovieList.css";

function MovieList({ suggestions = [], setQuery, setSuggestions }) {
  const navigate = useNavigate();

  const goToDetails = (movie) => {
    if (!movie?.imdbID) return;
    setQuery(movie.Title || "");
    setSuggestions([]);
    navigate(`/movie/${movie.imdbID}`, { state: { movie } });
  };

  if (!suggestions.length) return null;

  return (
    <div className="movie-list">
      {suggestions.map((movie) => (
        <div
          key={movie.imdbID}
          className="movie-card"
          onClick={() => goToDetails(movie)}
        >
          <img
            src={
              movie.Poster && movie.Poster !== "N/A"
                ? movie.Poster
                : "https://placehold.co/600x400.png"
            }
            alt={movie.Title || "No title"}
          />
          <h3>{movie.Title}</h3>
          <p><strong>Year:</strong> {movie.Year}</p>
          <p><strong>Type:</strong> {movie.Type}</p>
        </div>
      ))}
    </div>
  );
}

export default MovieList;
