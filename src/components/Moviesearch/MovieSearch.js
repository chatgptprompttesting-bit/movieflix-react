import React from "react";
import "./MovieSearch.css";

function MovieSearch({ query, onChange, clearSearch }) {
  return (
    <div className="search-container">
      <h2>🎬 Movie Search</h2>
      <div className="search-box">
        <input
          type="text"
          placeholder="Search for a movie..."
          value={query}
          onChange={onChange}
        />
        <button type="submit" className="search-btn" disabled={!query.trim()}>
          Search
        </button>
        <button
          type="button"
          className="clear-btn"
          onClick={clearSearch}
          disabled={!query.trim()}
        >
          Clear
        </button>
      </div>
    </div>
  );
}

export default MovieSearch;
