// src/pages/ProfileView.jsx
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api';
import ProfileCard from '../components/ProfileCard';

export default function ProfileView() {
  const { userId } = useParams();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const res = await api.get(`/profiles/${userId}`);
        setProfile(res.data);
      } catch (err) {
        console.error(err);
        setError('Profile not found or server error.');
        setProfile(null);
      } finally {
        setLoading(false);
      }
    })();
  }, [userId]);

  if (loading) return <div className="center-page">Loading profile...</div>;

  if (error) return <div className="center-page">{error}</div>;

  return (
    <div className="center-page">
      <h2>Public Profile</h2>
      {profile ? (
        <ProfileCard profile={profile} />
      ) : (
        <p>No profile found.</p>
      )}
    </div>
  );
}
