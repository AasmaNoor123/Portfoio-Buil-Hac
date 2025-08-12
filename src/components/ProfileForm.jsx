// src/components/ProfileForm.jsx
import React, { useState, useEffect } from 'react';
import api from '../api';

export default function ProfileForm({ onSaved }) {
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState({
    name: '',
    email: '',
    skills: '',
    github: '',
    projects: []
  });

  const [isEdit, setIsEdit] = useState(false);

  // Load existing profile if any
  useEffect(() => {
    (async () => {
      try {
        const res = await api.get('/profiles/me');
        if (res?.data) {
          const p = res.data;
          setProfile({
            name: p.name || '',
            email: p.email || '',
            skills: Array.isArray(p.skills) ? p.skills.join(', ') : '',
            github: p.github || '',
            projects: Array.isArray(p.projects) ? p.projects : []
          });
          setIsEdit(true);
        }
      } catch (err) {
        console.warn('No profile found or error:', err.message);
        setIsEdit(false);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const change = (e) =>
    setProfile({ ...profile, [e.target.name]: e.target.value });

  const addProject = () =>
    setProfile({
      ...profile,
      projects: [
        ...profile.projects,
        { title: '', description: '', link: '' }
      ]
    });

  const changeProject = (idx, field, value) => {
    const newProjects = [...profile.projects];
    newProjects[idx][field] = value;
    setProfile({ ...profile, projects: newProjects });
  };

  const removeProject = (idx) => {
    const newProjects = profile.projects.filter((_, i) => i !== idx);
    setProfile({ ...profile, projects: newProjects });
  };

  const submit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        name: profile.name.trim(),
        email: profile.email.trim(),
        skills: profile.skills
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        github: profile.github.trim(),
        projects: profile.projects
      };

      let res;
      if (isEdit) {
        res = await api.put('/profiles', payload);
      } else {
        res = await api.post('/profiles', payload);
      }

      alert('Profile saved successfully ✅');
      onSaved && onSaved(res.data);
      setIsEdit(true);
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.msg || 'Save failed ❌');
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <form className="card form-card" onSubmit={submit}>
      <label className="form-row">
        <span className="label">Name</span>
        <input
          name="name"
          value={profile.name}
          onChange={change}
          required
        />
      </label>

      <label className="form-row">
        <span className="label">Email</span>
        <input
          name="email"
          type="email"
          value={profile.email}
          onChange={change}
          required
        />
      </label>

      <label className="form-row">
        <span className="label">Skills (comma separated)</span>
        <input
          name="skills"
          value={profile.skills}
          onChange={change}
          placeholder="React, Node, CSS"
        />
      </label>

      <label className="form-row">
        <span className="label">Github Link</span>
        <input
          name="github"
          value={profile.github}
          onChange={change}
          placeholder="https://github.com/you"
        />
      </label>

      <div className="projects">
        <div className="projects-header">
          <h4>Projects</h4>
          <button
            type="button"
            className="btn ghost"
            onClick={addProject}
          >
            + Add Project
          </button>
        </div>
        {profile.projects.map((p, idx) => (
          <div key={idx} className="project-row">
            <input
              placeholder="Title"
              value={p.title}
              onChange={(e) =>
                changeProject(idx, 'title', e.target.value)
              }
            />
            <input
              placeholder="Link"
              value={p.link}
              onChange={(e) =>
                changeProject(idx, 'link', e.target.value)
              }
            />
            <textarea
              placeholder="Description"
              value={p.description}
              onChange={(e) =>
                changeProject(idx, 'description', e.target.value)
              }
            />
            <button
              type="button"
              className="btn danger"
              onClick={() => removeProject(idx)}
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="form-actions">
        <button className="btn primary" type="submit">
          {isEdit ? 'Update Profile' : 'Create Profile'}
        </button>
      </div>
    </form>
  );
}
