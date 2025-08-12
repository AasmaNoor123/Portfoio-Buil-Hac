// src/components/ProfileCard.jsx
import React from 'react';

export default function ProfileCard({ profile }) {
  if (!profile) return <div className="card">No profile yet</div>;
  return (
    <div className="card profile-card">
      <div className="profile-top">
        <div className="avatar">{profile.name?.slice(0,1).toUpperCase()}</div>
        <div>
          <h3>{profile.name}</h3>
          <p className="muted">{profile.email}</p>
          <a href={profile.github} target="_blank" rel="noreferrer" className="link">Github</a>
        </div>
      </div>

      <div className="section">
        <h4>Skills</h4>
        <div className="chips">
          {(profile.skills || []).map((s, i) => <span className="chip" key={i}>{s}</span>)}
        </div>
      </div>

      <div className="section">
        <h4>Projects</h4>
        {(profile.projects || []).map((p, i) => (
          <div key={i} className="project">
            <a href={p.link || '#'} target="_blank" rel="noreferrer" className="proj-title">{p.title || 'Untitled'}</a>
            <p className="muted small">{p.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
