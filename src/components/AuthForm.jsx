// src/components/AuthForm.jsx
import React, { useState } from 'react';

export default function AuthForm({ initial, submitText, onSubmit }) {
  const [form, setForm] = useState(initial);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form className="card form-card" onSubmit={submit}>
      {Object.keys(initial).map((key) => (
        <label key={key} className="form-row">
          <span className="label">{key[0].toUpperCase() + key.slice(1)}</span>
          <input
            name={key}
            type={key === 'password' ? 'password' : 'text'}
            value={form[key]}
            onChange={change}
            required
          />
        </label>
      ))}
      <div className="form-actions">
        <button className="btn primary" type="submit">{submitText}</button>
      </div>
    </form>
  );
}
