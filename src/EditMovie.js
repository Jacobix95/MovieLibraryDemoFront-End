import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './EditMovie.css';

const EditMovie = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});

  const token = localStorage.getItem('auth-token');

  useEffect(() => {
    fetch(`http://localhost:8080/movies/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load movie');
        return res.json();
      })
      .then((data) => setMovie(data))
      .catch(() => setMessage('❌ Failed to load movie.'));
  }, [id, token]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setMovie((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const newErrors = {};
    const rating = parseInt(movie.rating);
    const year = parseInt(movie.releaseYear);
    const currentYear = new Date().getFullYear();

    if (!movie.title.trim()) newErrors.title = 'Title is required';
    if (!movie.director.trim()) newErrors.director = 'Director is required';
    if (isNaN(rating) || rating < 1 || rating > 10)
      newErrors.rating = 'Rating must be between 1 and 10';
    if (isNaN(year) || year < 1800 || year > currentYear)
      newErrors.releaseYear = `Year must be between 1800 and ${currentYear}`;
    if (!movie.genre.trim()) newErrors.genre = 'Genre is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    setMessage('');

    if (!validate()) return;

    fetch(`http://localhost:8080/movies/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        ...movie,
        rating: parseInt(movie.rating),
        releaseYear: parseInt(movie.releaseYear),
      }),
    })
      .then((res) => {
        if (!res.ok) throw new Error('Failed to save movie');
        setMessage('✅ Movie saved!');
        setTimeout(() => navigate('/view'), 1000);
      })
      .catch(() => setMessage('❌ Error saving movie. Only administrators can edit movies.'));
  };

  const handleDelete = () => {
    if (!window.confirm('Are you sure you want to delete this movie?')) return;

    fetch(`http://localhost:8080/movies/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => {
        if (!res.ok) throw new Error('Failed to delete movie');
        navigate('/view');
      })
      .catch(() => setMessage('❌ Error deleting movie. Only administrators can delete movies'));
  };

  if (!movie) return <p>Loading movie...</p>;

  return (
    <div className="edit-form">
      <h2>Edit Movie</h2>

      <div className="field">
        <input name="title" value={movie.title} onChange={handleChange} placeholder="Title" />
        {errors.title && <span className="error">{errors.title}</span>}
      </div>

      <div className="field">
        <input name="director" value={movie.director} onChange={handleChange} placeholder="Director" />
        {errors.director && <span className="error">{errors.director}</span>}
      </div>

      <div className="field">
        <input
          name="rating"
          type="number"
          min="1"
          max="10"
          value={movie.rating}
          onChange={handleChange}
          placeholder="Rating (1–10)"
        />
        {errors.rating && <span className="error">{errors.rating}</span>}
      </div>

      <div className="field">
        <input
          name="releaseYear"
          type="number"
          value={movie.releaseYear}
          onChange={handleChange}
          placeholder="Year"
        />
        {errors.releaseYear && <span className="error">{errors.releaseYear}</span>}
      </div>

      <div className="field">
        <input name="genre" value={movie.genre} onChange={handleChange} placeholder="Genre" />
        {errors.genre && <span className="error">{errors.genre}</span>}
      </div>

      <div className="button-group">
        <button onClick={handleSave}>💾 Save</button>
        <button onClick={handleDelete} className="danger">🗑️ Delete</button>
      </div>

      {message && <p className={message.includes('✅') ? 'success' : 'error'}>{message}</p>}
    </div>
  );
};

export default EditMovie;
