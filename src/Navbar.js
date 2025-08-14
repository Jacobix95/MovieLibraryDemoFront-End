import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';

const Navbar = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const token = localStorage.getItem('auth-token');
    setIsLoggedIn(!!token);
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem('auth-token');
    setIsLoggedIn(false);
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <h1>Movie Library Demo</h1>
      <div className="links">
        <Link to="/">Home</Link>
        <Link to="/view">View All movies</Link>
        <Link to="/add">Add new movie</Link>

        {!isLoggedIn ? (
          <>
          <Link to="/login">Log in</Link>
          <Link to="/register">Register</Link>
          </>
        ) : (
          <button onClick={handleLogout}>Log out</button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
