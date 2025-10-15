import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import './MovieDetail.css';

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const MovieDetail = () => {
  const { movieId } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    const fetchMovieDetails = async () => {
      const response = await axios.get(
        `https://api.themoviedb.org/3/movie/${movieId}?api_key=${API_KEY}&language=en-US`
      );
      setMovie(response.data);
    };

    fetchMovieDetails();
  }, [movieId]);

  if (!movie) return <div>Loading...</div>;

  const posterUrl = `https://image.tmdb.org/t/p/w500${movie.poster_path}`;

  return (
    <div className="container movie-detail-container">
      <img src={posterUrl} alt={movie.title} className="movie-detail-poster" />
      <div className="movie-detail-info">
        <h1>{movie.title}</h1>
        <p className="tagline">"{movie.tagline}"</p>
        <div className="stats">
          <span>⭐ {movie.vote_average.toFixed(1)} / 10</span>
          <span> | </span>
          <span>{movie.runtime} min</span>
          <span> | </span>
          <span>{new Date(movie.release_date).getFullYear()}</span>
        </div>
        <div className="genres">
          {movie.genres.map(genre => <span key={genre.id} className="genre-tag">{genre.name}</span>)}
        </div>
        <h2>Overview</h2>
        <p>{movie.overview}</p>
      </div>
    </div>
  );
};

export default MovieDetail;