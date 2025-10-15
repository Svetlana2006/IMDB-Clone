import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import MovieCard from './MovieCard.jsx';
import './Home.css';

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const SearchResults = () => {
  const { query } = useParams();
  const [results, setResults] = useState([]);

  useEffect(() => {
    const fetchSearchResults = async () => {
      const response = await axios.get(
        `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${query}`
      );
      setResults(response.data.results);
    };

    if (query) {
      fetchSearchResults();
    }
  }, [query]);

  return (
    <div className="container">
      <h1 className="page-title">Results for "{query}"</h1>
      <div className="movie-grid">
        {results.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
};

export default SearchResults;