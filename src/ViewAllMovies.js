import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './ViewAllMovies.css';

const ViewAllMovies = () => {
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('auth-token');

    fetch('http://localhost:8080/movies', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch movies');
        return res.json();
      })
      .then((data) => setMovies(data))
      .catch(() => setError('❌ Access to the library requires authentication. Please log in.'));
  }, []);

  const handleClick = (id) => {
    navigate(`/edit/${id}`);
  };

  return (
    <div className="movie-list">
      <h2>All Movies</h2>
      {error && <p className="error">{error}</p>}
      {!error && movies.length === 0 && <p>No movies found.</p>}

      <div className="movie-grid">
        {movies.map((movie) => (
          <div
            className="movie-card"
            key={movie.id}
            onClick={() => handleClick(movie.id)}
          >
            <h3>{movie.title}</h3>
            <p>🎬 Directed by: {movie.director}</p>
            <p>⭐ Rating: {movie.rating}/10</p>
            <p>📅 Year: {movie.releaseYear}</p>
            <p>🎞️ Genre: {movie.genre}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ViewAllMovies;
