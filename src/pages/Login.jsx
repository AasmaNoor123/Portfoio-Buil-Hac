// src/pages/Login.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import AuthForm from '../components/AuthForm';
import api from '../api';

export default function Login() {
  const navigate = useNavigate();

  const handleLogin = async (form) => {
    try {
      const res = await api.post('/auth/login', { email: form.email, password: form.password });
      const token = res.data.token;
      localStorage.setItem('token', token);
      navigate('/me');
    } catch (err) {
      alert(err.response?.data?.msg || 'Login failed');
    }
  };

  return (
    <div className="center-page">
      <h2>Welcome back</h2>
      <AuthForm
        initial={{ email: '', password: '' }}
        submitText="Login"
        onSubmit={handleLogin}
      />
    </div>
  );
}
