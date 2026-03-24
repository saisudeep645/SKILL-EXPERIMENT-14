import React, { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import authService from '../services/authService';

function Home() {
  const navigate = useNavigate();
  const user = authService.getLoggedInUser();

  useEffect(() => {
    // Redirect to login if not authenticated
    if (!authService.isLoggedIn()) {
      navigate('/login');
    }
  }, [navigate]);

  if (!user) {
    return null;
  }

  return (
    <div className="page-container">
      <div className="content-card">
        <h1>Welcome, {user.username}!</h1>
        <p className="welcome-message">
          You have successfully logged in to the authentication system.
        </p>

        <div className="home-actions">
          <Link to="/profile" className="btn-secondary">
            View Profile
          </Link>
        </div>

        <div className="info-section">
          <h3>Available Actions:</h3>
          <ul>
            <li>View your complete profile information</li>
            <li>Navigate using the menu above</li>
            <li>Logout when you're done</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Home;
