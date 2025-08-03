import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const [topMovies, setTopMovies] = useState([]);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('auth-token');

    if (!token) {
      setError('Only logged in users can access the library. Please log in.');
      return;
    }

    fetch('http://localhost:8080/movies/top', {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then(res => {
        if (!res.ok) {
          throw new Error('Failed to fetch top movies');
        }
        return res.json();
      })
      .then(data => setTopMovies(data))
      .catch(() => {
        setError('⚠️ Could not load top movies.');
      });
  }, []);

  return (
    <div className="home">
      <h1>Top 3 Movies</h1>
      {error && <p className="error">{error}</p>}
      <div className="top-movie-list">
        {topMovies.length === 0 && !error && <p>No top movies available.</p>}
        {topMovies.map(movie => (
          <div
            className="movie-card"
            key={movie.id}
            onClick={() => navigate(`/edit/${movie.id}`)}
          >
            <h2>{movie.title}</h2>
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

export default Home;
