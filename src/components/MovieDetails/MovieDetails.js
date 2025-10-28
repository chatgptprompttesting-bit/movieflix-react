import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./MovieDetails.css";

const MovieDetails = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const movie = location.state?.movie;

  if (!movie) {
    return <p className="no-movie">No movie selected. Please go back.</p>;
  }

  const poster = movie.Poster && movie.Poster !== "N/A"
    ? movie.Poster
    : "https://placehold.co/600x400.png";

  return (
    <div className="movie-details-container">
      <button onClick={() => navigate(-1)} className="back-button">
        ← Go Back
      </button>

      <div className="movie-details-card">
        <img src={poster} alt={movie.Title} />

        <div className="movie-info">
          <h1>{movie.Title}</h1>
          <p><strong>Year:</strong> {movie.Year}</p>
          <p><strong>Type:</strong> {movie.Type}</p>
          <p><strong>Plot:</strong> {movie.Plot || "No plot available"}</p>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
