import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { logout } from '../redux/authSlice';

function Header() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    // Dispatch logout action from Redux
    dispatch(logout());

    // Remove items from localStorage
    localStorage.removeItem('token');
    localStorage.removeItem('refresh');

    // Redirect to login page
    navigate('/login');
  };

  const isAuthenticated = localStorage.getItem('token'); // Check if user is authenticated based on token

  return (
    <nav className="navbar navbar-expand-lg bg-primary" data-bs-theme="dark">
      <div className="container-fluid">
        <a className="navbar-brand" href="#">Header</a>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarColor01" aria-controls="navbarColor01" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarColor01">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/">Home</Link> {/* Added Home link */}
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/profile">Profile</Link>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">Pricing</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">About</a>
            </li>
          </ul>
          <form className="d-flex">
            {isAuthenticated ? (
              <button type="button" className="btn btn-danger" onClick={handleLogout}>Logout</button>
            ) : (
              <>
                <Link to="/signup" className="btn btn-light mx-2">Signup</Link>
                <Link to="/login" className="btn btn-light">Login</Link>
              </>
            )}
          </form>
        </div>
      </div>
    </nav>
  );
}

export default Header;
