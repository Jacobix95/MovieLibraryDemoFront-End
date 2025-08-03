import React, { useState } from 'react';
import './AddMovie.css';

const AddMovie = () => {
  const [formData, setFormData] = useState({
    title: '',
    rating: '',
    director: '',
    releaseYear: '',
    genre: ''
  });

  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem('auth-token');
    if (!token) {
      setMessage('❌ Only logged-in users can add movies. Please log in!');
      return;
    }

    const movie = {
      ...formData,
      rating: parseInt(formData.rating),
      releaseYear: parseInt(formData.releaseYear),
      version: 1
    };

    try {
      const res = await fetch('http://localhost:8080/movies', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(movie)
      });

      if (!res.ok) throw new Error();
      setMessage('✅ Movie added!');
      setFormData({ title: '', rating: '', director: '', releaseYear: '', genre: '' });
    } catch {
      setMessage('❌ Error while adding movie.');
    }
  };

  return (
    <div className="add-movie">
      <h2>Add a Movie</h2>
      <form onSubmit={handleSubmit}>
        <label>Title:</label>
        <input name="title" value={formData.title} onChange={handleChange} required />

        <label>Rating (1–10):</label>
        <input name="rating" type="number" value={formData.rating} onChange={handleChange} min="1" max="10" required />

        <label>Director:</label>
        <input name="director" value={formData.director} onChange={handleChange} required />

        <label>Year:</label>
        <input name="releaseYear" type="number" value={formData.releaseYear} onChange={handleChange} required />

        <label>Genre:</label>
        <input name="genre" value={formData.genre} onChange={handleChange} required />

        <button type="submit">Add Movie</button>
      </form>

      {message && <p className="message">{message}</p>}
    </div>
  );
};

export default AddMovie;
