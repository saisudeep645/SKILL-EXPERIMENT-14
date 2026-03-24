import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../services/authService';

function Profile() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    // Redirect to login if not authenticated
    if (!authService.isLoggedIn()) {
      navigate('/login');
      return;
    }

    // Fetch user profile
    const fetchProfile = async () => {
      try {
        const user = authService.getLoggedInUser();
        const profileData = await authService.getUserProfile(user.username);
        setProfile(profileData);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [navigate]);

  if (loading) {
    return (
      <div className="page-container">
        <div className="content-card">
          <p className="loading-message">Loading profile...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page-container">
        <div className="content-card">
          <div className="error-message">{error}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="content-card">
        <h1>User Profile</h1>

        {profile && (
          <div className="profile-details">
            <div className="profile-item">
              <label>User ID:</label>
              <span>{profile.id}</span>
            </div>

            <div className="profile-item">
              <label>Username:</label>
              <span>{profile.username}</span>
            </div>

            <div className="profile-item">
              <label>Email:</label>
              <span>{profile.email}</span>
            </div>

            <div className="profile-item">
              <label>Member Since:</label>
              <span>{new Date(profile.createdAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Profile;
