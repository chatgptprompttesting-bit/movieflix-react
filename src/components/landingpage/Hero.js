import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Hero.css";

import MovieList from "../MovieList/MovieList";
import MovieDetails from "../MovieDetails/MovieDetails";
import MovieSearch from "../Moviesearch/MovieSearch";

const API_KEY = "b02cc781";


// User types in Search Input Box
// ⬇️
// query (state) → triggers useEffect
// ⬇️
// Debounced API call (400ms) → fetches from OMDb API
// ⬇️
// setSuggestions(data.Search) → show dropdown list
// ⬇️
// User presses Enter / Submit
// ⬇️
// searchMovies() is called → fetch movies → setMovies(data.Search) → save to localStorage
// ⬇️
// <MovieDetails /> displays movie posters and titles
// ⬇️
// User clicks a movie
// ⬇️
// goToDetails(movie) → navigate(/movie/${movie.imdbID}) → pass movie data to details page

function Hero() {
  const [query, setQuery] = useState(localStorage.getItem("lastHeroSearch") || "");
  const [movies, setMovies] = useState(() => {
    const saved = localStorage.getItem("heroMovies");
    return saved ? JSON.parse(saved) : [];
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  const navigate = useNavigate();

  /** 🔍 Debounced search suggestions */
  useEffect(() => {
    if (!query.trim()) {
      setSuggestions([]);
      return;
    }

    const timeoutId = setTimeout(async () => {
      try {
        const response = await fetch(
          `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(query)}`
        );
        const data = await response.json();

        if (data.Response === "True") setSuggestions(data.Search);
        else setSuggestions([]);
      } catch (err) {
        console.error("Suggestion fetch failed:", err);
        setSuggestions([]);
      }
    }, 400);

    return () => clearTimeout(timeoutId);
  }, [query]);

  /** 🎥 Search full results */
  const searchMovies = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError("");
    setSuggestions([]);

    try {
      const response = await fetch(
        `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(query)}`
      );
      const data = await response.json();

      if (data.Response === "True") {
        setMovies(data.Search);
        localStorage.setItem("heroMovies", JSON.stringify(data.Search));
        localStorage.setItem("lastHeroSearch", query);
      } else {
        setMovies([]);
        setError("No movies found.");
      }
    } catch (err) {
      console.error("Error fetching movies:", err);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  /** 🧹 Clear all search data */
  const clearSearch = () => {
    setQuery("");
    setMovies([]);
    setSuggestions([]);
    setError("");
    localStorage.removeItem("heroMovies");
    localStorage.removeItem("lastHeroSearch");
  };

  /** ⏩ Go to details */
  const goToDetails = (movie) => {
    if (!movie?.imdbID) return;
    navigate(`/movie/${movie.imdbID}`, { state: { movie } });
  };

  return (
    <section className="hero">
      <h1>Welcome to MovieFlix 🎬</h1>
      <p>Stream your favorite movies anytime, anywhere.</p>

      {/* 🔍 Search Bar */}
      <form className="search-form" onSubmit={searchMovies}>
        <MovieSearch query={query} onChange={(e) => setQuery(e.target.value)} clearSearch={clearSearch} />

        {/* 💡 Show suggestions dynamically */}
        {suggestions.length > 0 && (
          <MovieList
            suggestions={suggestions}
            setQuery={setQuery}
            setSuggestions={setSuggestions}
          />
        )}
      </form>

      {/* ⚙️ Loading/Error States */}
      {loading && <p className="status-message">Loading movies...</p>}
      {!loading && error && <p className="status-message error">{error}</p>}

      {/* 🎞️ Movie Results */}
      {movies.length > 0 && <MovieDetails movies={movies} goToDetails={goToDetails} />}
    </section>
  );
}

export default Hero;


