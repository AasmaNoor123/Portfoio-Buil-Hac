// src/pages/Dashboard.jsx
import React, { useState, useEffect } from 'react';
import ProfileForm from '../components/ProfileForm';
import ProfileCard from '../components/ProfileCard';
import api from '../api';

export default function Dashboard() {
  const [profile, setProfile] = useState(null);

  const load = async () => {
    try {
      const res = await api.get('/profiles/me');
      if (res && res.data) {
        setProfile(res.data);
      } else {
        setProfile(null);
      }
    } catch (err) {
      console.error("Error loading profile:", err.message);
      setProfile(null);
    }
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="grid" style={{ display: 'flex', gap: '2rem' }}>
      <div className="col" style={{ flex: 1 }}>
        <h2>Your Profile</h2>
        {/* Agar profile hai to usko form me bhejo */}
        <ProfileForm existingProfile={profile} onSaved={(p) => setProfile(p)} />
      </div>
      <div className="col" style={{ flex: 1 }}>
        <h2>Preview</h2>
        <ProfileCard profile={profile} />
      </div>
    </div>
  );
}
