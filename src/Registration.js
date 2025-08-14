import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './Login.css';

const Registration = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    try {
      const res = await fetch('http://localhost:8080/api/v1/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      if (res.status === 409) {
        setMessage('❌ This email is already taken');
        return;
      }
      if (!res.ok) throw new Error('Registration failed');

      const data = await res.json();
      localStorage.setItem('auth-token', data.token);
      navigate('/view');
    } catch (err) {
      setMessage('❌ Registration error. Please try again.');
    }
  };

  return (
    <div className="login-form">
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <label>Email:</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value.trim())}
          required
        />

        <label>Password:</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          minLength={6}
          required
        />

        <button type="submit">Create account</button>
      </form>

      {message && <p className="message">{message}</p>}

      <p className="message">
        Already have an account? <Link to="/login">Log in</Link>
      </p>
    </div>
  );
};

export default Registration;
